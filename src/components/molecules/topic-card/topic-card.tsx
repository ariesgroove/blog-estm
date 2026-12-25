import Link from "next/link";
import type { Topic } from "@/domain/blog";
import { CategoryLabel } from "@/components/molecules/category-label/category-label";
import styles from "./topic-card.module.css";

type TopicCardProps = {
  topic: Topic;
  featured?: boolean;
};

export function TopicCard({ topic, featured = false }: TopicCardProps) {
  return (
    <article className={featured ? `${styles.card} ${styles.featured}` : styles.card}>
      {featured && <p className={styles.featuredLabel}>À la une</p>}
      <CategoryLabel color={topic.category.color} name={topic.category.name} />
      <h3><Link href={`/topics/${topic.slug}`}>{topic.title}</Link></h3>
      <p>{topic.excerpt}</p>
      <p className={styles.meta}>
        Par {topic.author.displayName}
        {topic.commentCount !== undefined && <> · {topic.commentCount} commentaire{topic.commentCount === 1 ? "" : "s"}</>}
      </p>
    </article>
  );
}
