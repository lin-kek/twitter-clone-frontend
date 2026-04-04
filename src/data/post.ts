import { Post } from "@/types/post";
import { anotherUser, recommendedUsers, user, users } from "./user";
export const post: Post = {
  id: 1,
  user: user,
  body: "Spent the afternoon tightening this frontend study and I forgot how much better a timeline feels when spacing, contrast and typography all pull in the same direction.",
  image:
    "https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=900&q=80",
  likeCount: 339,
  commentCount: 45,
  repostCount: 12,
  liked: false,
  reposted: false,
  datePosted: new Date(2026, 3, 3, 10, 0, 0),
};

export const answerPost: Post = {
  id: 2,
  user: anotherUser,
  body: "This already feels cleaner. The new spacing around the composer and cards makes the whole feed breathe a lot more.",
  likeCount: 28,
  commentCount: 3,
  repostCount: 1,
  liked: false,
  reposted: false,
  datePosted: new Date(2026, 3, 3, 10, 22, 0),
};

export const postTest2: Post = {
  id: 3,
  user: users[2],
  body: "Quick reminder for anyone polishing a product UI: make the default state beautiful first. Fancy interactions matter less if the resting screen already looks heavy.",
  likeCount: 424,
  commentCount: 33,
  repostCount: 28,
  liked: true,
  reposted: false,
  datePosted: new Date(2026, 3, 3, 8, 45, 0),
};

export const testUserPost: Post = {
  id: 4,
  user: users[3],
  body: "Mocking better data is underrated. Realistic names, counts and bios instantly make a frontend study feel more intentional.",
  image:
    "https://images.unsplash.com/photo-1522542550221-31fd19575a2d?auto=format&fit=crop&w=900&q=80",
  likeCount: 117,
  commentCount: 12,
  repostCount: 9,
  liked: false,
  reposted: false,
  datePosted: new Date(2026, 3, 2, 21, 10, 0),
};

export const postTest3: Post = {
  id: 5,
  user: users[4],
  body: "Three things that improve perceived quality fast: calmer borders, fewer competing grays, and one accent color used with discipline.",
  likeCount: 83,
  commentCount: 5,
  repostCount: 6,
  liked: false,
  reposted: false,
  datePosted: new Date(2026, 3, 2, 18, 30, 0),
};

export const homeFeedPosts: Post[] = [post, testUserPost, postTest2, postTest3];
export const profilePosts: Post[] = [post, postTest2];
export const searchPosts: Post[] = [postTest3, postTest2, testUserPost];
export const postReplies: Post[] = [answerPost];

export const trendingTopics = [
  { category: "Design", label: "Timeline polish", postCount: 12400 },
  { category: "Frontend", label: "Next.js", postCount: 8400 },
  { category: "Product", label: "Design systems", postCount: 3100 },
];

export const highlightedUsers = recommendedUsers.slice(0, 3);
