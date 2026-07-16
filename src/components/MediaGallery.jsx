import MediaFrame from "./MediaFrame.jsx";
import { placeholderKindFor } from "../utils/placeholderKind.js";
import styles from "./MediaGallery.module.css";

export default function MediaGallery({ images, artifact }) {
  if (!images || images.length === 0) return null;
  const kind = placeholderKindFor(artifact);

  return (
    <div className={styles.gallery}>
      {images.map((src, i) => (
        <div className={styles.frame} key={src || i}>
          <MediaFrame src={src} alt={`${artifact.title} — image ${i + 1}`} kind={kind} />
        </div>
      ))}
    </div>
  );
}
