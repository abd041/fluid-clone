/**
 * One-shot: download Framer CDN images used by the clone into public/images/homepage/.
 * Run: node scripts/download-homepage-images.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const outDir = path.join(root, "public", "images", "homepage");

const urls = [
  "https://framerusercontent.com/images/bnoIpETJgceD5PLxqo3lUryPgo.webp?width=1322&height=1080",
  "https://framerusercontent.com/images/N9mxLH1FAVmTFaMrJ2yHe6wYYw.png?width=2560&height=744",
  "https://framerusercontent.com/images/bfm3k7r0x33StY7KTxUp10haUls.png?width=1182&height=656",
  "https://framerusercontent.com/images/5MBT19SBwxSK98FQJ9YY74kHM.png?width=640&height=1204",
  "https://framerusercontent.com/images/eOZ8LKWZ32uJHmLirjY5IzIoQ8.png?width=600&height=600",
  "https://framerusercontent.com/images/bzMBwWAYk4mwqhhtPfuukFFdIE.png?width=160&height=161",
  "https://framerusercontent.com/images/fFApg00lyviL4TsWrrlXaVQGDQ.png?width=160&height=56",
  "https://framerusercontent.com/images/dkP8PUWRH4PQk6BOLDpFdG6fzo.png?width=160&height=46",
  "https://framerusercontent.com/images/IRB95cnv1jCk5tx8JMMiQ.png?width=918&height=804",
  "https://framerusercontent.com/images/Hm3XiqIsbZAvDR2N3ul8PKlUXi8.png?width=3894&height=842",
  "https://framerusercontent.com/images/7RDN6dxiziTPuWvbQ381G6cq0E.svg",
  "https://framerusercontent.com/images/nEiY2EyPIHA4ohVsT5RIFO4csk0.png?width=280&height=158",
  "https://framerusercontent.com/images/BV4nu5qqhPvfQKKk8DqhqlY5kg.png?width=280&height=158",
  "https://framerusercontent.com/images/Slo2N8lQLghONRIpkGjhGDZ2bQ.png?width=280&height=158",
  "https://framerusercontent.com/images/uaJki0PswHXNFEPUskVemy40uDU.png?width=280&height=158",
  "https://framerusercontent.com/images/mpim47v8qCGxNlVJEcMedUQ8yuU.png?width=280&height=158",
  "https://framerusercontent.com/images/jCgFXmUBStRiQHJ0wzxQGY83yOA.png?width=280&height=160",
  "https://framerusercontent.com/images/HtTcYUcFL3dNUWA5Gx8mT5e9k9E.png?width=281&height=160",
  "https://framerusercontent.com/images/cNgQePHriFMFaTFi3u4fXDLY.png?width=280&height=158",
  "https://framerusercontent.com/images/rH2lLVS5Lk5mxqkXMI0jz1kEk.png?width=140&height=80",
  "https://framerusercontent.com/images/yo1IPXscXJaClUcJsVweLR7SSE.png?width=280&height=158",
  "https://framerusercontent.com/images/zHOQ4UFNBZZxdWeAnYNAUHIjpis.png?width=281&height=158",
  "https://framerusercontent.com/images/UP5dTWiz7dXoVMLOSvx2rBTInC0.png?width=280&height=158",
  "https://framerusercontent.com/images/5KVQSTNSPge8eUsQfyqf3d9Gw.png?width=280&height=158",
  "https://framerusercontent.com/images/j6fpCa05kV8Y7dabqdlRLL4uVgk.png?width=280&height=158",
  "https://framerusercontent.com/images/f2xzkBumJ8jRgMo1Rm9az09REbc.png?width=140&height=80",
];

function fileNameFromUrl(url) {
  const u = new URL(url);
  return path.basename(u.pathname);
}

async function download(url) {
  const name = fileNameFromUrl(url);
  const dest = path.join(outDir, name);
  const res = await fetch(url, {
    headers: { "User-Agent": "FluidCloneAssetSync/1.0" },
  });
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(dest, buf);
  return { name, bytes: buf.length };
}

fs.mkdirSync(outDir, { recursive: true });
const seen = new Set();
let ok = 0;
for (const url of urls) {
  const key = fileNameFromUrl(url);
  if (seen.has(key)) continue;
  seen.add(key);
  process.stdout.write(`Fetching ${key}... `);
  const r = await download(url);
  console.log(`${r.bytes} bytes`);
  ok++;
}
console.log(`Done. ${ok} files -> ${path.relative(root, outDir)}`);
