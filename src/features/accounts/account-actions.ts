"use server";

import { redirect } from "next/navigation";
import { AuthApiError, confirmSignup, login, logout, requestSignup } from "./auth-api";
import { clearSession, readSession, storeSession } from "./auth-session";

export type ActionState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "accepted"; email: string }
  | { status: "created" };

const invalidForm = "Vérifiez les champs indiqués puis réessayez.";
const unavailable = "Le service est temporairement indisponible. Vos champs sont conservés ; réessayez.";

function formString(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function emailIsValid(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function apiErrorMessage(error: unknown, kind: "login" | "signup" | "confirm"): string {
  if (!(error instanceof AuthApiError)) return unavailable;
  if (kind === "login" && error.status === 401) return "Adresse e-mail ou mot de passe incorrect.";
  if (kind === "confirm" && error.status === 400) return "Code invalide, expiré ou déjà utilisé. Vérifiez-le puis réessayez.";
  if (error.status === 422) return "Certains champs sont invalides. Vérifiez-les puis réessayez.";
  if (error.status === 429) return "Trop de tentatives. Attendez avant de réessayer.";
  if (error.status === 502 || error.status === 503 || error.status === "unavailable") return unavailable;
  return "La demande n’a pas abouti. Vérifiez les informations puis réessayez.";
}

export async function loginAction(_previous: ActionState, data: FormData): Promise<ActionState> {
  const email = formString(data, "email");
  const passwordValue = data.get("password");
  const password = typeof passwordValue === "string" ? passwordValue : "";
  if (!emailIsValid(email) || password.length === 0) return { status: "error", message: invalidForm };

  try {
    const session = await login(email, password);
    await storeSession(session);
  } catch (error) {
    return { status: "error", message: apiErrorMessage(error, "login") };
  }

  const requestedPath = formString(data, "next");
  const destination = requestedPath.startsWith("/") && !requestedPath.startsWith("//")
    ? requestedPath
    : "/profil";
  redirect(destination);
}

export async function signupRequestAction(_previous: ActionState, data: FormData): Promise<ActionState> {
  const email = formString(data, "email");
  if (!emailIsValid(email)) return { status: "error", message: invalidForm };

  try {
    await requestSignup(email);
    return { status: "accepted", email };
  } catch (error) {
    return { status: "error", message: apiErrorMessage(error, "signup") };
  }
}

export async function signupConfirmAction(_previous: ActionState, data: FormData): Promise<ActionState> {
  const email = formString(data, "email");
  const code = formString(data, "code");
  const displayName = formString(data, "display_name");
  const passwordValue = data.get("password");
  const password = typeof passwordValue === "string" ? passwordValue : "";
  const passwordConfirmationValue = data.get("password_confirmation");
  const passwordConfirmation = typeof passwordConfirmationValue === "string" ? passwordConfirmationValue : "";

  if (
    !emailIsValid(email)
    || code.length === 0
    || displayName.length === 0
    || password.length < 12
    || password.toLocaleLowerCase() === displayName.toLocaleLowerCase()
    || password.toLocaleLowerCase() === email.toLocaleLowerCase()
    || password !== passwordConfirmation
  ) {
    return { status: "error", message: invalidForm };
  }

  try {
    await confirmSignup(email, code, displayName, password);
    return { status: "created" };
  } catch (error) {
    return { status: "error", message: apiErrorMessage(error, "confirm") };
  }
}

export async function logoutAction(_previous: ActionState, _data: FormData): Promise<ActionState> {
  void _previous;
  void _data;
  const token = await readSession();
  if (!token) {
    await clearSession();
    redirect("/");
  }

  try {
    await logout(token);
  } catch (error) {
    if (error instanceof AuthApiError && error.status === 401) {
      await clearSession();
      redirect("/");
    }
    return { status: "error", message: apiErrorMessage(error, "login") };
  }
  await clearSession();
  redirect("/");
}
