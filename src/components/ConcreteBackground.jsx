import styles from "./ConcreteBackground.module.css";

/**
 * The physical "room" the archive lives in — a poured concrete wall with
 * restrained, realistic imperfections: fine grain, faint seams, soft
 * directional light. Deliberately free of gradients-as-decoration, glow,
 * particles, or animation.
 */
export default function ConcreteBackground() {
  return (
    <div className={styles.wall} aria-hidden="true">
      <svg className={styles.grain} width="0" height="0">
        <filter id="concrete-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            stitchTiles="stitch"
            result="noise"
          />
          <feColorMatrix in="noise" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.18 0" />
        </filter>
        <filter id="concrete-grain-coarse">
          <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="7" result="coarse" />
          <feColorMatrix in="coarse" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.06 0" />
        </filter>
      </svg>
      <div className={styles.base} />
      <div className={styles.mottling} />
      <div className={styles.grainLayerFine} />
      <div className={styles.grainLayerCoarse} />
      <div className={styles.seams} />
      <div className={styles.marks} />
      <div className={styles.vignette} />
    </div>
  );
}
