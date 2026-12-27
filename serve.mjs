// Shows dist/ at http://localhost:4300 the way the host does: /terms serves terms.html, with the host's headers.
import { createServer } from 'node:http'
import { existsSync, readFileSync, statSync } from 'node:fs'
import { extname, join, posix } from 'node:path'
import { fileURLToPath } from 'node:url'

const dist = fileURLToPath(new URL('./dist', import.meta.url))
const { globalHeaders } = JSON.parse(readFileSync(join(dist, 'staticwebapp.config.json'), 'utf8'))
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain',
}
const port = Number(process.env.PORT ?? 4300)

createServer((request, response) => {
  const path = posix.normalize(decodeURIComponent(new URL(request.url, 'http://localhost').pathname))
  const tries = path === '/' ? ['/index.html'] : [path, `${path}.html`]
  const found = tries.map((name) => join(dist, name)).find((file) => existsSync(file) && statSync(file).isFile())
  const file = found ?? join(dist, '404.html')
  response.writeHead(found ? 200 : 404, { ...globalHeaders, 'Content-Type': types[extname(file)] ?? 'application/octet-stream' })
  response.end(readFileSync(file))
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}`))
