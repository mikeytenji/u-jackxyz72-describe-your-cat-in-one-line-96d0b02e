import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const LINE = "Pip, my grey tabby, steals one sock off the drying rack every Tuesday and leaves it, neatly folded, floating in his water bowl.";

function outputDir(): string {
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (envDir !== undefined && envDir.length > 0) {
    return resolve(envDir);
  }
  return resolve(process.cwd(), "output");
}

const chars = Array.from(LINE);
if (chars.length < 1 || chars.length > 200) {
  throw new Error("entry line must be 1 to 200 characters");
}
for (const ch of chars) {
  const code = ch.codePointAt(0);
  if (code === undefined) {
    throw new Error("unreadable character in entry line");
  }
  if ((code < 32 && code !== 10) || code === 127) {
    throw new Error("control character in entry line");
  }
}

const outDir = outputDir();
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
chmodSync(target, 0o644);
