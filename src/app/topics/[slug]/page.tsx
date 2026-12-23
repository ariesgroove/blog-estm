import Link from "next/link";
import { notFound } from "next/navigation";
import { CommentForm } from "@/components/organisms/topic-forms/comment-form";
import { currentMember } from "@/features/accounts/auth-session";
import { findTopicWithComments } from "@/features/topics/topic-repository";
import { demoTopics } from "@/data/demo-content";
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
  const result = await findTopicWithComments(slug);
  if (result.status === "not-found") notFound();
  if (result.status === "unavailable") {
    return (
      <main id="contenu" tabIndex={-1} className={styles.page}>
        <Link href="/">← Retour aux sujets</Link>
        <h1>Discussion indisponible</h1>
        <p role="alert">Impossible de charger cette discussion depuis le service central. Réessayez plus tard.</p>
      </main>
    );
  }

  const { topic, comments, commentsUnavailable, source } = result;
  const member = source === "api" ? await currentMember() : undefined;
  const apiTopicId = source === "api" ? topic.id : undefined;

  return (
    <main id="contenu" tabIndex={-1} className={styles.page}>
      <Link href="/">← Retour aux sujets</Link>
      <article>
        <CategoryLabel color={topic.category.color} name={topic.category.name} />
        <h1>{topic.title}</h1>
        <p className={styles.meta}>Publié par {topic.author.displayName}</p>
        <p>{topic.body}</p>
        {source === "demo" && <p className={styles.source}>Sujet de démonstration · lecture seule</p>}
      </article>
      <section aria-labelledby="comments-heading" className={styles.comments}>
        <h2 id="comments-heading">Commentaires</h2>
        {commentsUnavailable && (
          <p role="alert">Les commentaires du service central sont momentanément indisponibles.</p>
        )}
        {comments.length > 0 ? (
          <ul className={styles.commentList}>
            {comments.map((comment) => (
              <li key={comment.id}>
                <p className={styles.commentAuthor}>Par {comment.author.displayName}</p>
                <p>{comment.body}</p>
              </li>
            ))}
          </ul>
        ) : !commentsUnavailable && (
          <p>
            {source === "demo"
              ? "Aucun commentaire de démonstration pour le moment."
              : "Aucun commentaire pour le moment."}
          </p>
        )}
        {source === "demo" ? (
          <p className={styles.source}>Les discussions de démonstration sont en lecture seule.</p>
        ) : member?.status === "member" && apiTopicId ? (
          <CommentForm topicId={apiTopicId} />
        ) : member?.status === "visitor" ? (
          <p><Link href={`/connexion?next=%2Ftopics%2F${apiTopicId}`}>Connectez-vous pour commenter.</Link></p>
        ) : (
          <p role="status">Impossible de vérifier votre session pour autoriser un commentaire.</p>
        )}
      </section>
    </main>
  );
}
