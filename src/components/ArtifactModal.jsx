import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import MediaFrame from "./MediaFrame.jsx";
import VideoPlayer from "./VideoPlayer.jsx";
import MediaGallery from "./MediaGallery.jsx";
import ArtifactMetadata from "./ArtifactMetadata.jsx";
import { placeholderKindFor } from "../utils/placeholderKind.js";
import styles from "./ArtifactModal.module.css";

export default function ArtifactModal({ artifact, onClose, reducedMotion }) {
  const closeButtonRef = useRef(null);
  const previouslyFocused = useRef(null);

  useEffect(() => {
    previouslyFocused.current = document.activeElement;
    closeButtonRef.current?.focus();
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      previouslyFocused.current?.focus?.();
    };
  }, [onClose]);

  if (!artifact) return null;
  const kind = placeholderKindFor(artifact);

  return (
    <motion.div
      className={styles.backdrop}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18, scale: 0.98 }}
        animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
        exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: reducedMotion ? 0.15 : 0.35, ease: [0.22, 0.61, 0.36, 1] }}
      >
        <button
          ref={closeButtonRef}
          className={styles.close}
          onClick={onClose}
          aria-label="Close detail view"
        >
          Close ✕
        </button>

        <div className={styles.scroll}>
          <div className={styles.coverFrame}>
            <MediaFrame src={artifact.coverImage} alt={artifact.title} kind={kind} />
          </div>

          <div className={styles.body}>
            <span className={styles.accession}>{artifact.accessionNumber}</span>
            <h2 id="modal-title" className={styles.title}>
              {artifact.title}
            </h2>
            <p className={styles.category}>{artifact.category}</p>

            <ArtifactMetadata artifact={artifact} />

            <p id="modal-description" className={styles.description}>
              {artifact.description}
            </p>

            {artifact.video && (
              <section className={styles.section} aria-label="Video">
                <VideoPlayer src={artifact.video} title={artifact.title} />
              </section>
            )}

            {artifact.gallery?.length > 0 && (
              <section className={styles.section} aria-label="Image gallery">
                <h3 className={styles.sectionTitle}>Gallery</h3>
                <MediaGallery images={artifact.gallery} artifact={artifact} />
              </section>
            )}

            {artifact.technicalNotes && (
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Technical Notes</h3>
                <p className={styles.notes}>{artifact.technicalNotes}</p>
              </section>
            )}

            {artifact.processNotes && (
              <section className={styles.section}>
                <h3 className={styles.sectionTitle}>Process Notes</h3>
                <p className={styles.notes}>{artifact.processNotes}</p>
              </section>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
