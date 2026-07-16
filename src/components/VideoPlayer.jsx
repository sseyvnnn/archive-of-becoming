import { useState } from "react";
import PlaceholderMedia from "./PlaceholderMedia.jsx";
import styles from "./VideoPlayer.module.css";

export default function VideoPlayer({ src, title }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return (
      <div className={styles.frame}>
        <PlaceholderMedia kind="signal" label={`${title} video`} />
      </div>
    );
  }

  return (
    <div className={styles.frame}>
      <video
        className={styles.video}
        controls
        preload="metadata"
        onError={() => setFailed(true)}
        aria-label={`${title} — embedded video`}
      >
        <source src={src} />
      </video>
    </div>
  );
}
