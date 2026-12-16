import Link from "next/link";
import { notFound } from "next/navigation";
import { demoTopics } from "@/data/demo-content";
import { demoTopicRepository } from "@/features/topics/topic-repository";
import { CategoryLabel } from "@/components/molecules/category-label/category-label";
import styles from "./topic.module.css";

// The page resolves a URL parameter before rendering; a blocking route avoids
// pretending that an instant shell can be generated for unknown topic slugs.
export const instant = false;

export function generateStaticParams() {
  return demoTopics.map((topic) => ({ slug: topic.slug }));
}

type TopicPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function TopicPage({ params }: TopicPageProps) {
  const { slug } = await params;
  const topic = await demoTopicRepository.findBySlug(slug);
  if (!topic) notFound();

  return (
    <main className={styles.page}>
      <Link href="/">← Retour aux sujets</Link>
      <article>
        <CategoryLabel color={topic.category.color} name={topic.category.name} />
        <h1>{topic.title}</h1>
        <p className={styles.meta}>Publié par {topic.author.displayName}</p>
        <p>{topic.body}</p>
      </article>
      <section aria-labelledby="comments-heading" className={styles.comments}>
        <h2 id="comments-heading">Commentaires</h2>
        <p>Aucun commentaire de démonstration. Cette partie sera reliée à l’API par les étudiants.</p>
      </section>
    </main>
  );
}
