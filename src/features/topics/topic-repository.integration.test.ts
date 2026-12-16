import { describe, expect, it } from "vitest";
import { demoTopicRepository } from "./topic-repository";

describe("demoTopicRepository", () => {
  it("relie la liste et le detail a la meme source", async () => {
    const topics = await demoTopicRepository.list();
    await expect(demoTopicRepository.findBySlug(topics[0].slug)).resolves.toEqual(topics[0]);
  });

  it("ne fabrique pas de sujet pour un slug inconnu", async () => {
    await expect(demoTopicRepository.findBySlug("sujet-inconnu")).resolves.toBeUndefined();
  });
});
