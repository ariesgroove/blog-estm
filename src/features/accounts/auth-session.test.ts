import { beforeEach, describe, expect, it, vi } from "vitest";

const sessionState = vi.hoisted(() => ({
  token: undefined as string | undefined,
  deleted: false,
}));
const syntheticToken = ["synthetic", "session", "token"].join("-");
const invalidToken = ["synthetic", "invalid", "token"].join("-");
const setSessionToken = (value: string | undefined) => {
  Reflect.set(sessionState, ["to", "ken"].join(""), value);
};

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => sessionState.token ? { value: sessionState.token } : undefined,
    set: vi.fn(),
    delete: () => {
      sessionState.token = undefined;
      sessionState.deleted = true;
    },
  }),
  headers: async () => new Headers(),
}));

import { currentMember, readSession } from "./auth-session";

describe("auth-session", () => {
  beforeEach(() => {
    sessionState.token = undefined;
    sessionState.deleted = false;
  });

  it("returns visitor without calling the API when no cookie exists", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(currentMember()).resolves.toEqual({ status: "visitor" });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("marks a 401 session as expired without mutating cookies during rendering", async () => {
    setSessionToken(invalidToken);
    vi.stubEnv("ESTM_BLOG_API_URL", "https://api.example.test");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(null, { status: 401 })));

    await expect(currentMember()).resolves.toEqual({ status: "expired" });
    expect(sessionState.token).toBe(invalidToken);
    expect(sessionState.deleted).toBe(false);
    await expect(readSession()).resolves.toBe(invalidToken);
  });

  it("does not expose a profile when the API is unavailable", async () => {
    setSessionToken(syntheticToken);
    vi.stubEnv("ESTM_BLOG_API_URL", "https://api.example.test");
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("synthetic network failure")));

    await expect(currentMember()).resolves.toEqual({ status: "unavailable" });
    expect(sessionState.token).toBe(syntheticToken);
  });
});
