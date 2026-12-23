import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

const mockedActions = vi.hoisted(() => ({
  createTopicAction: vi.fn(),
  createCommentAction: vi.fn(),
}));

vi.mock("@/features/topics/topic-actions", () => mockedActions);

import type { Category } from "@/domain/blog";
import { CommentForm } from "./comment-form";
import { TopicForm } from "./topic-form";

const categories: Category[] = [{
  id: "3",
  slug: "technologie",
  name: "Technologie",
  color: "#0F766E",
}];

describe("participation forms", () => {
  beforeEach(() => {
    mockedActions.createTopicAction.mockReset();
    mockedActions.createCommentAction.mockReset();
  });

  it("retains a rejected topic draft", async () => {
    mockedActions.createTopicAction.mockResolvedValue({
      status: "error",
      message: "Le service a refusé certains champs.",
    });
    render(<TopicForm categories={categories} />);

    fireEvent.change(screen.getByLabelText("Titre"), { target: { value: "Sujet valide" } });
    fireEvent.change(screen.getByLabelText("Catégorie"), { target: { value: "3" } });
    fireEvent.change(screen.getByLabelText("Texte du sujet"), {
      target: { value: "Texte synthétique assez long." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Publier le sujet" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(/refusé/i);
    expect(screen.getByLabelText("Titre")).toHaveValue("Sujet valide");
    expect(screen.getByLabelText("Texte du sujet")).toHaveValue("Texte synthétique assez long.");
  });

  it("disables topic submission while the server action is pending", async () => {
    let resolveAction: ((result: { status: "error"; message: string }) => void) | undefined;
    mockedActions.createTopicAction.mockImplementation(() => new Promise((resolve) => {
      resolveAction = resolve;
    }));
    render(<TopicForm categories={categories} />);

    fireEvent.change(screen.getByLabelText("Titre"), { target: { value: "Sujet valide" } });
    fireEvent.change(screen.getByLabelText("Catégorie"), { target: { value: "3" } });
    fireEvent.change(screen.getByLabelText("Texte du sujet"), {
      target: { value: "Texte synthétique assez long." },
    });

    const submit = screen.getByRole("button", { name: "Publier le sujet" });
    fireEvent.click(submit);
    await waitFor(() => expect(submit).toBeDisabled());
    fireEvent.click(submit);
    expect(mockedActions.createTopicAction).toHaveBeenCalledTimes(1);
    resolveAction?.({ status: "error", message: "Refus synthétique." });
    expect(await screen.findByRole("alert")).toHaveTextContent(/refus synthétique/i);
  });

  it("retains rejected comment text and clears it only after success", async () => {
    mockedActions.createCommentAction
      .mockResolvedValueOnce({ status: "error", message: "Publication refusée." })
      .mockResolvedValueOnce({ status: "success", commentId: "11" });
    render(<CommentForm topicId="42" />);

    fireEvent.change(screen.getByLabelText("Votre commentaire"), {
      target: { value: "Commentaire synthétique." },
    });
    fireEvent.click(screen.getByRole("button", { name: "Ajouter le commentaire" }));
    expect(await screen.findByRole("alert", {}, { timeout: 5000 })).toHaveTextContent(/refusée/i);
    expect(screen.getByLabelText("Votre commentaire")).toHaveValue("Commentaire synthétique.");

    fireEvent.click(screen.getByRole("button", { name: "Ajouter le commentaire" }));
    expect(await screen.findByRole("status", {}, { timeout: 5000 })).toHaveTextContent(/publié/i);
    await waitFor(() => {
      expect(screen.getByLabelText("Votre commentaire")).toHaveValue("");
    });
  });

  it("disables comment submission while the server action is pending", async () => {
    let resolveAction: ((result: { status: "error"; message: string }) => void) | undefined;
    mockedActions.createCommentAction.mockImplementation(() => new Promise((resolve) => {
      resolveAction = resolve;
    }));
    render(<CommentForm topicId="42" />);

    fireEvent.change(screen.getByLabelText("Votre commentaire"), {
      target: { value: "Commentaire synthétique." },
    });

    const submit = screen.getByRole("button", { name: "Ajouter le commentaire" });
    fireEvent.click(submit);
    await waitFor(() => expect(submit).toBeDisabled());
    fireEvent.click(submit);
    expect(mockedActions.createCommentAction).toHaveBeenCalledTimes(1);
    resolveAction?.({ status: "error", message: "Refus synthétique." });
    expect(await screen.findByRole("alert")).toHaveTextContent(/refus synthétique/i);
  });
});
