import { existsSync, mkdirSync, writeFileSync, accessSync, constants } from "node:fs";
import { join } from "node:path";

const line =
  "At 11:47 the last cookie whispered, 'Tell Mum the reindeer did it,' so I ate the only witness.";

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv) return fromEnv;
  if (existsSync("/output")) {
    try {
      accessSync("/output", constants.W_OK);
      return "/output";
    } catch {
      // fall through to local output
    }
  }
  return join(process.cwd(), "output");
}

if (line.length < 1 || line.length > 120 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-120 characters, got ${line.length}`);
}

const outDir = resolveOutputDir();
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
