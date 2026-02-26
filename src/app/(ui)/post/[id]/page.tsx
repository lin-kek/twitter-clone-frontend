import CreatePost from "@/components/post/create-post";
import PostItem from "@/components/post/post-item";
import GeneralHeader from "@/components/ui/general-header";
import { answerPost, post } from "@/data/post";

export default function Page() {
  return (
    <div>
      <GeneralHeader backHref="/">
        <div className="font-bold text-lg">Back</div>
      </GeneralHeader>
      <div className="border-t-2 border-gray-900">
        <PostItem post={post} />

        <div>
          <CreatePost />
        </div>

        <PostItem post={answerPost} hideComments />
      </div>
    </div>
  );
}
