import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockedActions = vi.hoisted(() => ({
  loginAction: vi.fn(),
  signupRequestAction: vi.fn(),
  signupConfirmAction: vi.fn(),
}));

vi.mock("@/features/accounts/account-actions", () => mockedActions);

import { LoginForm } from "./login-form";
import { SignupForm } from "./signup-form";

describe("account forms", () => {
  beforeEach(() => {
    mockedActions.loginAction.mockReset();
    mockedActions.signupRequestAction.mockReset();
    mockedActions.signupConfirmAction.mockReset();
  });

  it("announces login errors and keeps the entered address visible", async () => {
    mockedActions.loginAction.mockResolvedValue({
      status: "error",
      message: "Adresse e-mail ou mot de passe incorrect.",
    });
    render(<LoginForm nextPath="/profil" />);

    fireEvent.change(screen.getByLabelText("Adresse e-mail"), {
      target: { value: "member@example.test" },
    });
    fireEvent.change(screen.getByLabelText("Mot de passe"), {
      target: { value: "wrong-synthetic-password" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Se connecter" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/incorrect/i);
    expect(screen.getByLabelText("Adresse e-mail")).toHaveValue("member@example.test");
    const submitted = mockedActions.loginAction.mock.calls[0][1] as FormData;
    expect(submitted.get("password")).toBe("wrong-synthetic-password");
  });

  it("does not describe signup 202 as account creation and shows code errors", async () => {
    mockedActions.signupRequestAction.mockResolvedValue({
      status: "accepted",
      email: "member@example.test",
    });
    mockedActions.signupConfirmAction.mockResolvedValue({
      status: "error",
      message: "Code invalide, expiré ou déjà utilisé. Vérifiez-le puis réessayez.",
    });
    render(<SignupForm />);

    fireEvent.change(screen.getByLabelText("Adresse e-mail"), {
      target: { value: "member@example.test" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Demander un code" }));

    expect(await screen.findByLabelText("Code reçu")).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(/ne confirme pas encore la création/i);
    expect(screen.queryByText(/^Compte créé\./)).not.toBeInTheDocument();

    fireEvent.change(screen.getByLabelText("Code reçu"), { target: { value: "000000" } });
    fireEvent.change(screen.getByLabelText("Nom affiché"), { target: { value: "Membre Test" } });
    fireEvent.change(screen.getByLabelText("Mot de passe (12 caractères minimum)"), {
      target: { value: "synthetic-password-123" },
    });
    fireEvent.change(screen.getByLabelText("Confirmer le mot de passe"), {
      target: { value: "synthetic-password-123" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Confirmer l’inscription" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/code invalide/i);
    await waitFor(() => {
      expect(mockedActions.signupConfirmAction).toHaveBeenCalled();
    });
    const submitted = mockedActions.signupConfirmAction.mock.calls[0][1] as FormData;
    expect(submitted.get("email")).toBe("member@example.test");
    expect(submitted.get("code")).toBe("000000");
  });
});
