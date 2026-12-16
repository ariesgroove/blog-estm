import type { Category } from "@/domain/blog";
import { CategoryLabel } from "@/components/molecules/category-label/category-label";
import styles from "./category-navigation.module.css";

type CategoryNavigationProps = {
  categories: Category[];
};

export function CategoryNavigation({ categories }: CategoryNavigationProps) {
  return (
    <nav aria-label="Catégories" className={styles.navigation}>
      <h2>Catégories fixes</h2>
      <ul>
        {categories.map((category) => (
          <li key={category.id}>
            <CategoryLabel color={category.color} name={category.name} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
