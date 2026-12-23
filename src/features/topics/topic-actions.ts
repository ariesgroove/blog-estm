"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { clearSession, readSession } from "@/features/accounts/auth-session";
import type { Comment, Topic } from "@/domain/blog";
import { createApiComment, createApiTopic, TopicApiError } from "./topic-api";

export type TopicActionState =
  | { status: "idle" }
  | { status: "error"; message: string }
  | { status: "success"; commentId: string };

const invalidTopic = "Vérifiez le titre, le texte et la catégorie puis réessayez.";
const unavailable = "Le service est temporairement indisponible. Votre texte est conservé ; réessayez.";

function textValue(data: FormData, key: string): string {
  const value = data.get(key);
  return typeof value === "string" ? value : "";
}

function apiErrorMessage(error: unknown, action: "topic" | "comment"): string {
  if (!(error instanceof TopicApiError)) return unavailable;
  if (error.status === 401) return "Votre session a expiré. Reconnectez-vous avant de publier.";
  if (error.status === 403) return "Le service a refusé cette publication. Votre texte est conservé.";
  if (error.status === 404 && action === "comment") return "Cette discussion n’est plus disponible. Votre texte est conservé.";
  if (error.status === 422) return "Le service a refusé certains champs. Vérifiez-les puis réessayez.";
  if (error.status === "unavailable") return unavailable;
  return "La publication a été refusée. Votre texte est conservé ; vérifiez-le puis réessayez.";
}

export async function createTopicAction(
  _previous: TopicActionState,
  data: FormData,
): Promise<TopicActionState> {
  const title = textValue(data, "title").trim();
  const body = textValue(data, "body").trim();
  const categoryValue = textValue(data, "category_id");
  const categoryId = Number(categoryValue);

  if (
    title.length < 4
    || title.length > 180
    || body.length < 10
    || body.length > 20_000
    || !/^[1-9]\d*$/.test(categoryValue)
    || !Number.isSafeInteger(categoryId)
  ) {
    return { status: "error", message: invalidTopic };
  }

  const token = await readSession();
  if (!token) {
    return { status: "error", message: "Connectez-vous pour créer un sujet. Votre texte est conservé." };
  }

  let topic: Topic;
  try {
    topic = await createApiTopic(token, { title, body, category_id: categoryId });
    if (topic.category.id !== String(categoryId)) throw new TopicApiError("unavailable");
  } catch (error) {
    if (error instanceof TopicApiError && error.status === 401) await clearSession();
    return { status: "error", message: apiErrorMessage(error, "topic") };
  }

  redirect(`/topics/${topic.id}`);
}

export async function createCommentAction(
  _previous: TopicActionState,
  data: FormData,
): Promise<TopicActionState> {
  const topicIdValue = textValue(data, "topic_id");
  const topicId = Number(topicIdValue);
  const body = textValue(data, "body").trim();

  if (
    !/^[1-9]\d*$/.test(topicIdValue)
    || !Number.isSafeInteger(topicId)
    || body.length < 1
    || body.length > 5_000
  ) {
    return { status: "error", message: "Le commentaire doit contenir de 1 à 5 000 caractères." };
  }

  const token = await readSession();
  if (!token) {
    return { status: "error", message: "Connectez-vous pour commenter. Votre texte est conservé." };
  }

  let comment: Comment;
  try {
    comment = await createApiComment(token, topicId, body);
  } catch (error) {
    if (error instanceof TopicApiError && error.status === 401) await clearSession();
    return { status: "error", message: apiErrorMessage(error, "comment") };
  }

  revalidatePath(`/topics/${topicId}`);
  return { status: "success", commentId: comment.id };
}
