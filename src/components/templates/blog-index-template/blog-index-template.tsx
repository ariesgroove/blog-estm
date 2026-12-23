import Image from "next/image";
import type { Category, Topic } from "@/domain/blog";
import { CategoryNavigation } from "@/components/organisms/category-navigation/category-navigation";
import { TopicList } from "@/components/organisms/topic-list/topic-list";
import styles from "./blog-index-template.module.css";

type BlogIndexTemplateProps = {
  categories: Category[];
  topics: Topic[];
  selectedCategory?: Category;
  remoteUnavailable?: boolean;
  categoriesUnavailable?: boolean;
};

export function BlogIndexTemplate({
  categories,
  topics,
  selectedCategory,
  remoteUnavailable = false,
  categoriesUnavailable = false,
}: BlogIndexTemplateProps) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <Image
          alt="Logo de l’École supérieure de technologie et de management de Dakar."
          className={styles.bannerImage}
          fill
          preload
          quality={90}
          sizes="(max-width: 70rem) calc(100vw - 2rem), 68rem"
          src="/images/ESTM.png"
        />
        <div className={styles.bannerContent}>
          <p className={styles.school}>École supérieure de technologie et de management</p>
          <h1>Blog officiel de l’ESTM</h1>
          <p>Retrouvez les actualités du campus, les projets et les discussions de la communauté ESTM.</p>
        </div>
      </header>
      <main className={styles.main}>
        {remoteUnavailable && (
          <p role="status" className={styles.status}>
            Les sujets du service central sont momentanément indisponibles. Les sujets de démonstration restent affichés.
          </p>
        )}
        {categoriesUnavailable && (
          <p role="status" className={styles.status}>
            Les catégories du service central sont momentanément indisponibles. Les catégories de démonstration restent proposées.
          </p>
        )}
        <CategoryNavigation
          categories={categories}
          selectedCategoryId={selectedCategory?.id}
        />
        <TopicList
          id="contenu"
          tabIndex={-1}
          topics={topics}
          emptyMessage={
            selectedCategory
              ? `Aucun sujet n’est disponible dans la catégorie « ${selectedCategory.name} ».`
              : undefined
          }
        />
      </main>
    </div>
  );
}
