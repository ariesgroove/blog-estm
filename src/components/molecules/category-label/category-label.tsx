import { CategoryDot } from "@/components/atoms/category-dot/category-dot";
import styles from "./category-label.module.css";

type CategoryLabelProps = {
  color: string;
  name: string;
};

export function CategoryLabel({ color, name }: CategoryLabelProps) {
  return (
    <p className={styles.label}>
      <CategoryDot color={color} />
      {name}
    </p>
  );
}
