# Archive of Becoming

An interactive, museum-archive-style portfolio — one centered, hand-placed
collage of 25 artifacts pinned to a poured-concrete wall, built with React,
Vite, and Framer Motion.

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build      # production build, output in dist/
npm run preview    # serve the production build locally
```

## Adding a new artifact

Nothing in `src/components` should ever need to change to add work. Three steps:

1. Create a folder under `public/archive/<your-project-id>/` and add your media
   (a `cover.webp`, optionally a `demo.mp4` and a few `gallery-XX.webp` files).
   Any artifact missing a file — or missing the whole folder — automatically
   falls back to a styled placeholder; nothing crashes and nothing shows a
   broken-image icon.
2. Add one object to `src/data/artifacts.js`, following the field reference
   at the top of that file, with an `accessionNumber` one higher than the
   current last entry.
3. Give it a spot on the wall. The collage's `position` / `size` / `rotation`
   / `zIndex` values live in `src/data/positions.generated.js`, which is
   produced by `node scripts/generate-layout.mjs` — an authoring tool that
   places every artifact by simulated hand, keeping the hierarchy (hero >
   primary > supporting), the 6–10% overlap rule, and the "nothing floats
   alone" rule intact. Re-run it after adding a project, then run
   `npm run validate:data` to confirm the collage's structural rules
   (exact counts, accession sequence, hierarchy, overlap) still hold.

## Project structure

```
src/
  components/     Reusable, data-driven UI (ArchiveWall, ArtifactCard, ArtifactModal, ...)
  data/           artifacts.js (content) + positions.generated.js (collage geometry)
  hooks/          useFitScale, useIsMobile, useReducedMotion
  styles/         design tokens + global reset
public/archive/   one folder per artifact, holding its media
scripts/          authoring + validation tools (not shipped in the build)
```

## Notes

- The collage is authored once in a fixed coordinate space (`CANVAS` in
  `src/data/positions.generated.js`) and scaled uniformly to occupy ~78% of
  the viewport width and ~58% of the viewport height, centered — a wide,
  panoramic composition that keeps the collage feeling like one physical
  object at any window size, with no internal reflow.
- Below an 860px viewport width, the wall becomes a controlled, scrollable,
  hierarchy-ordered strip rather than a cramped miniature of the desktop
  collage.
- `prefers-reduced-motion` disables the hover tilt/lift and shortens modal
  transitions to simple fades.
