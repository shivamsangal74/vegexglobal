import { createReadStream, existsSync, readFileSync, statSync } from 'node:fs'
import { createServer } from 'node:http'
import { extname, join, normalize } from 'node:path'
import { enquiryApi } from './enquiry.js'

function loadEnv() {
  const file = join(process.cwd(), '.env')
  if (!existsSync(file)) return
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq < 1) continue
    const key = trimmed.slice(0, eq).trim()
    let value = trimmed.slice(eq + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (process.env[key] == null) process.env[key] = value
  }
}

loadEnv()

const root = join(process.cwd(), 'dist')
const port = Number(process.env.PORT || 4173)
const enquiry = enquiryApi(process.env)

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
}

function filePath(urlPath) {
  const clean = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '')
  const target = join(root, clean)
  if (!target.startsWith(root)) return null
  return target
}

function sendFile(res, file) {
  res.statusCode = 200
  res.setHeader('Content-Type', types[extname(file)] || 'application/octet-stream')
  createReadStream(file).pipe(res)
}

const server = createServer(async (req, res) => {
  if (req.url.split('?')[0] === '/api/enquiry') {
    await enquiry(req, res, () => {
      res.statusCode = 404
      res.end('Not found')
    })
    return
  }

  const requested = filePath(req.url || '/')
  if (!requested) {
    res.statusCode = 403
    res.end('Forbidden')
    return
  }

  const exact = existsSync(requested) && statSync(requested).isFile() ? requested : null
  const index = join(requested, 'index.html')
  const nested = existsSync(index) ? index : null
  const fallback = join(root, 'index.html')
  const file = exact || nested || (existsSync(fallback) ? fallback : null)

  if (!file) {
    res.statusCode = 404
    res.end('Not found')
    return
  }
  sendFile(res, file)
})

server.listen(port, '127.0.0.1', () => {
  console.log(`Vegex listening on 127.0.0.1:${port}`)
})
