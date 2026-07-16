import { artifacts } from "../data/artifacts.js";
import { CANVAS, COLLAGE_VIEWPORT_FRACTION } from "../data/layout.js";
import { useFitScale } from "../hooks/useFitScale.js";
import { useIsMobile } from "../hooks/useIsMobile.js";
import ArtifactCard from "./ArtifactCard.jsx";
import styles from "./ArchiveWall.module.css";

// Hierarchy-first reading order for the mobile fallback — hero work leads,
// then primary, then the supporting fragments, preserving the archive's
// sense of importance even when it can no longer be one hand-placed object.
const stackOrder = { hero: 0, primary: 1, supporting: 2 };
const stackedArtifacts = [...artifacts].sort((a, b) => stackOrder[a.tier] - stackOrder[b.tier]);

export default function ArchiveWall({ selectedId, onSelect, reducedMotion }) {
  const scale = useFitScale(CANVAS, COLLAGE_VIEWPORT_FRACTION);
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
      <div className={styles.mobileStrip}>
        {stackedArtifacts.map((artifact) => (
          <ArtifactCard
            key={artifact.id}
            artifact={artifact}
            stacked
            isSelected={selectedId === artifact.id}
            isDimmed={Boolean(selectedId) && selectedId !== artifact.id}
            onSelect={onSelect}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={styles.stage}>
      <div
        className={styles.canvas}
        style={{
          width: CANVAS.width,
          height: CANVAS.height,
          transform: `scale(${scale})`,
        }}
      >
        {artifacts.map((artifact) => (
          <ArtifactCard
            key={artifact.id}
            artifact={artifact}
            isSelected={selectedId === artifact.id}
            isDimmed={Boolean(selectedId) && selectedId !== artifact.id}
            onSelect={onSelect}
            reducedMotion={reducedMotion}
          />
        ))}
      </div>
    </div>
  );
}
