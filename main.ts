// Funniest Screenshot On Your Phone — make.fun program/v1 entry.
// Copies the shipped entry.png (an original autocorrect-disaster
// phone screenshot: Mom asks for the chicken at dinner; it ends up
// at the dentist) to /output/entry.png, byte for byte.
// Deterministic: the same input file always produces the same output.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
if (!existsSync(sourcePath)) {
  throw new Error(`shipped image missing: ${sourcePath}`);
}
const image = readFileSync(sourcePath);

const magic = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
if (image.length < 24 || !image.subarray(0, 8).equals(magic)) {
  throw new Error("entry.png is not a PNG file");
}
const width = image.readUInt32BE(16);
const height = image.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png must be 1024x1024, got ${width}x${height}`);
}
if (image.length > 1024 * 1024) {
  throw new Error(`entry.png is ${image.length} bytes, over the 1 MiB gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);

const written = readFileSync("/output/entry.png");
if (!written.equals(image)) {
  throw new Error("output differs from entry.png after write");
}
// Pin the output to the known-good digest of the shipped entry.png,
// so a corrupted source file cannot silently pass the byte check above.
const expectedDigest =
  "28824f66feca545a2938fe55bb7e3511bda1c75de01b1bb11e71dc73982597c4";
const digest = createHash("sha256").update(written).digest("hex");
if (digest !== expectedDigest) {
  throw new Error(`output sha256 mismatch: got ${digest}`);
}
console.log(
  `wrote /output/entry.png (${image.length} bytes, ${width}x${height}, sha256 ${digest})`,
);
