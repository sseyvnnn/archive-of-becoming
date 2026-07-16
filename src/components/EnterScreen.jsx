import { motion } from "framer-motion";
import ConcreteBackground from "./ConcreteBackground.jsx";
import styles from "./EnterScreen.module.css";

export default function EnterScreen({ onEnter }) {
  return (
    <motion.div
      className={styles.screen}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: "easeInOut" }}
    >
      <ConcreteBackground />
      <div className={styles.scrim} aria-hidden="true" />
      <div className={styles.center}>
        <h1 className={styles.title}>ARCHIVE OF BECOMING</h1>
        <p className={styles.subtitle}>Interactive archive</p>
        <button className={styles.enter} onClick={onEnter} autoFocus>
          ENTER
        </button>
      </div>
    </motion.div>
  );
}
