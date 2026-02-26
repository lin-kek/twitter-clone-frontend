import { post, postTest2 } from "@/data/post";
import PostItem from "../post/post-item";

export default function ProfileFeed() {
  return (
    <div>
      <PostItem post={post} />
      <PostItem post={postTest2} />
    </div>
  );
}
