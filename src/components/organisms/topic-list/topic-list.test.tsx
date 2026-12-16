import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { demoTopics } from "@/data/demo-content";
import { TopicList } from "./topic-list";

describe("TopicList", () => {
  it("rend un lien accessible pour chaque sujet", () => {
    render(<TopicList topics={demoTopics} />);

    expect(screen.getAllByRole("article")).toHaveLength(4);
    expect(screen.getByRole("link", { name: /forum estm/i })).toBeInTheDocument();
  });

  it("rend un état vide explicite", () => {
    render(<TopicList topics={[]} />);

    expect(screen.getByText(/aucun sujet/i)).toBeInTheDocument();
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });
});
