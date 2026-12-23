import type { Comment } from "./comment";

export type User = {
  username: string;
  password: string;
  email: string;
  comments: Comment[];
  requests: { book_name: string }[];
};
