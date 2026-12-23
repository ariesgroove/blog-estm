import type { Topic } from "@/domain/blog";
import { TopicCard } from "@/components/molecules/topic-card/topic-card";
import styles from "./topic-list.module.css";

type TopicListProps = {
  topics: Topic[];
  id?: string;
  tabIndex?: number;
};

export function TopicList({ topics, id, tabIndex }: TopicListProps) {
  return (
    <section
      aria-labelledby="topics-heading"
      className={styles.contentTarget}
      id={id}
      tabIndex={tabIndex}
    >
      <div className={styles.headingRow}>
        <h2 id="topics-heading">Sujets récents</h2>
        <p>{topics.length} sujet{topics.length === 1 ? "" : "s"} disponible{topics.length === 1 ? "" : "s"}</p>
      </div>
      {topics.length === 0 ? (
        <p className={styles.empty}>Aucun sujet n’est disponible pour le moment.</p>
      ) : (
        <div className={styles.list}>
          {topics.map((topic) => <TopicCard key={topic.id} topic={topic} />)}
        </div>
      )}
    </section>
  );
}
