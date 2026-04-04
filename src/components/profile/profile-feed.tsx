import { profilePosts } from "@/data/post";
import PostItem from "../post/post-item";

export default function ProfileFeed() {
  return (
    <div>
      {profilePosts.map((profilePost) => (
        <PostItem key={profilePost.id} post={profilePost} />
      ))}
    </div>
  );
}
