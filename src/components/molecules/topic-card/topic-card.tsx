import Link from "next/link";
import type { Topic } from "@/domain/blog";
import { CategoryLabel } from "@/components/molecules/category-label/category-label";
import styles from "./topic-card.module.css";

type TopicCardProps = {
  topic: Topic;
};

export function TopicCard({ topic }: TopicCardProps) {
  return (
    <article className={styles.card}>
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
