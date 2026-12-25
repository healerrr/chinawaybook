import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { NodeIO } from '@gltf-transform/core'
import { ALL_EXTENSIONS } from '@gltf-transform/extensions'
import { MeshoptDecoder } from 'meshoptimizer'
import sharp from 'sharp'
import * as THREE from 'three'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const PUBLIC_DIR = path.join(ROOT_DIR, 'public')
const POSTERS_DIR = path.join(PUBLIC_DIR, 'posters')
const MANIFEST_PATH = path.join(ROOT_DIR, 'app', 'data', 'diorama-assets.json')

const MAX_MODEL_BYTES = 2_621_440 // 2.5 MB
const MAX_POSTER_BYTES = 153_600 // 150 KB

const OUT_WIDTH = 1280
const OUT_HEIGHT = 720
const SSAA = 2
const RENDER_W = OUT_WIDTH * SSAA
const RENDER_H = OUT_HEIGHT * SSAA
const SHADOW_SIZE = 1024

// Exact Three.js ACESFilmicToneMapping (RRT + ODT fit used by Three.js WebGLRenderer)
function rrtAndOdtFit(r, g, b) {
  const aR = r * (r + 0.0245786) - 0.000090537
  const aG = g * (g + 0.0245786) - 0.000090537
  const aB = b * (b + 0.0245786) - 0.000090537
  const bR = r * (0.983729 * r + 0.4329510) + 0.238081
  const bG = g * (0.983729 * g + 0.4329510) + 0.238081
  const bB = b * (0.983729 * b + 0.4329510) + 0.238081
  return [aR / bR, aG / bG, aB / bB]
}

function acesFilmicToneMap(r, g, b, exposure = 1.05) {
  const e = exposure / 0.6
  const x = r * e
  const y = g * e
  const z = b * e

  // ACESInputMat
  const iR = 0.59719 * x + 0.35458 * y + 0.04823 * z
  const iG = 0.07600 * x + 0.90834 * y + 0.01566 * z
  const iB = 0.02840 * x + 0.13383 * y + 0.83777 * z

  const [mR, mG, mB] = rrtAndOdtFit(iR, iG, iB)

  // ACESOutputMat
  const oR = 1.60475 * mR - 0.53108 * mG - 0.07367 * mB
  const oG = -0.10208 * mR + 1.10813 * mG - 0.00605 * mB
  const oB = -0.00327 * mR - 0.07276 * mG + 1.07602 * mB

  return [
    Math.max(0, Math.min(1, oR)),
    Math.max(0, Math.min(1, oG)),
    Math.max(0, Math.min(1, oB)),
  ]
}

function linearToSrgbByte(c) {
  const clamped = Math.max(0, Math.min(1, c))
  const s = clamped <= 0.0031308 ? clamped * 12.92 : 1.055 * (clamped ** (1 / 2.4)) - 0.055
  return Math.round(Math.max(0, Math.min(255, s * 255)))
}

async function decodeTextureToLinear(texture) {
  const bytes = texture.getImage()
  if (!bytes) return null
  const { data, info } = await sharp(Buffer.from(bytes))
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })

  const linear = new Float32Array(info.width * info.height * 3)
  for (let i = 0, j = 0; i < data.length; i += 4, j += 3) {
    linear[j] = (data[i] / 255) ** 2.2
    linear[j + 1] = (data[i + 1] / 255) ** 2.2
    linear[j + 2] = (data[i + 2] / 255) ** 2.2
  }
  return { width: info.width, height: info.height, data: linear }
}

function sampleTexture(tex, u, v) {
  const uu = ((u % 1) + 1) % 1
  const vv = ((v % 1) + 1) % 1
  const px = Math.min(tex.width - 1, Math.floor(uu * tex.width))
  const py = Math.min(tex.height - 1, Math.floor(vv * tex.height))
  const idx = (py * tex.width + px) * 3
  return [tex.data[idx], tex.data[idx + 1], tex.data[idx + 2]]
}

/**
 * Extract all triangles in world space from a compressed Meshopt + WebP GLB file.
 */
