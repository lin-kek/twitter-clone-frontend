import { post, postTest2, testUserPost } from "@/data/post";
import PostItem from "../post/post-item";

export default function HomeFeed() {
  return (
    <div className="">
      <PostItem post={post} />
      <PostItem post={testUserPost} />
      <PostItem post={postTest2} />
    </div>
  );
}
