import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

async function htmlFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await htmlFiles(full)));
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

const files = await htmlFiles(path.resolve("out/en"));
let changed = 0;

for (const file of files) {
  const html = await readFile(file, "utf8");
  const next = html
    .replaceAll('<html lang="fr"', '<html lang="en"')
    .replaceAll('\\"lang\\":\\"fr\\"', '\\"lang\\":\\"en\\"');
  if (next === html) {
    console.warn(`langue inchangée : ${path.relative("out", file)}`);
    continue;
  }
  await writeFile(file, next);
  changed += 1;
}

console.log(`${changed} page(s) anglaises avec lang="en"`);
