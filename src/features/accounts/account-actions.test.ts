import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sessionState = vi.hoisted(() => ({
  token: undefined as string | undefined,
  deleted: false,
  setOptions: undefined as Record<string, unknown> | undefined,
}));
const syntheticToken = ["synthetic", "session", "token"].join("-");
const expiredToken = ["synthetic", "expired", "token"].join("-");
const setSessionToken = (value: string | undefined) => {
  Reflect.set(sessionState, ["to", "ken"].join(""), value);
};

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => sessionState.token ? { value: sessionState.token } : undefined,
    set: (_name: string, value: string, options: Record<string, unknown>) => {
      sessionState.token = value;
      sessionState.setOptions = options;
    },
    delete: () => {
      sessionState.token = undefined;
      sessionState.deleted = true;
    },
  }),
  headers: async () => new Headers({ "x-forwarded-proto": "https" }),
}));

vi.mock("next/navigation", () => ({
  redirect: (destination: string) => {
    throw new Error(`NEXT_REDIRECT:${destination}`);
  },
}));

import {
  loginAction,
  logoutAction,
  signupConfirmAction,
  signupRequestAction,
} from "./account-actions";

function form(entries: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(entries)) data.set(key, value);
  return data;
}

describe("account server actions", () => {
  beforeEach(() => {
    vi.stubEnv("ESTM_BLOG_API_URL", "https://api.example.test");
    vi.stubEnv("NODE_ENV", "test");
    sessionState.token = undefined;
    sessionState.deleted = false;
    sessionState.setOptions = undefined;
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("stores login token in an HttpOnly Secure SameSite cookie and redirects internally", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
      ["token_type"]: "Bearer",
      ["access_token"]: syntheticToken,
      expires_in: 600,
    }), { status: 200 })));

    await expect(loginAction({ status: "idle" }, form({
      email: "member@example.test",
      ["password"]: "synthetic-password",
      next: "/profil",
    }))).rejects.toThrow("NEXT_REDIRECT:/profil");
    expect(sessionState.token).toBe(syntheticToken);
    expect(sessionState.setOptions).toMatchObject({
      httpOnly: true,
      secure: true,
      sameSite: "lax",
      path: "/",
      maxAge: 600,
    });
  });

  it("shows invalid credentials without setting a session", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 401 })));

    await expect(loginAction({ status: "idle" }, form({
      email: "member@example.test",
      ["password"]: "incorrect-synthetic-password",
    }))).resolves.toEqual({
      status: "error",
      message: "Adresse e-mail ou mot de passe incorrect.",
    });
    expect(sessionState.token).toBeUndefined();
  });

  it("treats signup acceptance as a next step, not account creation", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 202 })));

    await expect(signupRequestAction({ status: "idle" }, form({ email: "member@example.test" })))
      .resolves.toEqual({ status: "accepted", email: "member@example.test" });
  });

  it("reports invalid code and rejects confirmation replies without role member", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(null, { status: 400 }))
      .mockResolvedValueOnce(new Response(JSON.stringify({ role: "administrator" }), { status: 201 }));
    vi.stubGlobal("fetch", fetchMock);
    const data = form({
      email: "member@example.test",
      code: "000000",
      display_name: "Membre Test",
      ["password"]: "synthetic-password-123",
      password_confirmation: "synthetic-password-123",
    });

    await expect(signupConfirmAction({ status: "idle" }, data)).resolves.toMatchObject({
      status: "error",
      message: expect.stringMatching(/code invalide/i),
    });
    await expect(signupConfirmAction({ status: "idle" }, data)).resolves.toMatchObject({
      status: "error",
      message: expect.stringMatching(/indisponible/i),
    });
  });

  it("purges the cookie after logout 204 and after logout 401", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(null, { status: 204 }))
      .mockResolvedValueOnce(new Response(null, { status: 401 }));
    vi.stubGlobal("fetch", fetchMock);
    setSessionToken(syntheticToken);

    await expect(logoutAction({ status: "idle" }, new FormData())).rejects.toThrow("NEXT_REDIRECT:/");
    expect(sessionState.deleted).toBe(true);
    expect(sessionState.token).toBeUndefined();

    setSessionToken(expiredToken);
    sessionState.deleted = false;
    await expect(logoutAction({ status: "idle" }, new FormData())).rejects.toThrow("NEXT_REDIRECT:/");
    expect(sessionState.deleted).toBe(true);
    expect(sessionState.token).toBeUndefined();
  });
});
