import { redirect } from "next/navigation";
import { currentMember } from "@/features/accounts/auth-session";
import styles from "@/app/account.module.css";

export default async function ProfilePage() {
  const member = await currentMember();
  if (member.status === "expired") redirect("/api/auth/clear-session");
  if (member.status === "visitor") redirect("/connexion?next=%2Fprofil");

  return (
    <main id="contenu" tabIndex={-1} className={styles.page}>
      <h1>Profil</h1>
      {member.status === "unavailable" ? (
        <p role="alert">Impossible de vérifier le profil pour le moment. Réessayez ultérieurement.</p>
      ) : (
        <dl className={styles.profile}>
          <dt>Nom affiché</dt>
          <dd>{member.profile.display_name}</dd>
          <dt>Adresse e-mail</dt>
          <dd>{member.profile.email}</dd>
          <dt>Rôle</dt>
          <dd>{member.profile.role}</dd>
        </dl>
      )}
    </main>
  );
}
