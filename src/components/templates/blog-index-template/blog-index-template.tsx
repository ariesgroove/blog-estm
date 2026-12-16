import type { Category, Topic } from "@/domain/blog";
import { CategoryNavigation } from "@/components/organisms/category-navigation/category-navigation";
import { TopicList } from "@/components/organisms/topic-list/topic-list";
import styles from "./blog-index-template.module.css";

type BlogIndexTemplateProps = {
  categories: Category[];
  topics: Topic[];
};

export function BlogIndexTemplate({ categories, topics }: BlogIndexTemplateProps) {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="#contenu" className={styles.skipLink}>Aller au contenu</a>
        <p className={styles.school}>École supérieure de technologie et de management</p>
        <h1>Blog officiel de l’ESTM</h1>
        <p>Base pédagogique légère : les étudiants construiront la présentation finale et connecteront l’API.</p>
      </header>
      <main className={styles.main}>
        <CategoryNavigation categories={categories} />
        <TopicList id="contenu" tabIndex={-1} topics={topics} />
      </main>
    </div>
  );
}
