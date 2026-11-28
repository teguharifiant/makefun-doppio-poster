// Doppio poster entry — main.ts (Node 22, standard library only).
//
// The program copies POST.json (the X post's address) and the poster image
// to /output. That is all it has to do: the house reads the post itself
// from the address in POST.json and scores it on its public engagement.
// POST.json is added after the poster is posted on X; see README.md.

import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "output");
mkdirSync(out, { recursive: true });

for (const name of ["POST.json", "poster.png"]) {
  const src = join(root, name);
  if (existsSync(src)) {
    copyFileSync(src, join(out, name));
    console.log(`copied ${name} to output/`);
  } else {
    console.log(`missing ${name}, skipped`);
  }
}
