/**
 * Removes Next and tool caches (corrupted state can cause dev/build oddities).
 * Run: npm run clean
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

function rmQuiet(relative) {
  const target = path.join(root, ...relative.split("/"));
  try {
    fs.rmSync(target, { recursive: true, force: true });
    process.stdout.write(`removed ${relative}\n`);
  } catch {
    /* missing is fine */
  }
}

rmQuiet(".next");
rmQuiet("node_modules/.cache");
