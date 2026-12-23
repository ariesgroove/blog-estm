import { categories as demoCategories, demoComments, demoTopics } from "@/data/demo-content";
import type { Category, Comment, Topic } from "@/domain/blog";
import {
  getApiComments,
  getApiTopic,
  listApiCategories,
  listApiTopics,
  TopicApiError,
} from "./topic-api";

export interface TopicRepository {
  list(): Promise<Topic[]>;
  findBySlug(slug: string): Promise<Topic | undefined>;
}

export const demoTopicRepository: TopicRepository = {
  async list() { return demoTopics; },
  async findBySlug(slug) { return demoTopics.find((topic) => topic.slug === slug); },
};

export type TopicListResult = {
  topics: Topic[];
  remoteUnavailable: boolean;
};

export type CategoryListResult = {
  categories: Category[];
  remoteUnavailable: boolean;
};

export type TopicDetailResult =
  | {
      status: "found";
      topic: Topic;
      comments: Comment[];
      commentsUnavailable: boolean;
      source: "api" | "demo";
    }
  | { status: "not-found" }
  | { status: "unavailable" };

export async function listTopicsWithDemo(): Promise<TopicListResult> {
  try {
    const remoteTopics = await listApiTopics();
    return { topics: [...demoTopics, ...remoteTopics], remoteUnavailable: false };
  } catch (error) {
    if (!(error instanceof TopicApiError)) throw error;
    return { topics: demoTopics, remoteUnavailable: true };
  }
}

export async function listCategoriesWithDemo(topics: Topic[]): Promise<CategoryListResult> {
  try {
    const categories = await listApiCategories();
    if (categories.length === 0) throw new TopicApiError("unavailable");
    return { categories, remoteUnavailable: false };
  } catch (error) {
    if (!(error instanceof TopicApiError)) throw error;

    const categoriesBySlug = new Map(demoCategories.map((category) => [category.slug, category]));
    for (const topic of topics) categoriesBySlug.set(topic.category.slug, topic.category);
    return { categories: [...categoriesBySlug.values()], remoteUnavailable: true };
  }
}

export function filterTopicsByCategory(topics: Topic[], category?: Category): Topic[] {
  if (!category) return topics;
  return topics.filter((topic) =>
    topic.category.id === category.id || topic.category.slug === category.slug
  );
}

export async function findTopicWithComments(slug: string): Promise<TopicDetailResult> {
  const demoTopic = demoTopics.find((topic) => topic.slug === slug);
  if (demoTopic) {
    return {
      status: "found",
      topic: demoTopic,
      comments: demoComments.filter((comment) => comment.topicId === demoTopic.id),
      commentsUnavailable: false,
      source: "demo",
    };
  }

  if (!/^[1-9]\d*$/.test(slug)) return { status: "not-found" };
  const topicId = Number(slug);
  if (!Number.isSafeInteger(topicId)) return { status: "not-found" };

  let topic: Topic | undefined;
  try {
    topic = await getApiTopic(topicId);
  } catch (error) {
    if (error instanceof TopicApiError && error.status === 404) return { status: "not-found" };
    if (error instanceof TopicApiError) return { status: "unavailable" };
    throw error;
  }
  if (!topic) return { status: "not-found" };

  try {
    const comments = await getApiComments(topicId);
    return { status: "found", topic, comments, commentsUnavailable: false, source: "api" };
  } catch (error) {
    if (!(error instanceof TopicApiError)) throw error;
    return {
      status: "found",
      topic,
      comments: demoComments.filter((comment) => comment.topicId === topic.id),
      commentsUnavailable: true,
      source: "api",
    };
  }
}

export async function listWritableCategories(): Promise<Category[]> {
  return listApiCategories();
}
