import HomeFeed from "@/components/home/home-feed";
import HomeHeader from "@/components/home/home-header";
import CreatePost from "@/components/post/create-post";

export default function Home() {
  return (
    <div className="">
      <HomeHeader />
      <CreatePost />
      <HomeFeed />
    </div>
  );
}
