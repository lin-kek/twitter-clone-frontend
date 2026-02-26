import { Post } from "@/types/post";
import { anotherUser, user } from "./user";
export const post: Post = {
  id: 1,
  user: user,
  body: "Today is the day!",
  image: "https://picsum.photos/seed/picsum/600/400",
  likeCount: 339,
  commentCount: 45,
  repostCount: 0,
  liked: false,
  reposted: false,
  datePosted: new Date(2025, 8, 1, 10, 0, 0),
};

export const answerPost: Post = {
  id: 2,
  user: anotherUser,
  body: "Cool photo",
  likeCount: 8,
  commentCount: 0,
  repostCount: 0,
  liked: false,
  reposted: false,
  datePosted: new Date(2025, 9, 1, 10, 0, 0),
};

export const postTest2: Post = {
  id: 3,
  user: user,
  body: "Doggo",
  image: "https://picsum.photos/seed/sumpic/600/400",
  likeCount: 424,
  commentCount: 33,
  repostCount: 2,
  liked: true,
  reposted: false,
  datePosted: new Date(2024, 8, 1, 10, 0, 0),
};

export const testUserPost: Post = {
  id: 4,
  user: anotherUser,
  body: "Testing is necessary",
  likeCount: 11,
  commentCount: 0,
  repostCount: 3,
  liked: false,
  reposted: false,
  datePosted: new Date(2024, 8, 1, 10, 0, 0),
};
