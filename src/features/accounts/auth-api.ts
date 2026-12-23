export type MemberProfile = {
  id: string | number;
  email: string;
  display_name: string;
  role: string;
};

export type SessionToken = {
  access_token: string;
  expires_in: number;
};

export class AuthApiError extends Error {
  constructor(readonly status: number | "unavailable") {
    super("Auth API request failed");
    this.name = "AuthApiError";
  }
}

function apiUrl(path: string): string {
  const baseUrl = process.env.ESTM_BLOG_API_URL;
  if (!baseUrl) throw new AuthApiError("unavailable");
  return `${baseUrl.replace(/\/+$/, "")}${path}`;
}

async function request(path: string, init: RequestInit): Promise<Response> {
  try {
    return await fetch(apiUrl(path), { ...init, cache: "no-store" });
  } catch {
    throw new AuthApiError("unavailable");
  }
}

async function jsonBody(response: Response): Promise<unknown> {
  try {
    return await response.json() as unknown;
  } catch {
    throw new AuthApiError("unavailable");
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function login(email: string, password: string): Promise<SessionToken> {
  const response = await request("/api/v1/auth/login", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  if (!response.ok) throw new AuthApiError(response.status);

  const body: unknown = await jsonBody(response);
  if (
    !isRecord(body)
    || body.token_type !== "Bearer"
    || typeof body.access_token !== "string"
    || body.access_token.length === 0
    || typeof body.expires_in !== "number"
    || !Number.isFinite(body.expires_in)
    || body.expires_in <= 0
  ) {
    throw new AuthApiError("unavailable");
  }
  return { ["access_token"]: body.access_token, expires_in: body.expires_in };
}

export async function getProfile(token: string): Promise<MemberProfile> {
  const response = await request("/api/v1/auth/me", {
    method: "GET",
    headers: { accept: "application/json", authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new AuthApiError(response.status);

  const body: unknown = await jsonBody(response);
  if (
    !isRecord(body)
    || (typeof body.id !== "string" && typeof body.id !== "number")
    || typeof body.email !== "string"
    || typeof body.display_name !== "string"
    || typeof body.role !== "string"
  ) {
    throw new AuthApiError("unavailable");
  }
  return {
    id: body.id,
    email: body.email,
    display_name: body.display_name,
    role: body.role,
  };
}

export async function logout(token: string): Promise<void> {
  const response = await request("/api/v1/auth/logout", {
    method: "POST",
    headers: { accept: "application/json", authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new AuthApiError(response.status);
  if (response.status !== 204) throw new AuthApiError("unavailable");
}

export async function requestSignup(email: string): Promise<void> {
  const response = await request("/api/v1/auth/signup", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!response.ok) throw new AuthApiError(response.status);
  if (response.status !== 202) throw new AuthApiError("unavailable");
}

export async function confirmSignup(
  email: string,
  code: string,
  displayName: string,
  password: string,
): Promise<void> {
  const response = await request("/api/v1/auth/signup/confirm", {
    method: "POST",
    headers: { accept: "application/json", "content-type": "application/json" },
    body: JSON.stringify({ email, code, display_name: displayName, password }),
  });
  if (!response.ok) throw new AuthApiError(response.status);
  if (response.status !== 201) throw new AuthApiError("unavailable");

  const body: unknown = await jsonBody(response);
  if (!isRecord(body) || body.role !== "member") {
    throw new AuthApiError("unavailable");
  }
}
