import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import process from 'node:process'

const rootDir = path.resolve(process.cwd(), '.output', 'public')
const host = process.env.HOST || '127.0.0.1'
const port = Number(process.env.PORT || 4173)

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.ktx2': 'image/ktx2',
  '.wasm': 'application/wasm',
}

if (!fs.existsSync(rootDir)) {
  console.error(`Static output directory not found: ${rootDir}. Run "pnpm generate" first.`)
  process.exit(1)
}

function safeResolve(urlPathname) {
  const decoded = decodeURIComponent(urlPathname)
  const normalized = path.posix.normalize(decoded)
  const stripped = normalized.replace(/^\/+/, '')
  const candidate = path.resolve(rootDir, stripped)
  if (!candidate.startsWith(rootDir)) {
    return null
  }
  return candidate
}

const server = http.createServer((req, res) => {
  if (!req.url || (req.method !== 'GET' && req.method !== 'HEAD')) {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Method Not Allowed')
    return
  }

  let parsedUrl
  try {
    parsedUrl = new URL(req.url, `http://${host}:${port}`)
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Bad Request')
    return
  }

  const pathname = parsedUrl.pathname
  const resolved = safeResolve(pathname)
  if (!resolved) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' })
    res.end('Forbidden')
    return
  }

  let targetFile = resolved

  if (fs.existsSync(resolved) && fs.statSync(resolved).isDirectory()) {
    if (!pathname.endsWith('/')) {
      res.writeHead(301, { Location: `${pathname}/${parsedUrl.search}` })
      res.end()
      return
    }
    targetFile = path.join(resolved, 'index.html')
  }

  if (!fs.existsSync(targetFile) || !fs.statSync(targetFile).isFile()) {
    const custom404 = path.join(rootDir, '404.html')
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' })
    if (req.method === 'HEAD') {
      res.end()
      return
    }
    if (fs.existsSync(custom404) && !path.extname(pathname)) {
      res.end(fs.readFileSync(custom404))
    } else {
      res.end(`Not Found: ${pathname}`)
    }
    return
  }

  const ext = path.extname(targetFile).toLowerCase()
  const contentType = MIME_TYPES[ext] || 'application/octet-stream'
  const stat = fs.statSync(targetFile)

  res.writeHead(200, {
    'Content-Type': contentType,
    'Content-Length': stat.size,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': pathname.startsWith('/_nuxt/') ? 'public, max-age=31536000, immutable' : 'no-cache',
  })

  if (req.method === 'HEAD') {
    res.end()
    return
  }

  fs.createReadStream(targetFile).pipe(res)
})

server.listen(port, host, () => {
  console.log(`Static preview server running at http://${host}:${port}/ (serving ${rootDir})`)
})
