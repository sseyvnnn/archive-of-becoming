// One-off authoring tool: computes a hand-placed-feeling collage layout for the
// 25 archive artifacts and writes src/data/positions.generated.js.
// This is NOT part of the shipped app — positions are baked into static data.
// Re-run after changing the artifact list or its tier composition, then run
// `npm run validate:data` before committing the result.
//
// Layout rule (current revision): Hero and Primary are the "main projects" —
// the center of attention — so nothing may ever overlap them, not even one
// another. Supporting pieces fill the space around the main projects, may
// overlap each other lightly, and are deliberately spread across the FULL
// width of the wall so the composition reads as a wide horizontal shelf
// rather than a clustered stack.

const CANVAS_W = 1680;
const CANVAS_H = 640; // wide and short — a horizontal museum wall
const PAD = 24;
const BOUNDS = { minX: PAD, minY: PAD, maxX: CANVAS_W - PAD, maxY: CANVAS_H - PAD };
const CENTER = { x: CANVAS_W / 2, y: CANVAS_H / 2 };

function rnd(seedRef) {
  let t = (seedRef.v += 0x6d2b79f5);
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const seed = { v: 24601733 };
const rand = () => rnd(seed);
const between = (a, b) => a + rand() * (b - a);

function overlapArea(a, b) {
  const x1 = Math.max(a.x, b.x);
  const y1 = Math.max(a.y, b.y);
  const x2 = Math.min(a.x + a.w, b.x + b.w);
  const y2 = Math.min(a.y + a.h, b.y + b.h);
  if (x2 <= x1 || y2 <= y1) return 0;
  return (x2 - x1) * (y2 - y1);
}

const isMain = (tier) => tier === "hero" || tier === "primary";

// max overlap ratio allowed between two SUPPORTING pieces only — main
// projects (hero/primary) may never be overlapped by anything, including
// each other. Kept modest so supporting pieces read as spread out, not piled.
const MAX_SUPPORT_OVERLAP = 0.16;
const SUPPORT_OVERLAP_TARGET = 0.05;

const placed = [];

// per-tier placement spread (fraction of full canvas dimension): heroes stay
// in a fairly tight horizontal band near center; primary reaches a bit
// further; supporting is deliberately spread across nearly the full width
// of the wall, with a shallower vertical range, so it fans out horizontally
// around the main projects instead of stacking above/below them.
const SPREAD = {
  hero: { x: 0.32, y: 0.24 },
  primary: { x: 0.46, y: 0.32 },
  supporting: { x: 0.64, y: 0.36 },
};
// hard ceiling each tier's spread may expand to when the base spread can't
// find a non-overlapping spot (see the retry loop in place()) — keeps
// expansion from ever pushing a piece into or past the canvas padding.
const SPREAD_MAX = { hero: 0.48, primary: 0.5, supporting: 0.5 };

function tryPlace(item, spread, attempts) {
  const { w, h, tier } = item;
  let best = null;
  let bestScore = -Infinity;

  const existingSupportX =
    tier === "supporting" ? placed.filter((p) => p.tier === "supporting").map((p) => p.x + p.w / 2) : [];
  const avgSupportX = existingSupportX.length
    ? existingSupportX.reduce((s, x) => s + x, 0) / existingSupportX.length
    : null;

  for (let i = 0; i < attempts; i++) {
    const cx = CENTER.x + between(-1, 1) * CANVAS_W * spread.x;
    const cy = CENTER.y + between(-1, 1) * CANVAS_H * spread.y;
    const x = cx - w / 2;
    const y = cy - h / 2;
    if (x < BOUNDS.minX || y < BOUNDS.minY || x + w > BOUNDS.maxX || y + h > BOUNDS.maxY) continue;

    const rect = { x, y, w, h };
    let totalOverlapRatio = 0;
    let minGap = Infinity;
    let rejected = false;

    for (const p of placed) {
      const area = overlapArea(rect, p);
      if (area > 0) {
        if (isMain(tier) || isMain(p.tier)) {
          // the main projects are the center of attention: nothing overlaps
          // them, not even one another.
          rejected = true;
          break;
        }
        const smaller = Math.min(rect.w * rect.h, p.w * p.h);
        const ratio = area / smaller;
        if (ratio > MAX_SUPPORT_OVERLAP) { rejected = true; break; }
        totalOverlapRatio += ratio;
      }
      const dx = rect.x + rect.w / 2 - (p.x + p.w / 2);
      const dy = rect.y + rect.h / 2 - (p.y + p.h / 2);
      minGap = Math.min(minGap, Math.hypot(dx, dy));
    }
    if (rejected) continue;

    const distFromCenter = Math.hypot(cx - CENTER.x, cy - CENTER.y);
    const overlapScore = isMain(tier) ? 0 : -Math.abs(totalOverlapRatio - SUPPORT_OVERLAP_TARGET) * 6;
    const densityScore = placed.length > 0 ? -Math.min(minGap, 260) * 0.01 : 0;
    const centerPenalty =
      tier === "hero" ? distFromCenter * 0.012 : tier === "primary" ? distFromCenter * 0.005 : distFromCenter * 0.0006;
    // actively reward supporting pieces for landing far from the horizontal
    // average of already-placed supporting pieces, so they fan out across
    // the wall instead of bunching into one column
    const spreadBonus = avgSupportX !== null ? Math.min(Math.abs(cx - avgSupportX), 420) * 0.006 : 0;

    const score = overlapScore + densityScore - centerPenalty + spreadBonus;

    if (score > bestScore) {
      bestScore = score;
      best = { x, y };
    }
  }

  return best;
}

function place(item) {
  const { w, h, tier } = item;
  const baseSpread = SPREAD[tier];
  const maxSpread = SPREAD_MAX[tier];
  const baseAttempts = tier === "hero" ? 900 : tier === "primary" ? 1800 : 3000;

  // if the base spread can't find a single valid, non-overlapping candidate
  // (rare — happens when earlier main projects have already claimed most of
  // the tier's usual band), widen the search area step by step rather than
  // ever accepting an overlapping fallback position.
  let best = null;
  let spread = baseSpread;
  let round = 0;
  while (!best && round < 8) {
    best = tryPlace(item, spread, baseAttempts);
    if (best) break;
    round += 1;
    spread = {
      x: Math.min(maxSpread, baseSpread.x + round * 0.04),
      y: Math.min(maxSpread, baseSpread.y + round * 0.05),
    };
  }

  if (!best) {
    // exhausted every expansion round — extremely unlikely given the amount
    // of free canvas relative to total main-project area, but fall back to
    // center rather than throwing so a build never hard-fails.
    best = { x: CENTER.x - w / 2, y: CENTER.y - h / 2 };
    console.warn(`WARNING: no valid non-overlapping placement found for ${item.id}; used fallback position`);
  }

  const rect = { x: best.x, y: best.y, w, h, tier, id: item.id };
  placed.push(rect);
  return rect;
}

const items = [];

// --- Hero (4) — 16:9, largest, dominate the composition ---
const heroSize = { w: 300, h: 169 };
["ARC.2026.001", "ARC.2026.002", "ARC.2026.003", "ARC.2026.004"].forEach((id) => {
  items.push({ id, tier: "hero", w: heroSize.w, h: heroSize.h });
});

// --- Primary (8) — medium landscape, ~25-30% smaller than hero ---
const primaryDefs = [
  { ratio: 1.72, w: 238 }, // 005
  { ratio: 1.6, w: 230 }, // 006
  { ratio: 1.85, w: 244 }, // 007
  { ratio: 1.65, w: 224 }, // 008
  { ratio: 1.78, w: 236 }, // 009
  { ratio: 1.6, w: 226 }, // 010
  { ratio: 1.9, w: 240 }, // 011
  { ratio: 1.7, w: 228 }, // 012
];
for (let i = 0; i < 8; i++) {
  const id = `ARC.2026.${String(5 + i).padStart(3, "0")}`;
  const d = primaryDefs[i];
  items.push({ id, tier: "primary", w: d.w, h: Math.round(d.w / d.ratio) });
}

// --- Supporting (13) — roughly half the size of Primary, varied shapes ---
const supportShapes = [
  { shape: "narrow-landscape", w: 118, h: 68 },   // 013 TouchDesigner Nodes
  { shape: "notebook", w: 100, h: 130 },           // 014 Python Notes
  { shape: "square", w: 106, h: 106 },             // 015 OpenCV Tests
  { shape: "contact-sheet", w: 142, h: 90 },       // 016 Film Contact Sheets
  { shape: "photograph", w: 102, h: 128 },         // 017 Camera Stills
  { shape: "sketch", w: 96, h: 124 },              // 018 Storyboard Pages
  { shape: "square", w: 112, h: 112 },             // 019 Figma Wireframes
  { shape: "square", w: 96, h: 96 },               // 020 Texture Studies
  { shape: "notebook", w: 102, h: 128 },           // 021 Creative Logs
  { shape: "notebook", w: 98, h: 124 },            // 022 Notebook Pages
  { shape: "narrow-landscape", w: 126, h: 70 },    // 023 Terminal Output
  { shape: "photograph", w: 108, h: 108 },         // 024 Render Tests
  { shape: "narrow-landscape", w: 120, h: 74 },    // 025 Motion Tests
];
supportShapes.forEach((d, i) => {
  const id = `ARC.2026.${String(13 + i).padStart(3, "0")}`;
  items.push({ id, tier: "supporting", w: d.w, h: d.h, shape: d.shape });
});

// placement order: hero, then primary, then supporting — so every main
// project is locked in before any supporting piece has to route around it.
const placementOrder = [
  ...items.filter((i) => i.tier === "hero"),
  ...items.filter((i) => i.tier === "primary"),
  ...items.filter((i) => i.tier === "supporting"),
];

const results = {};
for (const item of placementOrder) {
  const rect = place(item);
  const rot =
    item.tier === "hero" ? between(0, 2) : item.tier === "primary" ? between(-3, 3) : between(-6, 6);
  results[item.id] = {
    x: Math.round(rect.x),
    y: Math.round(rect.y),
    w: item.w,
    h: item.h,
    rotation: Math.round(rot * 10) / 10,
    shape: item.shape || null,
  };
}

// z-index order: supporting pieces sit lowest, primary above them, hero on
// top of everything — the main projects are the center of attention, so they
// always read as the top layer, including along any edge they share with a
// supporting piece.
let z = 1;
const zOrder = [
  ...items.filter((i) => i.tier === "supporting"),
  ...items.filter((i) => i.tier === "primary"),
  ...items.filter((i) => i.tier === "hero"),
];
for (const item of zOrder) results[item.id].zIndex = z++;

const outPath = new URL("../src/data/positions.generated.js", import.meta.url);
const banner =
  "// AUTO-GENERATED by scripts/generate-layout.mjs — do not hand-edit.\n" +
  "// Re-run `node scripts/generate-layout.mjs` to reshuffle the collage,\n" +
  "// then re-run `npm run validate:data` to confirm hierarchy/overlap rules\n" +
  "// still hold before committing the result.\n" +
  `// Canvas: ${CANVAS_W} x ${CANVAS_H}\n\n`;

const body =
  `export const CANVAS = { width: ${CANVAS_W}, height: ${CANVAS_H} };\n\n` +
  `export const layoutPositions = ${JSON.stringify(results, null, 2)};\n`;

import("node:fs").then(({ writeFileSync }) => {
  writeFileSync(outPath, banner + body);
  console.log("wrote", outPath.pathname);
});
