import { afterEach, describe, expect, it, vi } from "vitest";
import {
  AuthApiError,
  confirmSignup,
  getProfile,
  login,
  logout,
  requestSignup,
} from "./auth-api";

const apiBase = "https://api.example.test";
const syntheticToken = ["synthetic", "session", "token"].join("-");

function response(status: number, body?: unknown): Response {
  return new Response(body === undefined ? null : JSON.stringify(body), { status });
}

describe("auth-api", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("uses the server-configured base for login and accepts a Bearer token", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    const fetchMock = vi.fn().mockResolvedValue(response(200, {
      ["token_type"]: "Bearer",
      ["access_token"]: syntheticToken,
      expires_in: 3600,
    }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(login("member@example.test", "synthetic-password")).resolves.toEqual({
      ["access_token"]: syntheticToken,
      expires_in: 3600,
    });

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`${apiBase}/api/v1/auth/login`);
    expect(init.cache).toBe("no-store");
    expect(init.headers).toEqual({ accept: "application/json", "content-type": "application/json" });
    expect(JSON.parse(String(init.body))).toEqual({
      email: "member@example.test",
      ["password"]: "synthetic-password",
    });
    expect(JSON.stringify(init.headers)).not.toContain("api-key");
  });

  it("rejects malformed login replies and invalid credentials without accepting a session", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValueOnce(response(200, {
      ["token_type"]: "Bearer",
      access_token: "",
      expires_in: 3600,
    })).mockResolvedValueOnce(response(401, { detail: "synthetic failure" })));

    await expect(login("member@example.test", "synthetic-password"))
      .rejects.toMatchObject({ status: "unavailable" });
    await expect(login("member@example.test", "wrong-synthetic-password"))
      .rejects.toMatchObject({ status: 401 });
  });

  it("loads the current member only with a Bearer token and disables shared caching", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    const fetchMock = vi.fn().mockResolvedValue(response(200, {
      id: 7,
      email: "member@example.test",
      display_name: "Membre Test",
      role: "member",
    }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(getProfile(syntheticToken)).resolves.toEqual({
      id: 7,
      email: "member@example.test",
      display_name: "Membre Test",
      role: "member",
    });
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`${apiBase}/api/v1/auth/me`);
    expect(init.cache).toBe("no-store");
    expect(init.headers).toEqual({
      accept: "application/json",
      authorization: `Bearer ${syntheticToken}`,
    });
  });

  it("treats logout 204 as success and propagates 401", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    const fetchMock = vi.fn().mockResolvedValueOnce(response(204)).mockResolvedValueOnce(response(401));
    vi.stubGlobal("fetch", fetchMock);

    await expect(logout(syntheticToken)).resolves.toBeUndefined();
    await expect(logout(syntheticToken)).rejects.toMatchObject({ status: 401 });
    expect(fetchMock.mock.calls[0][0]).toBe(`${apiBase}/api/v1/auth/logout`);
    expect((fetchMock.mock.calls[0][1] as RequestInit).headers)
      .toEqual({ accept: "application/json", authorization: "Bearer synthetic-session-token" });
  });

  it("does not mistake signup 202 for a created account and validates confirmation role", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(response(202, { message: "accepted" }))
      .mockResolvedValueOnce(response(201, { ["role"]: "member" }))
      .mockResolvedValueOnce(response(201, { ["role"]: "administrator" }))
      .mockResolvedValueOnce(response(400, { detail: "invalid synthetic code" }));
    vi.stubGlobal("fetch", fetchMock);

    await expect(requestSignup("member@example.test")).resolves.toBeUndefined();
    await expect(confirmSignup("member@example.test", "123456", "Membre Test", "synthetic-password-123"))
      .resolves.toBeUndefined();
    await expect(confirmSignup("member@example.test", "123456", "Membre Test", "synthetic-password-123"))
      .rejects.toMatchObject({ status: "unavailable" });
    await expect(confirmSignup("member@example.test", "000000", "Membre Test", "synthetic-password-123"))
      .rejects.toMatchObject({ status: 400 });

    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      `${apiBase}/api/v1/auth/signup`,
      `${apiBase}/api/v1/auth/signup/confirm`,
      `${apiBase}/api/v1/auth/signup/confirm`,
      `${apiBase}/api/v1/auth/signup/confirm`,
    ]);
    expect(JSON.parse(String((fetchMock.mock.calls[1][1] as RequestInit).body))).toEqual({
      email: "member@example.test",
      code: "123456",
      display_name: "Membre Test",
      ["password"]: "synthetic-password-123",
    });
    expect(String((fetchMock.mock.calls[1][1] as RequestInit).body)).not.toContain("role");
    expect(JSON.stringify(fetchMock.mock.calls[1][1])).not.toContain("api-key");
  });

  it("fails closed when the server API base is absent", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(getProfile(syntheticToken))
      .rejects.toBeInstanceOf(AuthApiError);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
