// Canvas coordinate space the collage is authored in — re-exported from the
// generated positions file so there is exactly one source of truth. The
// whole canvas is scaled uniformly (see useFitScale) to occupy the target
// viewport fraction below, centered — so positions are fixed, hand-placed
// "museum wall" coordinates, not a runtime grid.
export { CANVAS } from "./positions.generated.js";

// Target footprint of the collage relative to the viewport (desktop) — a
// panoramic museum-wall proportion, wider and shorter than before.
export const COLLAGE_VIEWPORT_FRACTION = { width: 0.82, height: 0.5 };
