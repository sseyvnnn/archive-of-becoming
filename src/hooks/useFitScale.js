import { useEffect, useState, useCallback } from "react";

/**
 * Computes the scale factor needed to fit a fixed-size design canvas inside
 * a target fraction of the viewport (e.g. 78% width / 66% height), and keeps
 * it centered. This is what lets the collage read as "one hand-placed
 * object" regardless of screen size, with no internal reflow.
 */
export function useFitScale(canvas, viewportFraction, { min = 0.32, max = 1.4 } = {}) {
  const compute = useCallback(() => {
    if (typeof window === "undefined") return 1;
    const targetW = window.innerWidth * viewportFraction.width;
    const targetH = window.innerHeight * viewportFraction.height;
    const scale = Math.min(targetW / canvas.width, targetH / canvas.height);
    return Math.min(max, Math.max(min, scale));
  }, [canvas.width, canvas.height, viewportFraction.width, viewportFraction.height, min, max]);

  const [scale, setScale] = useState(compute);

  useEffect(() => {
    const onResize = () => setScale(compute());
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [compute]);

  return scale;
}
