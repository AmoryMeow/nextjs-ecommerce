import styles from "./ProductDetailsSkeleton.module.css";

/** Gray placeholder with the same shape as ProductDetails, shown while a product loads. */
export function ProductDetailsSkeleton() {
  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={`${styles.line} ${styles.back}`} />
      <div className={styles.layout}>
        <div className={styles.media} />
        <div className={styles.info}>
          <div className={`${styles.line} ${styles.category}`} />
          <div className={`${styles.line} ${styles.name}`} />
          <div className={`${styles.line} ${styles.price}`} />
          <div className={`${styles.line} ${styles.stock}`} />
          <div className={styles.button} />
          <div className={styles.line} />
          <div className={styles.line} />
          <div className={`${styles.line} ${styles.medium}`} />
        </div>
      </div>
    </div>
  );
}
