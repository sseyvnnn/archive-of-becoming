import styles from "./PlaceholderMedia.module.css";

// Each "kind" is a restrained stand-in for missing media, built to evoke the
// actual medium of the work — a warm film duotone, a muted-blue render
// study, a TouchDesigner node graph, ruled notebook paper — so an empty
// archive folder still reads as a specific, colored artifact rather than a
// gray wireframe box. Color is drawn only from the archive's own restrained
// palette (warm paper, charcoal, muted blue/purple, faded brown) — never a
// bright interface color. `color` is a plain fallback; `image` is the full
// layered background-image list (patterns on top, mood gradient at the base).
const KIND = {
  paper: {
    color: "#ded1ac",
    image:
      "radial-gradient(140% 90% at 20% 15%, rgba(255,255,255,0.16), transparent 60%), repeating-linear-gradient(0deg, rgba(60,50,34,0.05) 0 2px, transparent 2px 4px)",
  },
  notebook: {
    color: "#ded1ac",
    image:
      "repeating-linear-gradient(0deg, transparent 0 21px, rgba(60,50,30,0.16) 21px 22px), linear-gradient(90deg, transparent 0 13%, rgba(151,63,53,0.35) 13% calc(13% + 1px), transparent calc(13% + 1px))",
  },
  code: {
    color: "#23231f",
    image:
      "repeating-linear-gradient(0deg, rgba(203,157,94,0.22) 0 2px, transparent 2px 15px), repeating-linear-gradient(90deg, rgba(203,157,94,0.13) 0 38%, transparent 38% 100%), linear-gradient(160deg, rgba(151,101,63,0.16), transparent 60%)",
  },
  film: {
    color: "#2a2420",
    image:
      "repeating-linear-gradient(90deg, rgba(0,0,0,0.35) 0 5px, transparent 5px 32px), repeating-linear-gradient(0deg, rgba(0,0,0,0.22) 0 4px, transparent 4px 30px), linear-gradient(155deg, #4a3d2f 0%, #2a2420 55%, #55442f 100%)",
  },
  photograph: {
    color: "#362a1f",
    image:
      "radial-gradient(120% 90% at 30% 20%, rgba(255,255,255,0.12), transparent 60%), linear-gradient(155deg, #8f7255 0%, #362a1f 55%, #414d58 100%)",
  },
  render: {
    color: "#64717d",
    image:
      "repeating-linear-gradient(60deg, rgba(240,235,220,0.06) 0 1px, transparent 1px 18px), repeating-linear-gradient(-60deg, rgba(240,235,220,0.05) 0 1px, transparent 1px 18px), radial-gradient(70% 60% at 30% 20%, rgba(255,255,255,0.14), transparent 65%), linear-gradient(160deg, #64717d 0%, #4c4353 60%, #262433 100%)",
  },
  signal: {
    color: "#2b2c30",
    image:
      "radial-gradient(2.4px 2.4px at 20% 30%, #74697e, transparent 60%), radial-gradient(2.4px 2.4px at 55% 62%, #64717d, transparent 60%), radial-gradient(2.4px 2.4px at 80% 24%, #74697e, transparent 60%), radial-gradient(2.4px 2.4px at 34% 82%, #64717d, transparent 60%), radial-gradient(2.4px 2.4px at 68% 46%, #74697e, transparent 60%), linear-gradient(105deg, transparent 45%, rgba(160,170,200,0.1) 46%, transparent 47%), linear-gradient(20deg, transparent 60%, rgba(160,170,200,0.08) 61%, transparent 62%), linear-gradient(165deg, #2b2c30 0%, #414d58 100%)",
  },
  wireframe: {
    color: "#e9e4d6",
    image:
      "linear-gradient(rgba(80,95,110,0.16) 1px, transparent 1px) 0 0/100% 25%, linear-gradient(90deg, rgba(80,95,110,0.16) 1px, transparent 1px) 0 0/33% 100%, linear-gradient(rgba(100,113,125,0.5) 1px, transparent 1px) 8% 62%/26% 22%",
  },
  sketch: {
    color: "#ded1ac",
    image:
      "repeating-linear-gradient(48deg, rgba(50,45,38,0.1) 0 1px, transparent 1px 9px), repeating-linear-gradient(-42deg, rgba(50,45,38,0.07) 0 1px, transparent 1px 11px)",
  },
  texture: {
    color: "#6d685a",
    image:
      "radial-gradient(1.5px 1.5px at 10% 20%, rgba(255,255,255,0.14), transparent), radial-gradient(1.5px 1.5px at 70% 60%, rgba(255,255,255,0.1), transparent), radial-gradient(1.5px 1.5px at 40% 85%, rgba(0,0,0,0.2), transparent), radial-gradient(1.5px 1.5px at 85% 15%, rgba(0,0,0,0.16), transparent), linear-gradient(160deg, #6d685a 0%, #5f4a34 100%)",
  },
};

export default function PlaceholderMedia({ kind = "paper", label, dim = false, small = false }) {
  const spec = KIND[kind] || KIND.paper;
  return (
    <div
      className={`${styles.placeholder} ${dim ? styles.dim : ""} ${small ? styles.small : ""}`}
      style={{ backgroundColor: spec.color, backgroundImage: spec.image }}
      role="img"
      aria-label={label ? `${label} — media not yet available` : "media not yet available"}
    >
      <span className={styles.tag}>{small ? "" : "NO MEDIA ON FILE"}</span>
    </div>
  );
}
