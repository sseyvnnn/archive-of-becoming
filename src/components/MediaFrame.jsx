import { useState } from "react";
import PlaceholderMedia from "./PlaceholderMedia.jsx";

/**
 * Renders an image if it exists, otherwise falls back to a styled
 * placeholder — never a broken-image icon, never a thrown error.
 */
export default function MediaFrame({ src, alt, kind, dim = false, small = false }) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    return <PlaceholderMedia kind={kind} label={alt} dim={dim} small={small} />;
  }

  return (
    <img
      src={src}
      alt={alt || ""}
      onError={() => setFailed(true)}
      loading="lazy"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        filter: dim ? "grayscale(0.3) brightness(0.85)" : undefined,
      }}
    />
  );
}
