import { cp, mkdir, rm } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const src = resolve(root, "src", "medical-ui");
const dist = resolve(root, "dist", "medical-ui");

await rm(resolve(root, "dist"), { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(src, dist, { recursive: true });

console.log("Built dist/medical-ui");

