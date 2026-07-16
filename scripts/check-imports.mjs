// Verifies every relative import in src/ resolves to a real file — catches
// typos that a build tool would otherwise catch, without needing the
// project's own bundler installed.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, extname, dirname, resolve } from "node:path";

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) walk(full, files);
    else if ([".js", ".jsx"].includes(extname(entry))) files.push(full);
  }
  return files;
}

const srcDir = join(new URL("..", import.meta.url).pathname, "src");
const files = walk(srcDir);
const importRe = /import\s+(?:[^'"]*?from\s+)?["']([^"']+)["']/g;

let failed = false;
for (const file of files) {
  const code = readFileSync(file, "utf8");
  let m;
  while ((m = importRe.exec(code))) {
    const spec = m[1];
    if (!spec.startsWith(".")) continue; // skip package imports (react, framer-motion)
    const base = resolve(dirname(file), spec);
    const candidates = [base, `${base}.js`, `${base}.jsx`, `${base}.css`, `${base}.module.css`];
    const found = candidates.some((c) => existsSync(c));
    if (!found) {
      failed = true;
      console.error("MISSING IMPORT:", spec, "in", file.replace(srcDir, "src"));
    }
  }
}
console.log(failed ? "\n--- IMPORT CHECK FAILED ---" : "--- IMPORT CHECK PASSED (all relative imports resolve) ---");
process.exit(failed ? 1 : 0);
