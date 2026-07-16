import { artifacts, heroArtifacts, primaryArtifacts, supportingArtifacts } from "../src/data/artifacts.js";
import { CANVAS } from "../src/data/layout.js";

let failed = false;
const fail = (msg) => { failed = true; console.error("FAIL:", msg); };
const ok = (msg) => console.log("OK:  ", msg);

// counts
if (artifacts.length === 25) ok("25 total artifacts"); else fail(`expected 25 artifacts, got ${artifacts.length}`);
if (heroArtifacts.length === 4) ok("4 hero artifacts"); else fail(`expected 4 hero, got ${heroArtifacts.length}`);
if (primaryArtifacts.length === 8) ok("8 primary artifacts"); else fail(`expected 8 primary, got ${primaryArtifacts.length}`);
if (supportingArtifacts.length === 13) ok("13 supporting artifacts"); else fail(`expected 13 supporting, got ${supportingArtifacts.length}`);

// accession sequence
const expected = Array.from({ length: 25 }, (_, i) => `ARC.2026.${String(i + 1).padStart(3, "0")}`);
const actual = artifacts.map((a) => a.accessionNumber);
if (JSON.stringify(expected) === JSON.stringify(actual)) {
  ok("accession numbers run ARC.2026.001 -> ARC.2026.025 in order");
} else {
  fail("accession sequence mismatch");
  console.log("expected:", expected);
  console.log("actual:  ", actual);
}

// unique ids / keys
const ids = artifacts.map((a) => a.id);
const dupIds = ids.filter((id, i) => ids.indexOf(id) !== i);
if (dupIds.length === 0) ok("no duplicate ids/keys"); else fail(`duplicate ids: ${dupIds}`);

const dupAcc = actual.filter((a, i) => actual.indexOf(a) !== i);
if (dupAcc.length === 0) ok("no duplicate accession numbers"); else fail(`duplicate accession numbers: ${dupAcc}`);

// required fields present
const requiredFields = [
  "id","accessionNumber","title","subtitle","description","status","year","category",
  "tools","coverImage","gallery","technicalNotes","processNotes","rotation","position",
  "size","aspectRatio","tier","variant","zIndex","isClickable",
];
for (const a of artifacts) {
  for (const f of requiredFields) {
    if (a[f] === undefined) fail(`${a.id} missing field "${f}"`);
  }
}
ok("all required fields present on every artifact (no missing-field failures above = pass)");

// bounds check — every artifact within canvas with small padding, nothing negative
const PAD = 10;
for (const a of artifacts) {
  const { x, y } = a.position;
  const { w, h } = a.size;
  if (x < PAD || y < PAD || x + w > CANVAS.width - PAD || y + h > CANVAS.height - PAD) {
    fail(`${a.id} (${a.accessionNumber}) out of canvas bounds: x=${x} y=${y} w=${w} h=${h}`);
  }
}
ok("all artifacts within canvas bounds (no out-of-bounds failures above = pass)");

// hierarchy size sanity: hero strictly larger area than primary than supporting (on average)
const avgArea = (list) => list.reduce((s, a) => s + a.size.w * a.size.h, 0) / list.length;
const heroAvg = avgArea(heroArtifacts);
const primaryAvg = avgArea(primaryArtifacts);
const supportAvg = avgArea(supportingArtifacts);
if (heroAvg > primaryAvg && primaryAvg > supportAvg) {
  ok(`size hierarchy holds: hero(${heroAvg.toFixed(0)}) > primary(${primaryAvg.toFixed(0)}) > supporting(${supportAvg.toFixed(0)})`);
} else {
  fail(`size hierarchy broken: hero(${heroAvg}) primary(${primaryAvg}) supporting(${supportAvg})`);
}

// hero aspect ratio ~16:9
for (const h of heroArtifacts) {
  const ratio = h.size.w / h.size.h;
  if (Math.abs(ratio - 16 / 9) > 0.08) fail(`${h.id} hero aspect ratio ${ratio.toFixed(3)} not close to 16:9`);
}
ok("hero artifacts are ~16:9 (no ratio failures above = pass)");

