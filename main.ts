import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const { posts } = JSON.parse(readFileSync(join(root, "POSTS.json"), "utf8")) as {
  posts: string[];
};
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "out");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "links.txt"), posts.join("\n") + "\n");
console.log(`Monday entry: ${posts.length} post(s) listed`);
