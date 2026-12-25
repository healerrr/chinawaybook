import { execFileSync } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { MeshoptDecoder } from 'meshoptimizer'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const RAW_DIR = path.join(ROOT_DIR, 'assets-raw')
const MODELS_DIR = path.join(ROOT_DIR, 'public', 'models')
const POSTERS_DIR = path.join(ROOT_DIR, 'public', 'posters')
const MANIFEST_PATH = path.join(ROOT_DIR, 'app', 'data', 'diorama-assets.json')

const MAX_MODEL_BYTES = 2_621_440 // 2.5 MB
const MAX_POSTER_BYTES = 153_600 // 150 KB

function hasCommand(cmd) {
  try {
    const checker = process.platform === 'win32' ? 'where' : 'which'
    execFileSync(checker, [cmd], { stdio: 'ignore' })
    return true
  } catch {
    return false
  }
}

function getGltfTransformBin() {
  const binName = process.platform === 'win32' ? 'gltf-transform.cmd' : 'gltf-transform'
  return path.join(ROOT_DIR, 'node_modules', '.bin', binName)
}

async function countGlbTriangles(glbPath) {
  await MeshoptDecoder.ready
  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.decoder': MeshoptDecoder })
  const doc = await io.read(glbPath)

  let tris = 0
  for (const mesh of doc.getRoot().listMeshes()) {
    for (const prim of mesh.listPrimitives()) {
      const indices = prim.getIndices()
      if (indices) {
        tris += Math.floor(indices.getCount() / 3)
      } else {
        const pos = prim.getAttribute('POSITION')
        if (pos) tris += Math.floor(pos.getCount() / 3)
      }
    }
  }
  return tris
}

async function statOrZero(filePath) {
  try {
    const st = await fs.stat(filePath)
    return st.size
  } catch {
    return 0
  }
}

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`
}

async function main() {
  await fs.mkdir(MODELS_DIR, { recursive: true })

  const rawFiles = (await fs.readdir(RAW_DIR)).filter(f => f.toLowerCase().endsWith('.glb')).sort()
  if (rawFiles.length === 0) {
    console.error('No .glb files found in assets-raw/. Run `pnpm assets:generate` or add Blender .glb files first.')
    process.exit(1)
  }

  const ktx2Available = hasCommand('toktx')
  const textureCodec = ktx2Available ? 'ktx2' : 'webp'
  if (!ktx2Available) {
    console.warn(
      '⚠ WARNING: Local KTX2 encoder (`toktx`) not found on PATH. Falling back to `--texture-compress webp` per /glb-asset-pipeline.\n',
    )
  }

  const manifestRaw = await fs.readFile(MANIFEST_PATH, 'utf8')
  const manifest = JSON.parse(manifestRaw)
  const manifestById = new Map(manifest.dioramas.map(item => [item.id, item]))

  const cliBin = getGltfTransformBin()
  const rows = []
  let hasBudgetFailure = false

  for (const fileName of rawFiles) {
    const id = fileName.replace(/\.glb$/i, '')
    const rawPath = path.join(RAW_DIR, fileName)
    const outPath = path.join(MODELS_DIR, fileName)
    const posterPath = path.join(POSTERS_DIR, `${id}.webp`)

    const rawBytes = await statOrZero(rawPath)

    // Run @gltf-transform/cli optimize with Meshopt + KTX2/WebP + subtle simplification
    const args = [
      'optimize',
      rawPath,
      outPath,
      '--compress',
      'meshopt',
      '--texture-compress',
      textureCodec,
      '--texture-size',
      '1024',
      '--simplify',
      '--simplify-error',
      '0.0005',
      '--flatten',
      'false',
      '--join',
      'false',
    ]

    if (process.platform === 'win32') {
      execFileSync('cmd.exe', ['/c', cliBin, ...args], { stdio: 'inherit' })
    } else {
      execFileSync(cliBin, args, { stdio: 'inherit' })
    }

    const compressedBytes = await statOrZero(outPath)
    const posterBytes = await statOrZero(posterPath)
    const triangles = await countGlbTriangles(outPath)

    const modelPass = compressedBytes > 0 && compressedBytes <= MAX_MODEL_BYTES
    const posterPass = posterBytes > 0 && posterBytes <= MAX_POSTER_BYTES

    if (!modelPass) {
      hasBudgetFailure = true
      console.error(
        `✗ BUDGET EXCEEDED: public/models/${fileName} is ${(compressedBytes / 1048576).toFixed(2)} MB (> 2.50 MB). Try --texture-size 512 or decimate geometry.`,
      )
    }

    const entry = manifestById.get(id)
    if (entry) {
      entry.rawSizeBytes = rawBytes
      entry.compressedSizeBytes = compressedBytes
      entry.posterSizeBytes = posterBytes
      entry.triangleCount = triangles
      entry.compression = {
        geometry: 'meshopt',
        textures: textureCodec,
        maxTextureSize: 1024,
      }
      entry.budgetPass = modelPass && posterPass
    }

    rows.push({
      id,
      raw: formatKb(rawBytes),
      compressed: formatKb(compressedBytes),
      ratio: rawBytes > 0 ? `${Math.round((1 - compressedBytes / rawBytes) * 100)}%` : '—',
      triangles: triangles.toLocaleString(),
      poster: posterBytes > 0 ? formatKb(posterBytes) : 'PENDING',
      status: modelPass ? (posterBytes === 0 ? 'MODEL PASS (poster pending)' : posterPass ? 'PASS' : 'POSTER >150KB') : 'FAIL',
    })
  }

  await fs.writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')

  console.log('\n=== GLB Asset Compression Summary ===')
  console.table(rows)

  if (hasBudgetFailure) {
    process.exit(1)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
