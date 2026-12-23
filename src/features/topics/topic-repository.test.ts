import { afterEach, describe, expect, it, vi } from "vitest";
import { demoTopics } from "@/data/demo-content";
import {
  filterTopicsByCategory,
  findTopicWithComments,
  listCategoriesWithDemo,
  listTopicsWithDemo,
} from "./topic-repository";

const apiBase = "https://api.example.test";
const remoteTopic = {
  id: 42,
  title: "Sujet distant",
  body: "Texte synthétique du sujet distant.",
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

describe("topic repository with demo data", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("adds public API topics to, rather than replacing, the demo topics", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      response(200, { items: [remoteTopic], offset: 0, limit: 100 }),
    ));

    const result = await listTopicsWithDemo();

    expect(result.remoteUnavailable).toBe(false);
    expect(result.topics.slice(0, demoTopics.length)).toEqual(demoTopics);
    expect(result.topics[result.topics.length - 1]).toMatchObject({ id: "42", title: "Sujet distant" });
  });

  it("keeps demo content visible and reports remote failure", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response(503)));

    await expect(listTopicsWithDemo()).resolves.toEqual({
      topics: demoTopics,
      remoteUnavailable: true,
    });
  });

  it("uses API category IDs and preserves demo categories when the category service is unavailable", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(
      response(200, [{
        id: 3,
        code: "technologie",
        name: "Technologie",
        color_hex: "#0F766E",
        sort_order: 3,
      }]),
    ));

    await expect(listCategoriesWithDemo(demoTopics)).resolves.toEqual({
      categories: [{
        id: "3",
        slug: "technologie",
        name: "Technologie",
        color: "#0F766E",
      }],
      remoteUnavailable: false,
    });

    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response(503)));
    await expect(listCategoriesWithDemo(demoTopics)).resolves.toMatchObject({
      remoteUnavailable: true,
      categories: expect.arrayContaining([
        expect.objectContaining({ id: "cat-tech", slug: "technologie" }),
      ]),
    });
  });

  it("filters API topics by ID and demo topics by their matching category code", () => {
    const apiTopic = {
      ...demoTopics[0],
      id: "42",
      category: { ...demoTopics[2].category, id: "3" },
    };

    expect(filterTopicsByCategory([...demoTopics, apiTopic], {
      id: "3",
      slug: "technologie",
      name: "Technologie",
      color: "#0F766E",
    })).toEqual([demoTopics[2], apiTopic]);
    expect(filterTopicsByCategory(demoTopics, {
      id: "99",
      slug: "sans-sujet",
      name: "Sans sujet",
      color: "#000000",
    })).toEqual([]);
  });

  it("loads an API topic and its comments by numeric route id", async () => {
    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    const apiComment = {
      id: 11,
      topic_id: 42,
      parent_id: null,
      body: "Commentaire de démonstration API.",
      author: remoteTopic.author,
      created_at: "2026-12-21T11:00:00Z",
    };
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(response(200, remoteTopic))
      .mockResolvedValueOnce(response(200, [apiComment]));
    vi.stubGlobal("fetch", fetchMock);

    await expect(findTopicWithComments("42")).resolves.toMatchObject({
      status: "found",
      source: "api",
      topic: { id: "42", slug: "42" },
      comments: [{ id: "11", author: { displayName: "Membre Test" } }],
      commentsUnavailable: false,
    });
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([
      `${apiBase}/api/v1/topics/42`,
      `${apiBase}/api/v1/topics/42/comments`,
    ]);
  });

  it("returns demo comments for demo routes and distinguishes API outages from missing topics", async () => {
    const demoResult = await findTopicWithComments("preparer-demonstration-projet");
    expect(demoResult).toMatchObject({
      status: "found",
      source: "demo",
      comments: [{ id: "comment-demo-1" }],
    });

    vi.stubEnv("ESTM_BLOG_API_URL", apiBase);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(response(503)));
    await expect(findTopicWithComments("42")).resolves.toEqual({ status: "unavailable" });
    await expect(findTopicWithComments("not-a-topic-id")).resolves.toEqual({ status: "not-found" });
  });
});
