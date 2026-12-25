import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { demoTopics } from "@/data/demo-content";
import { TopicList } from "./topic-list";

describe("TopicList", () => {
  it("rend un lien accessible pour chaque sujet", () => {
    render(<TopicList topics={demoTopics} />);

    expect(screen.getAllByRole("article")).toHaveLength(4);
    expect(screen.getByRole("link", { name: /forum estm/i })).toBeInTheDocument();
  });

  it("met en avant le premier sujet sans changer l'ordre de la liste", () => {
    render(<TopicList topics={demoTopics} />);

    const articles = screen.getAllByRole("article");
    expect(within(articles[0]).getByText("À la une")).toBeInTheDocument();
    expect(within(articles[0]).getByRole("link")).toHaveTextContent(demoTopics[0].title);
    expect(within(articles[1]).queryByText("À la une")).not.toBeInTheDocument();
  });

  it("rend un état vide explicite", () => {
    render(<TopicList topics={[]} />);

    expect(screen.getByText(/aucun sujet/i)).toBeInTheDocument();
    expect(screen.queryByRole("article")).not.toBeInTheDocument();
  });

  it("affiche un état vide contextualisé pour la catégorie filtrée", () => {
    render(<TopicList topics={[]} emptyMessage="Aucun sujet dans cette catégorie." />);

    expect(screen.getByText("Aucun sujet dans cette catégorie.")).toBeInTheDocument();
  });
});
