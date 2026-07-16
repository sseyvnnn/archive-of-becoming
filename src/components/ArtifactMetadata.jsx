import styles from "./ArtifactMetadata.module.css";

/**
 * Restrained definition-list of archival metadata, reused in the modal.
 * Order mirrors how a museum label reads: reference, classification, date,
 * status, then materials/tools.
 */
export default function ArtifactMetadata({ artifact }) {
  const rows = [
    ["Accession", artifact.accessionNumber],
    ["Category", artifact.category],
    ["Discipline", artifact.subtitle],
    ["Year", artifact.year],
    ["Status", artifact.status],
  ];

  return (
    <dl className={styles.grid}>
      {rows.map(([label, value]) =>
        value ? (
          <div className={styles.row} key={label}>
            <dt className={styles.label}>{label}</dt>
            <dd className={styles.value}>{value}</dd>
          </div>
        ) : null
      )}
      {artifact.tools?.length > 0 && (
        <div className={styles.row}>
          <dt className={styles.label}>Tools</dt>
          <dd className={styles.value}>{artifact.tools.join(" · ")}</dd>
        </div>
      )}
    </dl>
  );
}
