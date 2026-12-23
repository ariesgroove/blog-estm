import Link from "next/link";
import type { CurrentMember } from "@/features/accounts/auth-session";
import { LogoutControl } from "@/components/molecules/logout-control/logout-control";
import styles from "./account-navigation.module.css";

type AccountNavigationProps = {
  member: CurrentMember;
};

export function AccountNavigation({ member }: AccountNavigationProps) {
  return (
    <header className={styles.header}>
      <a href="#contenu" className={styles.skipLink}>Aller au contenu</a>
      <nav aria-label="Compte" className={styles.navigation}>
        <Link href="/" className={styles.home}>Blog ESTM</Link>
        <ul className={styles.links}>
          <li><Link href="/">Accueil</Link></li>
          {member.status === "member" ? (
            <>
              <li><Link href="/topics/nouveau">Nouveau sujet</Link></li>
              <li><Link href="/profil">Profil</Link></li>
              <li><LogoutControl /></li>
            </>
          ) : (
            <>
              <li><Link href="/connexion">Connexion</Link></li>
              <li><Link href="/inscription">Inscription</Link></li>
            </>
          )}
        </ul>
      </nav>
      {member.status === "unavailable" && (
        <p role="status" className={styles.notice}>
          Impossible de vérifier la session. Les informations du compte restent indisponibles.
        </p>
      )}
    </header>
  );
}