// hero ~25-30% larger (by width) than primary average
const avgW = (list) => list.reduce((s, a) => s + a.size.w, 0) / list.length;
const heroWAvg = avgW(heroArtifacts);
const primaryWAvg = avgW(primaryArtifacts);
const heroVsPrimary = heroWAvg / primaryWAvg - 1;
if (heroVsPrimary >= 0.18 && heroVsPrimary <= 0.4) {
  ok(`hero width ~${(heroVsPrimary * 100).toFixed(0)}% larger than primary (target ~25-30%)`);
} else {
  fail(`hero-vs-primary width delta out of range: ${(heroVsPrimary * 100).toFixed(0)}%`);
}

// supporting roughly half the size of primary (width)
const supportWAvg = avgW(supportingArtifacts);
const supportVsPrimary = supportWAvg / primaryWAvg;
if (supportVsPrimary >= 0.35 && supportVsPrimary <= 0.65) {
  ok(`supporting width ~${(supportVsPrimary * 100).toFixed(0)}% of primary (target ~half)`);
} else {
  fail(`supporting-vs-primary width ratio out of range: ${(supportVsPrimary * 100).toFixed(0)}%`);
}

// rotation ranges per tier
for (const h of heroArtifacts) {
  if (h.rotation < -0.1 || h.rotation > 2.1) fail(`${h.id} hero rotation ${h.rotation} outside 0-2deg`);
}
for (const p of primaryArtifacts) {
  if (p.rotation < -3.1 || p.rotation > 3.1) fail(`${p.id} primary rotation ${p.rotation} outside -3/3deg`);
}
for (const s of supportingArtifacts) {
  if (s.rotation < -6.1 || s.rotation > 6.1) fail(`${s.id} supporting rotation ${s.rotation} outside -6/6deg`);
}
ok("rotation ranges hold per tier (no range failures above = pass)");

// overlap / loneliness check
function overlapArea(a, b) {
  const x1 = Math.max(a.position.x, b.position.x);
  const y1 = Math.max(a.position.y, b.position.y);
  const x2 = Math.min(a.position.x + a.size.w, b.position.x + b.size.w);
  const y2 = Math.min(a.position.y + a.size.h, b.position.y + b.size.h);
  if (x2 <= x1 || y2 <= y1) return 0;
  return (x2 - x1) * (y2 - y1);
}
// main projects (hero + primary) are the center of attention — nothing may
// overlap them, not even one another. Only two supporting pieces may overlap
// each other (and only lightly).
const mainViolations = [];
for (let i = 0; i < artifacts.length; i++) {
  for (let j = i + 1; j < artifacts.length; j++) {
    const a = artifacts[i];
    const b = artifacts[j];
    if (a.tier === "supporting" && b.tier === "supporting") continue;
    if (overlapArea(a, b) > 0) mainViolations.push(`${a.accessionNumber} <-> ${b.accessionNumber}`);
  }
}
if (mainViolations.length === 0) {
  ok("no artifact overlaps a Hero or Primary artifact (main projects fully unobstructed)");
} else {
  fail(`main-project overlap violations: ${mainViolations.join(", ")}`);
}

// supporting pieces should read as spread across the wall, not clustered —
// check they span a wide majority of the canvas width
const supportCentersX = supportingArtifacts.map((a) => a.position.x + a.size.w / 2);
const spanX = Math.max(...supportCentersX) - Math.min(...supportCentersX);
const spanRatio = spanX / CANVAS.width;
if (spanRatio >= 0.55) {
  ok(`supporting artifacts span ${(spanRatio * 100).toFixed(0)}% of canvas width (horizontal spread)`);
} else {
  fail(`supporting artifacts span only ${(spanRatio * 100).toFixed(0)}% of canvas width — not spread out enough`);
}

console.log(failed ? "\n--- VALIDATION FAILED ---" : "\n--- VALIDATION PASSED ---");
process.exit(failed ? 1 : 0);
