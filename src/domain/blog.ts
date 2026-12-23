export type Category = {
  id: string;
  slug: string;
  name: string;
  color: string;
};

export type PublicUser = {
  id: string;
  displayName: string;
};

export type Topic = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  author: PublicUser;
  category: Category;
  publishedAt: string;
  commentCount?: number;
};

export type Comment = {
  id: string;
  topicId: string;
  author: PublicUser;
  body: string;
  parentId: string | null;
  publishedAt: string;
};

export type ApiError = {
  code: string;
  message: string;
  fieldErrors?: Record<string, string[]>;
  requestId?: string;
};

export const MEDIA_CONSTRAINTS = {
  maximumSourceVideoDurationSeconds: 60,
  maximumPublishedClipDurationSeconds: 30,
  imageOutputFormat: "image/webp",
  videoOutputFormat: "video/webm",
} as const;
