import type { Category, Comment, Topic } from "@/domain/blog";

export class TopicApiError extends Error {
  constructor(readonly status: number | "unavailable") {
    super("Topic API request failed");
    this.name = "TopicApiError";
  }
}

type ApiCategory = {
  id: number;
  code: string;
  name: string;
  color_hex: string;
  sort_order: number;
};

type ApiAuthor = {
  id: number;
  username: string;
  display_name: string;
};

type ApiTopic = {
  id: number;
  title: string;
  body: string;
  category: ApiCategory;
  author: ApiAuthor;
  created_at: string;
  updated_at: string;
};

type ApiComment = {
  id: number;
  topic_id: number;
  parent_id: number | null;
  body: string;
  author: ApiAuthor;
  created_at: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isApiCategory(value: unknown): value is ApiCategory {
  return isRecord(value)
    && Number.isInteger(value.id)
    && typeof value.code === "string"
    && typeof value.name === "string"
    && typeof value.color_hex === "string"
    && Number.isInteger(value.sort_order);
}

function isApiAuthor(value: unknown): value is ApiAuthor {
  return isRecord(value)
    && Number.isInteger(value.id)
    && typeof value.username === "string"
    && typeof value.display_name === "string";
}

function isApiTopic(value: unknown): value is ApiTopic {
  return isRecord(value)
    && Number.isInteger(value.id)
    && typeof value.title === "string"
    && typeof value.body === "string"
    && isApiCategory(value.category)
    && isApiAuthor(value.author)
    && typeof value.created_at === "string"
    && typeof value.updated_at === "string";
}

function isApiComment(value: unknown): value is ApiComment {
  return isRecord(value)
    && Number.isInteger(value.id)
    && Number.isInteger(value.topic_id)
    && (value.parent_id === null || Number.isInteger(value.parent_id))
    && typeof value.body === "string"
    && isApiAuthor(value.author)
    && typeof value.created_at === "string";
}

function mapCategory(category: ApiCategory): Category {
  return {
    id: String(category.id),
    slug: category.code,
    name: category.name,
    color: category.color_hex,
  };
}

function excerpt(body: string): string {
  const compact = body.trim();
  return compact.length > 180 ? `${compact.slice(0, 177)}…` : compact;
}

function mapTopic(topic: ApiTopic): Topic {
  return {
    id: String(topic.id),
    slug: String(topic.id),
    title: topic.title,
    excerpt: excerpt(topic.body),
    body: topic.body,
    author: { id: String(topic.author.id), displayName: topic.author.display_name },
    category: mapCategory(topic.category),
    publishedAt: topic.created_at,
  };
}

function mapComment(comment: ApiComment): Comment {
  return {
    id: String(comment.id),
    topicId: String(comment.topic_id),
    author: { id: String(comment.author.id), displayName: comment.author.display_name },
    body: comment.body,
    parentId: comment.parent_id === null ? null : String(comment.parent_id),
    publishedAt: comment.created_at,
  };
}

function apiUrl(path: string): string {
  const baseUrl = process.env.ESTM_BLOG_API_URL;
  if (!baseUrl) throw new TopicApiError("unavailable");
  return `${baseUrl.replace(/\/+$/, "")}${path}`;
}

async function request(path: string, init: RequestInit = {}): Promise<Response> {
  try {
    return await fetch(apiUrl(path), { ...init, cache: "no-store" });
  } catch {
    throw new TopicApiError("unavailable");
  }
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json() as unknown;
  } catch {
    throw new TopicApiError("unavailable");
  }
}

async function readTopic(response: Response): Promise<Topic> {
  const body: unknown = await readJson(response);
  if (!isApiTopic(body)) throw new TopicApiError("unavailable");
  return mapTopic(body);
}

export async function listApiTopics(): Promise<Topic[]> {
  const topics: Topic[] = [];
  let offset = 0;
  const limit = 100;

  while (true) {
    const response = await request(`/api/v1/topics?offset=${offset}&limit=${limit}`);
    if (!response.ok) throw new TopicApiError(response.status);
    const body: unknown = await readJson(response);
    if (
      !isRecord(body)
      || !Array.isArray(body.items)
      || body.offset !== offset
      || body.limit !== limit
      || !body.items.every(isApiTopic)
    ) {
      throw new TopicApiError("unavailable");
    }

    topics.push(...body.items.map(mapTopic));
    if (body.items.length < limit) return topics;
    offset += body.items.length;
  }
}

export async function getApiTopic(topicId: number): Promise<Topic | undefined> {
  const response = await request(`/api/v1/topics/${topicId}`);
  if (response.status === 404) return undefined;
  if (!response.ok) throw new TopicApiError(response.status);
  return readTopic(response);
}

export async function getApiComments(topicId: number): Promise<Comment[]> {
  const response = await request(`/api/v1/topics/${topicId}/comments`);
  if (!response.ok) throw new TopicApiError(response.status);
  const body: unknown = await readJson(response);
  if (!Array.isArray(body) || !body.every(isApiComment)) {
    throw new TopicApiError("unavailable");
  }
  return body.map(mapComment);
}

export async function listApiCategories(): Promise<Category[]> {
  const response = await request("/api/v1/categories");
  if (!response.ok) throw new TopicApiError(response.status);
  const body: unknown = await readJson(response);
  if (!Array.isArray(body) || !body.every(isApiCategory)) {
    throw new TopicApiError("unavailable");
  }
  return body
    .slice()
    .sort((left: ApiCategory, right: ApiCategory) => left.sort_order - right.sort_order)
    .map(mapCategory);
}

export async function createApiTopic(
  token: string,
  input: { title: string; body: string; category_id: number },
): Promise<Topic> {
  const response = await request("/api/v1/topics", {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(input),
  });
  if (!response.ok) throw new TopicApiError(response.status);
  if (response.status !== 201) throw new TopicApiError("unavailable");
  return readTopic(response);
}

export async function createApiComment(
  token: string,
  topicId: number,
  body: string,
): Promise<Comment> {
  const response = await request(`/api/v1/topics/${topicId}/comments`, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ body }),
  });
  if (!response.ok) throw new TopicApiError(response.status);
  if (response.status !== 201) throw new TopicApiError("unavailable");
  const payload: unknown = await readJson(response);
  if (!isApiComment(payload)) throw new TopicApiError("unavailable");
  const comment = mapComment(payload);
  if (comment.topicId !== String(topicId)) throw new TopicApiError("unavailable");
  return comment;
}
