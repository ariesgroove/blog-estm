"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import {
  signupConfirmAction,
  signupRequestAction,
  type ActionState,
} from "@/features/accounts/account-actions";
import styles from "@/app/account.module.css";

const initialState: ActionState = { status: "idle" };

export function SignupForm() {
  const [requestState, requestAction, requestPending] = useActionState(signupRequestAction, initialState);
  const [confirmState, confirmAction, confirmPending] = useActionState(signupConfirmAction, initialState);
  const [email, setEmail] = useState("");
  const [confirmation, setConfirmation] = useState({
    code: "",
    displayName: "",
    password: "",
    passwordConfirmation: "",
  });

  if (confirmState.status === "created") {
    return (
      <p role="status" className={styles.success}>
        Compte créé. Vous pouvez maintenant <Link href="/connexion">vous connecter</Link>.
      </p>
    );
  }

  if (requestState.status === "accepted") {
    return (
      <form action={confirmAction} className={styles.form}>
        <input type="hidden" name="email" value={requestState.email} />
        {confirmState.status === "error" && <p role="alert" className={styles.error}>{confirmState.message}</p>}
        <p role="status">
          Si cette adresse peut être inscrite, un code valable dix minutes a été envoyé. Cette étape ne confirme pas encore la création du compte.
        </p>
        <label htmlFor="signup-code">Code reçu</label>
        <input
          id="signup-code"
          name="code"
          autoComplete="one-time-code"
          required
          value={confirmation.code}
          onChange={(event) => setConfirmation({ ...confirmation, code: event.currentTarget.value })}
        />
        <label htmlFor="signup-name">Nom affiché</label>
        <input
          id="signup-name"
          name="display_name"
          autoComplete="name"
          required
          value={confirmation.displayName}
          onChange={(event) => setConfirmation({ ...confirmation, displayName: event.currentTarget.value })}
        />
        <label htmlFor="signup-password">Mot de passe (12 caractères minimum)</label>
        <input
          id="signup-password"
          name="password"
          type="password"
          minLength={12}
          autoComplete="new-password"
          required
          value={confirmation.password}
          onChange={(event) => setConfirmation({ ...confirmation, ["password"]: event.currentTarget.value })}
        />
        <label htmlFor="signup-password-confirmation">Confirmer le mot de passe</label>
        <input
          id="signup-password-confirmation"
          name="password_confirmation"
          type="password"
          minLength={12}
          autoComplete="new-password"
          required
          value={confirmation.passwordConfirmation}
          onChange={(event) => setConfirmation({ ...confirmation, passwordConfirmation: event.currentTarget.value })}
        />
        <button type="submit" disabled={confirmPending}>
          {confirmPending ? "Vérification…" : "Confirmer l’inscription"}
        </button>
      </form>
    );
  }

  return (
    <form action={requestAction} className={styles.form}>
      {requestState.status === "error" && <p role="alert" className={styles.error}>{requestState.message}</p>}
      <p>
        La demande de code ne crée pas de compte. La création ne sera confirmée qu’après validation du code.
      </p>
      <label htmlFor="signup-email">Adresse e-mail</label>
      <input
        id="signup-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.currentTarget.value)}
      />
      <button type="submit" disabled={requestPending}>
        {requestPending ? "Envoi de la demande…" : "Demander un code"}
      </button>
      <p>Déjà inscrit ? <Link href="/connexion">Se connecter</Link></p>
    </form>
  );
}
