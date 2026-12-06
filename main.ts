import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised: the draft listed complaints; this keeps three precise betrayals
// (full bars, dropped calls, 144p) and lands one surprise image instead.
const line =
  "My Wi-Fi shows five bars, drops every call, and buffers at 144p — less a network than a lighthouse: bright, confident, useless unless you hug the router.";

if (line.trim().length === 0 || line.length > 180 || line.includes("\n")) {
  throw new Error(`gate failed: ${line.length} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
console.log(`${line.length} chars: ${line}`);
