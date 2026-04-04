import PostItem from "@/components/post/post-item";
import GeneralHeader from "@/components/ui/general-header";
import SearchInput from "@/components/ui/search-input";
import { searchPosts } from "@/data/post";
import { redirect } from "next/navigation";

type SearchParams = { q?: string };

type Props = {
  searchParams: Promise<SearchParams>;
};

export default async function Page({ searchParams }: Props) {
  const { q } = await searchParams;

  if (!q) redirect("/");

  return (
    <div>
      <GeneralHeader backHref="/">
        <SearchInput defaultValue={q} />
      </GeneralHeader>
      <div>
        {searchPosts.map((searchPost) => (
          <PostItem key={searchPost.id} post={searchPost} />
        ))}
      </div>
    </div>
  );
}
