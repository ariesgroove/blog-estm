"use client";

import { useActionState, useState } from "react";
import { createCommentAction, type TopicActionState } from "@/features/topics/topic-actions";
import styles from "./topic-forms.module.css";

const initialState: TopicActionState = { status: "idle" };

type CommentFormProps = {
  topicId: string;
};

function CommentComposer() {
  const [body, setBody] = useState("");

  return (
    <>
      <label htmlFor="comment-body">Votre commentaire</label>
      <textarea
        id="comment-body"
        name="body"
        required
        minLength={1}
        maxLength={5_000}
        rows={5}
        value={body}
        onChange={(event) => setBody(event.currentTarget.value)}
      />
    </>
  );
}

export function CommentForm({ topicId }: CommentFormProps) {
  const [state, action, pending] = useActionState(createCommentAction, initialState);
  const composerKey = state.status === "success" ? `sent-${state.commentId}` : "composer";

  return (
    <div className={styles.commentForm}>
      <h3>Ajouter un commentaire</h3>
      {state.status === "error" && <p role="alert" className={styles.error}>{state.message}</p>}
      {state.status === "success" && <p role="status">Commentaire publié.</p>}
      <form action={action} className={styles.form}>
        <input type="hidden" name="topic_id" value={topicId} />
        <CommentComposer key={composerKey} />
        <button type="submit" disabled={pending}>
          {pending ? "Envoi…" : "Ajouter le commentaire"}
        </button>
      </form>
    </div>
  );
}
