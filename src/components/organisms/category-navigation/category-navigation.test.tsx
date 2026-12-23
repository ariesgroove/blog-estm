import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { categories } from "@/data/demo-content";
import { CategoryNavigation } from "./category-navigation";

describe("CategoryNavigation", () => {
  it("provides an all-categories link and links using category IDs", () => {
    render(
      <CategoryNavigation
        categories={[{ ...categories[2], id: "3" }]}
      />,
    );

    expect(screen.getByRole("link", { name: "Toutes les catégories" })).toHaveAttribute("href", "/");
    expect(screen.getByRole("link", { name: "Technologie" }))
      .toHaveAttribute("href", "/?categorie=3");
    expect(screen.getByRole("link", { name: "Toutes les catégories" }))
      .toHaveAttribute("aria-current", "page");
  });

  it("marks the selected category as the current page", () => {
    render(
      <CategoryNavigation
        categories={[{ ...categories[2], id: "3" }]}
        selectedCategoryId="3"
      />,
    );

    expect(screen.getByRole("link", { name: "Technologie" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "Toutes les catégories" })).not.toHaveAttribute("aria-current");
  });
});
