import { beforeEach, describe, expect, it, vi } from "vitest";

const sessionState = vi.hoisted(() => ({
  deleted: false,
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    delete: () => {
      sessionState.deleted = true;
    },
  }),
}));

import { GET } from "./route";

describe("clear expired session route", () => {
  beforeEach(() => {
    sessionState.deleted = false;
  });

  it("clears the cookie and redirects to the public home page", async () => {
    const response = await GET(new Request("https://blog.example.test/api/auth/clear-session"));

    expect(sessionState.deleted).toBe(true);
    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("https://blog.example.test/");
  });
});
