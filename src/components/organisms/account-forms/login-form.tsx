"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { loginAction, type ActionState } from "@/features/accounts/account-actions";
import styles from "@/app/account.module.css";

const initialState: ActionState = { status: "idle" };

type LoginFormProps = { nextPath: string };

export function LoginForm({ nextPath }: LoginFormProps) {
  const [state, action, pending] = useActionState(loginAction, initialState);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  return (
    <form action={action} className={styles.form}>
      <input type="hidden" name="next" value={nextPath} />
      {state.status === "error" && <p role="alert" className={styles.error}>{state.message}</p>}
      <label htmlFor="login-email">Adresse e-mail</label>
      <input
        id="login-email"
        name="email"
        type="email"
        autoComplete="email"
        required
        value={email}
        onChange={(event) => setEmail(event.currentTarget.value)}
      />
      <label htmlFor="login-password">Mot de passe</label>
      <input
        id="login-password"
        name="password"
        type="password"
        autoComplete="current-password"
        required
        value={password}
        onChange={(event) => setPassword(event.currentTarget.value)}
      />
      <button type="submit" disabled={pending}>{pending ? "Connexion…" : "Se connecter"}</button>
      <p>Pas encore de compte ? <Link href="/inscription">Créer un compte</Link></p>
    </form>
  );
}
