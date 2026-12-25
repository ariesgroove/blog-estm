import type { Topic } from "@/domain/blog";
import { TopicCard } from "@/components/molecules/topic-card/topic-card";
import styles from "./topic-list.module.css";

type TopicListProps = {
  topics: Topic[];
  id?: string;
  tabIndex?: number;
  emptyMessage?: string;
};

export function TopicList({
  topics,
  id,
  tabIndex,
  emptyMessage = "Aucun sujet n’est disponible pour le moment.",
}: TopicListProps) {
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
        <p className={styles.empty}>{emptyMessage}</p>
      ) : (
        <div className={styles.list}>
          {topics.map((topic, index) => (
            <TopicCard key={topic.id} topic={topic} featured={index === 0} />
          ))}
        </div>
      )}
    </section>
  );
}
