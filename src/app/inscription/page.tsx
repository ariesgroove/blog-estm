import { SignupForm } from "@/components/organisms/account-forms/signup-form";
import styles from "@/app/account.module.css";

export default function SignupPage() {
  return (
    <main id="contenu" tabIndex={-1} className={styles.page}>
      <h1>Inscription</h1>
      <p className={styles.intro}>Créez un compte membre avec une adresse e-mail et un code de confirmation.</p>
      <SignupForm />
    </main>
  );
}
