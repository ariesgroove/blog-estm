import type { CSSProperties } from "react";
import styles from "./category-dot.module.css";

type CategoryDotProps = {
  color: string;
};

type CategoryDotStyle = CSSProperties & {
  "--category-color": string;
};

export function CategoryDot({ color }: CategoryDotProps) {
  const style: CategoryDotStyle = { "--category-color": color };
  return <span aria-hidden="true" className={styles.dot} style={style} />;
}
