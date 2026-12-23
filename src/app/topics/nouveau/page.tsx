import Link from "next/link";
import { redirect } from "next/navigation";
import { TopicForm } from "@/components/organisms/topic-forms/topic-form";
import { currentMember } from "@/features/accounts/auth-session";
import { listWritableCategories } from "@/features/topics/topic-repository";
import { TopicApiError } from "@/features/topics/topic-api";
import type { Category } from "@/domain/blog";
import styles from "@/app/account.module.css";

export default async function NewTopicPage() {
  const member = await currentMember();
  if (member.status === "visitor") redirect("/connexion?next=%2Ftopics%2Fnouveau");
  if (member.status === "expired") redirect("/api/auth/clear-session");

  if (member.status === "unavailable") {
    return (
      <main id="contenu" tabIndex={-1} className={styles.page}>
        <h1>Nouveau sujet</h1>
        <p role="alert">Impossible de vérifier votre session. Aucun sujet ne peut être publié pour le moment.</p>
        <p><Link href="/">Retour aux sujets</Link></p>
      </main>
    );
  }

  let categories: Category[] | undefined;
  try {
    categories = await listWritableCategories();
  } catch (error) {
    if (!(error instanceof TopicApiError)) throw error;
  }

  if (!categories) {
    return (
      <main id="contenu" tabIndex={-1} className={styles.page}>
        <h1>Nouveau sujet</h1>
        <p role="alert">Impossible de charger les catégories du service central. Réessayez plus tard.</p>
        <p><Link href="/">Retour aux sujets</Link></p>
      </main>
    );
  }

  return (
    <main id="contenu" tabIndex={-1} className={styles.page}>
      <h1>Nouveau sujet</h1>
      <p className={styles.intro}>Le sujet sera publié sous le nom de votre compte membre.</p>
      <TopicForm categories={categories} />
    </main>
  );
}