async function loadGlbTriangles(glbPath) {
  await MeshoptDecoder.ready
  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.decoder': MeshoptDecoder })
  const doc = await io.read(glbPath)
  const scene = doc.getRoot().getDefaultScene() || doc.getRoot().listScenes()[0]
  if (!scene) throw new Error(`No scene found in ${glbPath}`)

  const textureCache = new Map()
  const triangles = []

  const vPos = new THREE.Vector3()
  const vNorm = new THREE.Vector3()
  const mat4 = new THREE.Matrix4()
  const normMat = new THREE.Matrix3()

  const processNode = async (node) => {
    const mesh = node.getMesh()
    if (mesh) {
      mat4.fromArray(node.getWorldMatrix())
      normMat.getNormalMatrix(mat4)

      for (const prim of mesh.listPrimitives()) {
        const posAcc = prim.getAttribute('POSITION')
        if (!posAcc) continue
        const normAcc = prim.getAttribute('NORMAL')
        const colAcc = prim.getAttribute('COLOR_0')
        const uvAcc = prim.getAttribute('TEXCOORD_0')
        const idxAcc = prim.getIndices()

        const mat = prim.getMaterial()
        const baseFactor = mat ? mat.getBaseColorFactor() : [0.85, 0.85, 0.85, 1]
        const roughness = mat ? mat.getRoughnessFactor() : 0.85
        const metalness = mat ? mat.getMetallicFactor() : 0.02

        let decodedTex = null
        const baseTex = mat?.getBaseColorTexture()
        if (baseTex) {
          if (!textureCache.has(baseTex)) {
            textureCache.set(baseTex, await decodeTextureToLinear(baseTex))
          }
          decodedTex = textureCache.get(baseTex)
        }

        const vertCount = idxAcc ? idxAcc.getCount() : posAcc.getCount()
        const tmp3 = [0, 0, 0]
        const tmp2 = [0, 0]
        const tmpCol = [1, 1, 1, 1]

        const readVertex = (slot) => {
          const vi = idxAcc ? idxAcc.getScalar(slot) : slot
          posAcc.getElement(vi, tmp3)
          vPos.set(tmp3[0], tmp3[1], tmp3[2]).applyMatrix4(mat4)

          let nx = 0
          let ny = 1
          let nz = 0
          if (normAcc) {
            normAcc.getElement(vi, tmp3)
            vNorm.set(tmp3[0], tmp3[1], tmp3[2]).applyMatrix3(normMat).normalize()
            nx = vNorm.x
            ny = vNorm.y
            nz = vNorm.z
          }

          let cr = 1
          let cg = 1
          let cb = 1
          if (colAcc) {
            colAcc.getElement(vi, tmpCol)
            cr = tmpCol[0]
            cg = tmpCol[1]
            cb = tmpCol[2]
          }

          let u = 0
          let v = 0
          if (uvAcc) {
            uvAcc.getElement(vi, tmp2)
            u = tmp2[0]
            v = tmp2[1]
          }

          return {
            x: vPos.x,
            y: vPos.y,
            z: vPos.z,
            nx,
            ny,
            nz,
            cr,
            cg,
            cb,
            u,
            v,
          }
        }

        for (let t = 0; t + 2 < vertCount; t += 3) {
          const a = readVertex(t)
          const b = readVertex(t + 1)
          const c = readVertex(t + 2)

          // Compute geometric face normal if attribute normals are degenerate
          const e1x = b.x - a.x
          const e1y = b.y - a.y
          const e1z = b.z - a.z
          const e2x = c.x - a.x
          const e2y = c.y - a.y
          const e2z = c.z - a.z
          let fnx = e1y * e2z - e1z * e2y
          let fny = e1z * e2x - e1x * e2z
          let fnz = e1x * e2y - e1y * e2x
          const flen = Math.hypot(fnx, fny, fnz)
          if (flen < 1e-8) continue
          fnx /= flen
          fny /= flen
          fnz /= flen

          triangles.push({
            a,
            b,
            c,
            fnx,
            fny,
            fnz,
            baseR: baseFactor[0],
            baseG: baseFactor[1],
            baseB: baseFactor[2],
            roughness,
            metalness,
            texture: decodedTex,
          })
        }
      }
    }

    for (const child of node.listChildren()) {
      await processNode(child)
    }
  }

  for (const child of scene.listChildren()) {
    await processNode(child)
  }

  return triangles
}

