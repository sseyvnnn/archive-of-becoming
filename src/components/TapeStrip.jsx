import styles from "./TapeStrip.module.css";

/**
 * A small strip of masking tape, torn at both ends. Purely decorative,
 * used sparingly to imply that pieces were physically stuck to the wall.
 */
export default function TapeStrip({ position = "top", angle = 0, offset = 50 }) {
  const style = {
    "--angle": `${angle}deg`,
    "--offset": `${offset}%`,
  };
  return <span className={`${styles.tape} ${styles[position]}`} style={style} aria-hidden="true" />;
}
