import CreatePost from "@/components/post/create-post";
import PostItem from "@/components/post/post-item";
import GeneralHeader from "@/components/ui/general-header";
import { post, postReplies } from "@/data/post";

export default function Page() {
  return (
    <div>
      <GeneralHeader backHref="/">
        <div className="text-lg font-semibold">Post</div>
      </GeneralHeader>
      <div>
        <PostItem post={post} />

        <CreatePost />

        {postReplies.map((reply) => (
          <PostItem key={reply.id} post={reply} hideComments />
        ))}
      </div>
    </div>
  );
}
