import { LoginForm } from "@/components/organisms/account-forms/login-form";
import styles from "@/app/account.module.css";

type LoginPageProps = {
  searchParams: Promise<{ next?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { next } = await searchParams;
  const nextPath = typeof next === "string" ? next : "";
  return (
    <main id="contenu" tabIndex={-1} className={styles.page}>
      <h1>Connexion</h1>
      <p className={styles.intro}>Connectez-vous avec votre compte membre ESTM.</p>
      <LoginForm nextPath={nextPath} />
    </main>
  );
}
