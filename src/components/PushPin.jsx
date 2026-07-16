import styles from "./PushPin.module.css";

export default function PushPin({ offset = 50 }) {
  return (
    <span className={styles.pin} style={{ "--offset": `${offset}%` }} aria-hidden="true">
      <span className={styles.head} />
      <span className={styles.shadow} />
    </span>
  );
}
