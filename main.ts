// main.ts — news-image-20261129 v4 entrypoint.
//
// Copies the entry image (repo/entry.png) into the harness output
// directory and verifies the copy byte for byte. Node stdlib only,
// no network. Fails fast with a clear error on any problem:
// missing source, empty file, over the 1 MiB limit, not a JPEG
// (magic ff d8 ff), or truncated (no JPEG end marker ff d9).
import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const SOURCE = join(__dirname, "entry.png");
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const DEST = join(OUT_DIR, "entry.png");
const LIMIT = 1048576;

function fail(message: string): never {
  console.error(`main.ts: error: ${message}`);
  process.exit(1);
}

if (!existsSync(SOURCE)) fail(`source entry.png not found at ${SOURCE}`);
const stat = statSync(SOURCE);
if (!stat.isFile()) fail("source entry.png is not a regular file");
if (stat.size === 0) fail("source entry.png is empty");
if (stat.size >= LIMIT) fail(`source entry.png is ${stat.size} bytes, over the 1 MiB limit`);

const bytes = readFileSync(SOURCE);
if (bytes[0] !== 0xff || bytes[1] !== 0xd8 || bytes[2] !== 0xff) {
  fail("source entry.png does not start with the JPEG magic ff d8 ff");
}
if (bytes[bytes.length - 2] !== 0xff || bytes[bytes.length - 1] !== 0xd9) {
  fail("source entry.png does not end with the JPEG end marker ff d9");
}

if (DEST === SOURCE) fail("output path equals the source path; refusing to copy onto itself");
if (!existsSync(OUT_DIR)) mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SOURCE, DEST);
const out = readFileSync(DEST);
if (out.length !== bytes.length) {
  fail(`output length ${out.length} does not match source length ${bytes.length}`);
}
if (!out.equals(bytes)) fail("output bytes differ from source entry.png");

const md5 = createHash("md5").update(bytes).digest("hex");
console.log(`main.ts: wrote ${DEST} (${bytes.length} bytes, md5 ${md5})`);
