import {
  filterTopicsByCategory,
  listCategoriesWithDemo,
  listTopicsWithDemo,
} from "@/features/topics/topic-repository";
import { BlogIndexTemplate } from "@/components/templates/blog-index-template/blog-index-template";

type HomeProps = {
  searchParams: Promise<{ categorie?: string | string[] }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const [params, topicResult] = await Promise.all([searchParams, listTopicsWithDemo()]);
  const categoryResult = await listCategoriesWithDemo(topicResult.topics);
  const requestedCategoryId = typeof params.categorie === "string" ? params.categorie : undefined;
  const selectedCategory = categoryResult.categories.find(({ id }) => id === requestedCategoryId);

  return (
    <BlogIndexTemplate
      categories={categoryResult.categories}
      selectedCategory={selectedCategory}
      topics={filterTopicsByCategory(topicResult.topics, selectedCategory)}
      remoteUnavailable={topicResult.remoteUnavailable}
      categoriesUnavailable={categoryResult.remoteUnavailable}
    />
  );
}
