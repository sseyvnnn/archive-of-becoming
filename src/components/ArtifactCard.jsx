import { useRef, useMemo } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import MediaFrame from "./MediaFrame.jsx";
import TapeStrip from "./TapeStrip.jsx";
import PushPin from "./PushPin.jsx";
import CurlCorner from "./CurlCorner.jsx";
import { placeholderKindFor } from "../utils/placeholderKind.js";
import styles from "./ArtifactCard.module.css";

// simple deterministic hash so decoration/material choices stay stable
// across renders without needing random state
function hashString(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

const TILT_RANGE = 5; // degrees, restrained per spec
const LIFT_PX = 5;

export default function ArtifactCard({ artifact, isSelected, isDimmed, onSelect, reducedMotion, stacked = false }) {
  const ref = useRef(null);
  const hash = useMemo(() => hashString(artifact.id), [artifact.id]);
  const kind = useMemo(() => placeholderKindFor(artifact), [artifact]);

  const showsText = artifact.tier !== "supporting";
  // material variety, all derived from the same stable per-artifact hash so
  // it never flickers between renders: which fastener (if any) holds this
  // piece up, how deep its shadow reads, and whether it looks like it has
  // been on the wall longer than its neighbors.
  const decorationType = hash % 4; // 0 tape, 1 pin, 2 curled corner, 3 plain edge
  const hasTape = decorationType === 0;
  const hasPin = decorationType === 1;
  const hasCurl = decorationType === 2;
  const decorationOffset = 30 + (hash % 40);
  const decorationAngle = ((hash % 10) - 5) * 1.4;
  const shadowTier = Math.floor(hash / 4) % 3; // 0 light, 1 medium, 2 deep
  const isAged = hash % 7 === 0;

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const springPx = useSpring(px, { stiffness: 220, damping: 24 });
  const springPy = useSpring(py, { stiffness: 220, damping: 24 });
  const rotateX = useTransform(springPy, [0, 1], [TILT_RANGE, -TILT_RANGE]);
  const rotateY = useTransform(springPx, [0, 1], [-TILT_RANGE, TILT_RANGE]);
  const lift = useSpring(0, { stiffness: 240, damping: 22 });

  const handlePointerMove = (e) => {
    if (reducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width);
    py.set((e.clientY - rect.top) / rect.height);
    lift.set(-LIFT_PX);
  };
  const handlePointerLeave = () => {
    px.set(0.5);
    py.set(0.5);
    lift.set(0);
  };

  const canClick = artifact.isClickable !== false && !isDimmed;

  const wallStyle = stacked
    ? { position: "static", width: "100%", aspectRatio: artifact.aspectRatio, marginBottom: 14 }
    : {
        left: artifact.position.x,
        top: artifact.position.y,
        width: artifact.size.w,
        height: artifact.size.h,
        zIndex: isSelected ? 300 : artifact.zIndex,
      };

  return (
    <motion.div
      ref={ref}
      className={`${styles.card} ${isSelected ? styles.selected : ""} ${isDimmed ? styles.dimmed : ""} ${stacked ? styles.stacked : ""}`}
      style={wallStyle}
      initial={false}
      animate={{
        opacity: isDimmed ? 0.55 : 1,
        filter: isDimmed ? "blur(3px) brightness(0.65) saturate(0.85)" : "blur(0px) brightness(1) saturate(1)",
        scale: isSelected && !reducedMotion ? 1.06 : 1,
        y: isSelected && !reducedMotion ? -16 : 0,
      }}
      transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <motion.div
        className={styles.tilt}
        style={{
          rotate: stacked ? 0 : artifact.rotation,
          rotateX: reducedMotion || stacked ? 0 : rotateX,
          rotateY: reducedMotion || stacked ? 0 : rotateY,
          y: reducedMotion || stacked ? 0 : lift,
        }}
      >
        <div
          className={[
            styles.panel,
            styles[`shadow${shadowTier}`],
            isAged ? styles.aged : "",
          ].join(" ")}
          role={canClick ? "button" : undefined}
          tabIndex={canClick ? 0 : -1}
          aria-hidden={isDimmed ? "true" : undefined}
          aria-label={canClick ? `${artifact.title}, ${artifact.accessionNumber}. Open detail view.` : artifact.title}
          onClick={canClick ? () => onSelect(artifact) : undefined}
          onKeyDown={
            canClick
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelect(artifact);
                  }
                }
              : undefined
          }
        >
          {hasTape && <TapeStrip position="top" angle={decorationAngle} offset={decorationOffset} />}
          {hasPin && <PushPin offset={decorationOffset} />}
          {hasCurl && <CurlCorner corner={hash % 2 === 0 ? "bottom-right" : "bottom-left"} />}

          <div className={styles.mediaWrap}>
            <MediaFrame src={artifact.coverImage} alt={artifact.title} kind={kind} small={artifact.tier === "supporting"} />
            {showsText && <div className={styles.scrim} />}
          </div>

          <span className={styles.accession}>{artifact.accessionNumber}</span>

          {showsText && (
            <div className={styles.caption}>
              <span className={styles.title}>{artifact.title}</span>
              <span className={styles.category}>{artifact.category}</span>
            </div>
          )}

          <div className={styles.edgeShadow} aria-hidden="true" />
        </div>
      </motion.div>
    </motion.div>
  );
}
