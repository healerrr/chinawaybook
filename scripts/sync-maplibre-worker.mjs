import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')
const SRC = path.join(ROOT_DIR, 'node_modules', 'maplibre-gl', 'dist', 'maplibre-gl-worker.mjs')
const DEST_DIR = path.join(ROOT_DIR, 'public', 'maplibre')
const DEST = path.join(DEST_DIR, 'maplibre-gl-worker.mjs')

await fs.mkdir(DEST_DIR, { recursive: true })
await fs.copyFile(SRC, DEST)
const stat = await fs.stat(DEST)
console.log(`Synced public/maplibre/maplibre-gl-worker.mjs (${(stat.size / 1024).toFixed(1)} KB)`)
