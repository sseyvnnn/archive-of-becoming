// Creates public/archive/<id>/ for every artifact with a README noting the
// exact filenames the data file expects, so dropping in real media is the
// only step needed to replace a placeholder.
import { mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { artifacts } from "../src/data/artifacts.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..", "public", "archive");

for (const a of artifacts) {
  const folder = join(root, a.id);
  mkdirSync(folder, { recursive: true });
  const expected = [
    a.coverImage && a.coverImage.split("/").pop(),
    a.video && a.video.split("/").pop(),
    ...(a.gallery || []).map((g) => g.split("/").pop()),
  ].filter(Boolean);

  const readmePath = join(folder, "README.md");
  if (!existsSync(readmePath)) {
    writeFileSync(
      readmePath,
      `# ${a.title} (${a.accessionNumber})\n\n` +
        `Drop the following files into this folder to replace the placeholder\n` +
        `media used on the wall and in the detail view. Nothing else needs to\n` +
        `change — src/data/artifacts.js already points here.\n\n` +
        expected.map((f) => `- ${f}`).join("\n") +
        `\n`
    );
  }
}
console.log(`Scaffolded ${artifacts.length} media folders under public/archive/`);
