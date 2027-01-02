// Serves the exported site from out/ at http://127.0.0.1:4173 with the same security
// headers as production (read from vercel.json). No dependencies.
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../out");
const port = Number(process.env.PORT) || 4173;
const security = Object.fromEntries(JSON.parse(await readFile(path.join(root, "../vercel.json"), "utf8")).headers[0].headers.map(({ key, value }) => [key, value]));
const types = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2", ".pdf": "application/pdf", ".xml": "application/xml", ".txt": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json" };

createServer(async (request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname); } catch { /* handled below */ }
  // A malformed address or a null byte is a bad request. It must not stop the server.
  if (pathname === undefined || pathname.includes("\0")) return response.writeHead(400, { ...security, "Content-Type": types[".txt"] }).end("Bad request");
  let file = path.join(root, pathname);
  if (file !== root && !file.startsWith(root + path.sep)) return response.writeHead(403).end();
  try { if ((await stat(file)).isDirectory()) file = path.join(file, "index.html"); } catch { /* handled below */ }
  try {
    const body = await readFile(file);
    response.writeHead(200, { ...security, "Content-Type": types[path.extname(file)] ?? "application/octet-stream" }).end(body);
  } catch {
    response.writeHead(404, { ...security, "Content-Type": types[".html"] }).end(await readFile(path.join(root, "404.html")).catch(() => "Not found"));
  }
}).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}`));