function projectPoint(x, y, z, vpMatrix) {
  const e = vpMatrix.elements
  const cx = e[0] * x + e[4] * y + e[8] * z + e[12]
  const cy = e[1] * x + e[5] * y + e[9] * z + e[13]
  const cz = e[2] * x + e[6] * y + e[10] * z + e[14]
  const cw = e[3] * x + e[7] * y + e[11] * z + e[15]
  return { cx, cy, cz, cw }
}

/**
 * Render an exact-camera 2x SSAA museum poster directly from compressed GLB geometry.
 */
function renderSceneSoftware(triangles, initialCamera) {
  // 1. Exact Camera matching app/utils/diorama/runtime.ts
  const camera = new THREE.PerspectiveCamera(38, OUT_WIDTH / OUT_HEIGHT, 0.1, 80)
  camera.position.set(...initialCamera.position)
  camera.lookAt(...initialCamera.target)
  camera.updateMatrixWorld(true)
  camera.updateProjectionMatrix()
  const camVP = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse)

  // 2. Exact Directional Key Light Shadow Camera matching runtime.ts
  const keyPos = new THREE.Vector3(7.5, 11.5, 6.5)
  const keyDir = keyPos.clone().normalize()
  const rimDir = new THREE.Vector3(-8, 6, -7).normalize()
  const camPos = camera.position.clone()

  const shadowCam = new THREE.OrthographicCamera(-8, 8, 8, -8, 1, 30)
  shadowCam.position.copy(keyPos)
  shadowCam.lookAt(0, 0, 0)
  shadowCam.updateMatrixWorld(true)
  shadowCam.updateProjectionMatrix()
  const shadowVP = new THREE.Matrix4().multiplyMatrices(shadowCam.projectionMatrix, shadowCam.matrixWorldInverse)

  // ---- PASS 1: 1024x1024 Orthographic Shadow Depth Map ----
  const shadowMap = new Float32Array(SHADOW_SIZE * SHADOW_SIZE)
  shadowMap.fill(Infinity)

  for (let i = 0; i < triangles.length; i++) {
    const tri = triangles[i]
    const pa = projectPoint(tri.a.x, tri.a.y, tri.a.z, shadowVP)
    const pb = projectPoint(tri.b.x, tri.b.y, tri.b.z, shadowVP)
    const pc = projectPoint(tri.c.x, tri.c.y, tri.c.z, shadowVP)

    const ax = (pa.cx * 0.5 + 0.5) * SHADOW_SIZE
    const ay = (0.5 - pa.cy * 0.5) * SHADOW_SIZE
    const az = pa.cz * 0.5 + 0.5
    const bx = (pb.cx * 0.5 + 0.5) * SHADOW_SIZE
    const by = (0.5 - pb.cy * 0.5) * SHADOW_SIZE
    const bz = pb.cz * 0.5 + 0.5
    const cx = (pc.cx * 0.5 + 0.5) * SHADOW_SIZE
    const cy = (0.5 - pc.cy * 0.5) * SHADOW_SIZE
    const cz = pc.cz * 0.5 + 0.5

    const area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)
    if (Math.abs(area) < 1e-6) continue
    const invArea = 1 / area

    const minX = Math.max(0, Math.floor(Math.min(ax, bx, cx)))
    const maxX = Math.min(SHADOW_SIZE - 1, Math.ceil(Math.max(ax, bx, cx)))
    const minY = Math.max(0, Math.floor(Math.min(ay, by, cy)))
    const maxY = Math.min(SHADOW_SIZE - 1, Math.ceil(Math.max(ay, by, cy)))

    for (let y = minY; y <= maxY; y++) {
      const py = y + 0.5
      const rowOff = y * SHADOW_SIZE
      for (let x = minX; x <= maxX; x++) {
        const px = x + 0.5
        const w0 = ((bx - px) * (cy - py) - (by - py) * (cx - px)) * invArea
        if (w0 < 0) continue
        const w1 = ((cx - px) * (ay - py) - (cy - py) * (ax - px)) * invArea
        if (w1 < 0) continue
        const w2 = 1 - w0 - w1
        if (w2 < 0) continue

        const depth = w0 * az + w1 * bz + w2 * cz
        const idx = rowOff + x
        if (depth < shadowMap[idx]) {
          shadowMap[idx] = depth
        }
      }
    }
  }

  // ---- PASS 2: 2x SSAA Color + Z-Buffer Pass ----
  const rgba = Buffer.alloc(RENDER_W * RENDER_H * 4)
  // Fill with #F7F5F0 museum gallery background
  for (let i = 0; i < rgba.length; i += 4) {
    rgba[i] = 247
    rgba[i + 1] = 245
    rgba[i + 2] = 240
    rgba[i + 3] = 255
  }

  const zBuffer = new Float32Array(RENDER_W * RENDER_H)
  zBuffer.fill(Infinity)

  // Museum lighting colors in linear RGB (matching runtime.ts)
  const skyCol = new THREE.Color('#FFFFFF')
  const groundCol = new THREE.Color('#E6DFD2')
  const keyCol = new THREE.Color('#FFFBF2')
  const rimCol = new THREE.Color('#D5E4EA')

  let coveredPixels = 0

  for (let i = 0; i < triangles.length; i++) {
    const tri = triangles[i]
    const pa = projectPoint(tri.a.x, tri.a.y, tri.a.z, camVP)
    const pb = projectPoint(tri.b.x, tri.b.y, tri.b.z, camVP)
    const pc = projectPoint(tri.c.x, tri.c.y, tri.c.z, camVP)

    if (pa.cw <= 0.05 || pb.cw <= 0.05 || pc.cw <= 0.05) continue

    const invWa = 1 / pa.cw
    const invWb = 1 / pb.cw
    const invWc = 1 / pc.cw

    const ax = (pa.cx * invWa * 0.5 + 0.5) * RENDER_W
    const ay = (0.5 - pa.cy * invWa * 0.5) * RENDER_H
    const az = pa.cz * invWa

    const bx = (pb.cx * invWb * 0.5 + 0.5) * RENDER_W
    const by = (0.5 - pb.cy * invWb * 0.5) * RENDER_H
    const bz = pb.cz * invWb

    const cx = (pc.cx * invWc * 0.5 + 0.5) * RENDER_W
    const cy = (0.5 - pc.cy * invWc * 0.5) * RENDER_H
    const cz = pc.cz * invWc

    // Screen-space signed area (Y-down: CCW front-facing triangles have negative area)
    const area = (bx - ax) * (cy - ay) - (by - ay) * (cx - ax)
    if (area >= -1e-6) continue // Backface culling matching FrontSide
    const invArea = 1 / area

    const minX = Math.max(0, Math.floor(Math.min(ax, bx, cx)))
    const maxX = Math.min(RENDER_W - 1, Math.ceil(Math.max(ax, bx, cx)))
    const minY = Math.max(0, Math.floor(Math.min(ay, by, cy)))
    const maxY = Math.min(RENDER_H - 1, Math.ceil(Math.max(ay, by, cy)))
    if (minX > maxX || minY > maxY) continue

    // Flat museum facet normal for crisp architectural shading
    const nx = tri.fnx
    const ny = tri.fny
    const nz = tri.fnz

    const hemiW = 0.5 * ny + 0.5
    const hemiR = (groundCol.r + (skyCol.r - groundCol.r) * hemiW) * 0.52
    const hemiG = (groundCol.g + (skyCol.g - groundCol.g) * hemiW) * 0.52
    const hemiB = (groundCol.b + (skyCol.b - groundCol.b) * hemiW) * 0.52

    const ndotlKey = Math.max(0, nx * keyDir.x + ny * keyDir.y + nz * keyDir.z)
    const ndotlRim = Math.max(0, nx * rimDir.x + ny * rimDir.y + nz * rimDir.z)

    // Precompute subtle Blinn-Phong specular highlight term for matte/ceramic materials
    const cxW = (tri.a.x + tri.b.x + tri.c.x) / 3
    const cyW = (tri.a.y + tri.b.y + tri.c.y) / 3
    const czW = (tri.a.z + tri.b.z + tri.c.z) / 3
    let vx = camPos.x - cxW
    let vy = camPos.y - cyW
    let vz = camPos.z - czW
    const vLen = Math.hypot(vx, vy, vz) || 1
    vx /= vLen
    vy /= vLen
    vz /= vLen
    let hx = keyDir.x + vx
    let hy = keyDir.y + vy
    let hz = keyDir.z + vz
    const hLen = Math.hypot(hx, hy, hz) || 1
    hx /= hLen
    hy /= hLen
    hz /= hLen
    const ndoth = Math.max(0, nx * hx + ny * hy + nz * hz)
    const shininess = Math.max(4, (1 - tri.roughness) * 48)
    const specStrength = (1 - tri.roughness) * 0.14 * (ndoth ** shininess)

    // Precompute shadow-space coordinates for triangle vertices
    const sa = projectPoint(tri.a.x, tri.a.y, tri.a.z, shadowVP)
    const sb = projectPoint(tri.b.x, tri.b.y, tri.b.z, shadowVP)
    const sc = projectPoint(tri.c.x, tri.c.y, tri.c.z, shadowVP)
    const sax = (sa.cx * 0.5 + 0.5) * SHADOW_SIZE
    const say = (0.5 - sa.cy * 0.5) * SHADOW_SIZE
    const saz = sa.cz * 0.5 + 0.5
    const sbx = (sb.cx * 0.5 + 0.5) * SHADOW_SIZE
    const sby = (0.5 - sb.cy * 0.5) * SHADOW_SIZE
    const sbz = sb.cz * 0.5 + 0.5
    const scx = (sc.cx * 0.5 + 0.5) * SHADOW_SIZE
    const scy = (0.5 - sc.cy * 0.5) * SHADOW_SIZE
    const scz = sc.cz * 0.5 + 0.5

    const shadowBias = Math.max(0.0022, 0.006 * (1 - ndotlKey))

    for (let y = minY; y <= maxY; y++) {
      const py = y + 0.5
      const rowOff = y * RENDER_W
      for (let x = minX; x <= maxX; x++) {
        const px = x + 0.5
        const w0 = ((bx - px) * (cy - py) - (by - py) * (cx - px)) * invArea
        if (w0 < 0) continue
        const w1 = ((cx - px) * (ay - py) - (cy - py) * (ax - px)) * invArea
        if (w1 < 0) continue
        const w2 = 1 - w0 - w1
        if (w2 < 0) continue

        const z = w0 * az + w1 * bz + w2 * cz
        if (z < -1 || z > 1) continue

        const zIdx = rowOff + x
        if (z >= zBuffer[zIdx]) continue

        if (zBuffer[zIdx] === Infinity) coveredPixels++
        zBuffer[zIdx] = z

        // Perspective-correct interpolation weights
        const pw0 = w0 * invWa
        const pw1 = w1 * invWb
        const pw2 = w2 * invWc
        const invSum = 1 / (pw0 + pw1 + pw2)
        const b0 = pw0 * invSum
        const b1 = pw1 * invSum
        const b2 = pw2 * invSum

        // Albedo = baseColorFactor * vertexColor * baseColorTexture
        let albR = tri.baseR * (b0 * tri.a.cr + b1 * tri.b.cr + b2 * tri.c.cr)
        let albG = tri.baseG * (b0 * tri.a.cg + b1 * tri.b.cg + b2 * tri.c.cg)
        let albB = tri.baseB * (b0 * tri.a.cb + b1 * tri.b.cb + b2 * tri.c.cb)

        if (tri.texture) {
          const u = b0 * tri.a.u + b1 * tri.b.u + b2 * tri.c.u
          const v = b0 * tri.a.v + b1 * tri.b.v + b2 * tri.c.v
          const [tr, tg, tb] = sampleTexture(tri.texture, u, v)
          albR *= tr
          albG *= tg
          albB *= tb
        }

        // 3x3 PCF Soft Shadow lookup
        let shadowFactor = 1.0
        if (ndotlKey > 0.001) {
          const sx = b0 * sax + b1 * sbx + b2 * scx
          const sy = b0 * say + b1 * sby + b2 * scy
          const sz = b0 * saz + b1 * sbz + b2 * scz
          const sxi = Math.round(sx)
          const syi = Math.round(sy)
          if (sxi >= 1 && sxi < SHADOW_SIZE - 1 && syi >= 1 && syi < SHADOW_SIZE - 1) {
            let lit = 0
            for (let oy = -1; oy <= 1; oy++) {
              const sRow = (syi + oy) * SHADOW_SIZE
              for (let ox = -1; ox <= 1; ox++) {
                if (sz - shadowBias <= shadowMap[sRow + sxi + ox]) lit++
              }
            }
            shadowFactor = 0.34 + 0.66 * (lit / 9)
          }
        }

        const keyMult = ndotlKey * 0.56 * shadowFactor
        const rimMult = ndotlRim * 0.16
        const spec = specStrength * shadowFactor

        const linR = albR * (hemiR + keyCol.r * keyMult + rimCol.r * rimMult) + keyCol.r * spec
        const linG = albG * (hemiG + keyCol.g * keyMult + rimCol.g * rimMult) + keyCol.g * spec
        const linB = albB * (hemiB + keyCol.b * keyMult + rimCol.b * rimMult) + keyCol.b * spec

        const [tmR, tmG, tmB] = acesFilmicToneMap(linR, linG, linB, 1.05)

        const pIdx = zIdx * 4
        rgba[pIdx] = linearToSrgbByte(tmR)
        rgba[pIdx + 1] = linearToSrgbByte(tmG)
        rgba[pIdx + 2] = linearToSrgbByte(tmB)
        rgba[pIdx + 3] = 255
      }
    }
  }

  return {
    rgba,
    coveragePct: Number(((coveredPixels / (RENDER_W * RENDER_H)) * 100).toFixed(1)),
  }
}

