import styles from "./loading.module.css";

export default function Loading() {
  return (
    <main id="contenu" tabIndex={-1} aria-busy="true" className={styles.page}>
      <p role="status" className={styles.status}>Chargement de la page…</p>
    </main>
  );
}
