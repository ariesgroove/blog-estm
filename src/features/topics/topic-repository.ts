import { demoTopics } from "@/data/demo-content";
import type { Topic } from "@/domain/blog";

export interface TopicRepository {
  list(): Promise<Topic[]>;
  findBySlug(slug: string): Promise<Topic | undefined>;
}

export const demoTopicRepository: TopicRepository = {
  async list() { return demoTopics; },
  async findBySlug(slug) { return demoTopics.find((topic) => topic.slug === slug); },
};
