"use client";

import { useActionState } from "react";
import { logoutAction, type ActionState } from "@/features/accounts/account-actions";
import styles from "./logout-control.module.css";

const initialState: ActionState = { status: "idle" };

export function LogoutControl() {
  const [state, action, pending] = useActionState(logoutAction, initialState);
  return (
    <div className={styles.control}>
      <form action={action}>
        <button type="submit" disabled={pending}>
          {pending ? "Déconnexion…" : "Déconnexion"}
        </button>
      </form>
      {state.status === "error" && <span role="alert">{state.message}</span>}
    </div>
  );
}
