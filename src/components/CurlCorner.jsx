import styles from "./CurlCorner.module.css";

/**
 * A subtly lifted paper corner — one of several ways a print can be held
 * (or not held) to the wall. Purely decorative.
 */
export default function CurlCorner({ corner = "bottom-right" }) {
  return <span className={`${styles.curl} ${styles[corner]}`} aria-hidden="true" />;
}
