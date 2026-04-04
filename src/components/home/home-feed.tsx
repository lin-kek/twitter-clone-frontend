import { homeFeedPosts } from "@/data/post";
import PostItem from "../post/post-item";

export default function HomeFeed() {
  return (
    <div>
      {homeFeedPosts.map((timelinePost) => (
        <PostItem key={timelinePost.id} post={timelinePost} />
      ))}
    </div>
  );
}
