import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const sessionState = vi.hoisted(() => ({
  token: undefined as string | undefined,
  deleted: false,
}));

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => sessionState.token ? { value: sessionState.token } : undefined,
    delete: () => {
      sessionState.token = undefined;
      sessionState.deleted = true;
    },
  }),
}));

vi.mock("next/navigation", () => ({
  redirect: (destination: string) => {
    throw new Error(`NEXT_REDIRECT:${destination}`);
  },
}));

const revalidatePath = vi.hoisted(() => vi.fn());
vi.mock("next/cache", () => ({ revalidatePath }));

import { createCommentAction, createTopicAction } from "./topic-actions";

const apiBase = "https://api.example.test";
const syntheticToken = "synthetic-member-session";

function form(entries: Record<string, string>): FormData {
  const data = new FormData();
  for (const [key, value] of Object.entries(entries)) data.set(key, value);
  return data;
}

function response(status: number, body?: unknown): Response {
  return new Response(body === undefined ? null : JSON.stringify(body), { status });
}

const topicResponse = {
  id: 42,
  title: "Sujet de test",
  body: "Contenu synthétique du sujet de test.",
  category: {
    id: 3,
    code: "technologie",
    name: "Technologie",
    color_hex: "#0F766E",
    sort_order: 3,
  },
  author: { id: 8, username: "test-member", display_name: "Membre Test" },
  created_at: "2026-12-20T10:00:00Z",
  updated_at: "2026-12-20T10:00:00Z",
};

describe("topic server actions", () => {
  beforeEach(() => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    sessionState.token = syntheticToken;
    sessionState.deleted = false;
    revalidatePath.mockReset();
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("requires a member session before attempting to create a topic", async () => {
    sessionState.token = undefined;
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(createTopicAction({ status: "idle" }, form({
      title: "Sujet de test",
      body: "Texte synthétique assez long.",
      category_id: "3",
    }))).resolves.toMatchObject({ status: "error", message: expect.stringMatching(/connectez-vous/i) });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("requires a member session before attempting to add a comment", async () => {
    sessionState.token = undefined;
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(createCommentAction({ status: "idle" }, form({
      topic_id: "42",
      body: "Commentaire synthétique.",
    }))).resolves.toMatchObject({ status: "error", message: expect.stringMatching(/connectez-vous/i) });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("posts only the OpenAPI topic fields with the member Bearer session", async () => {
    const fetchMock = vi.fn().mockResolvedValue(response(201, topicResponse));
    vi.stubGlobal("fetch", fetchMock);

    await expect(createTopicAction({ status: "idle" }, form({
      title: "Sujet de test",
      body: "Contenu synthétique du sujet de test.",
      category_id: "3",
    }))).rejects.toThrow("NEXT_REDIRECT:/topics/42");

    expect(fetchMock.mock.calls[0][0]).toBe(`${apiBase}/api/v1/topics`);
    const init = fetchMock.mock.calls[0][1] as RequestInit;
    expect(init.headers).toMatchObject({ authorization: `Bearer ${syntheticToken}` });
    expect(JSON.parse(String(init.body))).toEqual({
      title: "Sujet de test",
      body: "Contenu synthétique du sujet de test.",
      category_id: 3,
    });
  });

  it("posts comment body only, revalidates the topic, and clears an expired session", async () => {
    const apiComment = {
      id: 11,
      topic_id: 42,
      parent_id: null,
      body: "Commentaire synthétique.",
      author: topicResponse.author,
      created_at: "2026-12-21T11:00:00Z",
    };
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(response(201, apiComment))
      .mockResolvedValueOnce(response(401));
    vi.stubGlobal("fetch", fetchMock);

    await expect(createCommentAction({ status: "idle" }, form({
      topic_id: "42",
      body: "Commentaire synthétique.",
    }))).resolves.toEqual({ status: "success", commentId: "11" });
    expect(JSON.parse(String((fetchMock.mock.calls[0][1] as RequestInit).body))).toEqual({
      body: "Commentaire synthétique.",
    });
    expect(revalidatePath).toHaveBeenCalledWith("/topics/42");

    await expect(createCommentAction({ status: "idle" }, form({
      topic_id: "42",
      body: "Commentaire synthétique.",
    }))).resolves.toMatchObject({ status: "error", message: expect.stringMatching(/session a expiré/i) });
    expect(sessionState.deleted).toBe(true);
  });
});
