// Tiny static server for trying Lanternfall locally: `node serve.ts [--port N]`
// then open http://localhost:8080. Serves only the game/ folder, no network
// access needed by the game itself.
import { createReadStream, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(fileURLToPath(new URL("./game", import.meta.url)));
const args = process.argv.slice(2);
const flag = args.indexOf("--port");
const port = flag >= 0 && Number(args[flag + 1]) > 0 ? Number(args[flag + 1]) : 8080;
const types: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
};

createServer((req, res) => {
  let path = decodeURIComponent(new URL(req.url ?? "/", "http://localhost").pathname);
  if (path.endsWith("/")) path += "index.html";
  const file = resolve(join(root, normalize(path)));
  if (file !== root && !file.startsWith(root + sep)) return res.writeHead(403).end("forbidden");
  try {
    if (!statSync(file).isFile()) throw new Error("not a file");
  } catch {
    return res.writeHead(404).end("not found");
  }
  res.writeHead(200, {
    "content-type": types[extname(file).toLowerCase()] ?? "application/octet-stream",
    "cache-control": "no-store",
  });
  createReadStream(file).pipe(res);
}).listen(port, "127.0.0.1", () => console.log("Lanternfall at http://localhost:" + port));
