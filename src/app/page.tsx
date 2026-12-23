import { categories } from "@/data/demo-content";
import { listTopicsWithDemo } from "@/features/topics/topic-repository";
import { BlogIndexTemplate } from "@/components/templates/blog-index-template/blog-index-template";

export default async function Home() {
  const { topics, remoteUnavailable } = await listTopicsWithDemo();
  return (
    <BlogIndexTemplate
      categories={categories}
      topics={topics}
      remoteUnavailable={remoteUnavailable}
    />
  );
}
