import Link from "next/link";
import type { Category } from "@/domain/blog";
import { CategoryLabel } from "@/components/molecules/category-label/category-label";
import styles from "./category-navigation.module.css";

type CategoryNavigationProps = {
  categories: Category[];
  selectedCategoryId?: string;
};

export function CategoryNavigation({
  categories,
  selectedCategoryId,
}: CategoryNavigationProps) {
  return (
    <nav aria-label="Catégories" className={styles.navigation}>
      <h2>Catégories</h2>
      <ul>
        <li>
          <Link
            aria-current={selectedCategoryId ? undefined : "page"}
            className={styles.categoryLink}
            href="/"
          >
            Toutes les catégories
          </Link>
        </li>
        {categories.map((category) => (
          <li key={category.id}>
            <Link
              aria-current={category.id === selectedCategoryId ? "page" : undefined}
              className={styles.categoryLink}
              href={{ pathname: "/", query: { categorie: category.id } }}
            >
              <CategoryLabel color={category.color} name={category.name} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
