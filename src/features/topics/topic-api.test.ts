import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createApiComment,
  createApiTopic,
  getApiComments,
  listApiCategories,
  listApiTopics,
  TopicApiError,
} from "./topic-api";

const apiBase = "https://api.example.test";
const token = "synthetic-member-session";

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

function response(status: number, body?: unknown): Response {
  return new Response(body === undefined ? null : JSON.stringify(body), { status });
}

describe("topic API", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("maps public list and category contracts without credentials", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(response(200, { items: [topicResponse], offset: 0, limit: 100 }))
      .mockResolvedValueOnce(response(200, [topicResponse.category]));
    vi.stubGlobal("fetch", fetchMock);

    const topics = await listApiTopics();
    const categories = await listApiCategories();

    expect(topics[0]).toMatchObject({
      id: "42",
      slug: "42",
      author: { displayName: "Membre Test" },
      category: { id: "3", name: "Technologie", color: "#0F766E" },
    });
    expect(categories).toEqual([{
      id: "3",
      slug: "technologie",
      name: "Technologie",
      color: "#0F766E",
    }]);
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      `${apiBase}/api/v1/topics?offset=0&limit=100`,
      `${apiBase}/api/v1/categories`,
    ]);
    expect(fetchMock.mock.calls.every(([, init]) => (init as RequestInit).cache === "no-store")).toBe(true);
    expect(JSON.stringify(fetchMock.mock.calls)).not.toContain("authorization");
  });

  it("uses only the documented topic fields and the member Bearer session", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    const fetchMock = vi.fn().mockResolvedValue(response(201, topicResponse));
    vi.stubGlobal("fetch", fetchMock);

    await expect(createApiTopic(token, {
      title: "Sujet de test",
      body: "Contenu synthétique du sujet de test.",
      category_id: 3,
    })).resolves.toMatchObject({ id: "42" });

    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toBe(`${apiBase}/api/v1/topics`);
    expect(init.method).toBe("POST");
    expect(init.headers).toMatchObject({ authorization: `Bearer ${token}` });
    expect(JSON.parse(String(init.body))).toEqual({
      title: "Sujet de test",
      body: "Contenu synthétique du sujet de test.",
      category_id: 3,
    });
    expect(String(init.body)).not.toContain("role");
    expect(JSON.stringify(init.headers)).not.toContain("api-key");
  });

  it("reads public comments and sends only the required comment body on write", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    const apiComment = {
      id: 11,
      topic_id: 42,
      parent_id: null,
      body: "Commentaire synthétique.",
      author: topicResponse.author,
      created_at: "2026-12-21T11:00:00Z",
    };
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(response(200, [apiComment]))
      .mockResolvedValueOnce(response(201, apiComment));
    vi.stubGlobal("fetch", fetchMock);

    await expect(getApiComments(42)).resolves.toMatchObject([
      { id: "11", topicId: "42", author: { displayName: "Membre Test" } },
    ]);
    await expect(createApiComment(token, 42, "Commentaire synthétique."))
      .resolves.toMatchObject({ topicId: "42", body: "Commentaire synthétique." });

    const [url, init] = fetchMock.mock.calls[1] as [string, RequestInit];
    expect(url).toBe(`${apiBase}/api/v1/topics/42/comments`);
    expect(init.headers).toMatchObject({ authorization: `Bearer ${token}` });
    expect(JSON.parse(String(init.body))).toEqual({ body: "Commentaire synthétique." });
  });

  it("keeps API refusals distinguishable from unavailable or malformed responses", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response(422, { detail: [] })));

    await expect(listApiTopics()).rejects.toMatchObject({ status: 422 });
  });

  it("does not fetch when the server API base is missing", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", "");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    await expect(listApiTopics()).rejects.toBeInstanceOf(TopicApiError);
    expect(fetchMock).not.toHaveBeenCalled();
  });
});
