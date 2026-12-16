import { categories } from "@/data/demo-content";
import { demoTopicRepository } from "@/features/topics/topic-repository";
import { BlogIndexTemplate } from "@/components/templates/blog-index-template/blog-index-template";

export default async function Home() {
  const topics = await demoTopicRepository.list();
  return <BlogIndexTemplate categories={categories} topics={topics} />;
}