async function encodeBudgetedWebp(rgbaBuffer, outputPath) {
  let quality = 86
  while (quality >= 54) {
    const webpBuffer = await sharp(rgbaBuffer, {
      raw: { width: RENDER_W, height: RENDER_H, channels: 4 },
    })
      .resize(OUT_WIDTH, OUT_HEIGHT, { kernel: 'lanczos3' })
      .webp({ quality, effort: 6 })
      .toBuffer()

    if (webpBuffer.byteLength <= MAX_POSTER_BYTES || quality <= 54) {
      await fs.writeFile(outputPath, webpBuffer)
      return { bytes: webpBuffer.byteLength, quality }
    }
    quality -= 6
  }
}

async function main() {
  await fs.mkdir(POSTERS_DIR, { recursive: true })
  const manifestRaw = await fs.readFile(MANIFEST_PATH, 'utf8')
  const manifest = JSON.parse(manifestRaw)

  console.log('Rendering exact default-camera 16:9 WebP diorama posters (2x SSAA + soft shadows) ...\n')
  const rows = []

  for (const entry of manifest.dioramas) {
    const glbPath = path.join(PUBLIC_DIR, entry.modelPath.replace(/^\/+/, ''))
    const outWebp = path.join(POSTERS_DIR, `${entry.id}.webp`)

    const triangles = await loadGlbTriangles(glbPath)
    const rendered = renderSceneSoftware(triangles, entry.initialCamera)
    const encoded = await encodeBudgetedWebp(rendered.rgba, outWebp)

    const meta = await sharp(outWebp).metadata()
    entry.posterSizeBytes = encoded.bytes

    const modelOk = entry.compressedSizeBytes > 0 && entry.compressedSizeBytes <= MAX_MODEL_BYTES
    const posterOk = encoded.bytes > 0 && encoded.bytes <= MAX_POSTER_BYTES && meta.width === OUT_WIDTH && meta.height === OUT_HEIGHT
    entry.budgetPass = modelOk && posterOk

    rows.push({
      id: entry.id,
      rawGlb: `${(entry.rawSizeBytes / 1024).toFixed(1)} KB`,
      compressedGlb: `${(entry.compressedSizeBytes / 1024).toFixed(1)} KB`,
      triangles: entry.triangleCount.toLocaleString(),
      posterWebp: `${(encoded.bytes / 1024).toFixed(1)} KB`,
      dims: `${meta.width}x${meta.height}`,
      frameFill: `${rendered.coveragePct}%`,
      budget: entry.budgetPass ? 'PASS' : 'FAIL',
    })
  }

  await fs.writeFile(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8')

  console.log('=== Full Phase 3 Asset Pipeline Summary ===')
  console.table(rows)

  if (manifest.dioramas.some(d => !d.budgetPass)) {
    throw new Error('One or more diorama assets failed the 2.5 MB GLB or 150 KB poster budget.')
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
