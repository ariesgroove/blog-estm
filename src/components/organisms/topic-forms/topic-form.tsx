"use client";

import { useActionState, useState } from "react";
import type { Category } from "@/domain/blog";
import { createTopicAction, type TopicActionState } from "@/features/topics/topic-actions";
import styles from "./topic-forms.module.css";

const initialState: TopicActionState = { status: "idle" };

type TopicFormProps = {
  categories: Category[];
};

export function TopicForm({ categories }: TopicFormProps) {
  const [state, action, pending] = useActionState(createTopicAction, initialState);
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [categoryId, setCategoryId] = useState("");

  return (
    <form action={action} className={styles.form}>
      {state.status === "error" && <p role="alert" className={styles.error}>{state.message}</p>}
      <label htmlFor="topic-title">Titre</label>
      <input
        id="topic-title"
        name="title"
        required
        minLength={4}
        maxLength={180}
        value={title}
        onChange={(event) => setTitle(event.currentTarget.value)}
      />
      <label htmlFor="topic-category">Catégorie</label>
      <select
        id="topic-category"
        name="category_id"
        required
        value={categoryId}
        onChange={(event) => setCategoryId(event.currentTarget.value)}
      >
        <option value="">Choisir une catégorie</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>{category.name}</option>
        ))}
      </select>
      <label htmlFor="topic-body">Texte du sujet</label>
      <textarea
        id="topic-body"
        name="body"
        required
        minLength={10}
        maxLength={20_000}
        rows={8}
        value={body}
        onChange={(event) => setBody(event.currentTarget.value)}
      />
      <button type="submit" disabled={pending}>
        {pending ? "Publication…" : "Publier le sujet"}
      </button>
    </form>
  );
}
