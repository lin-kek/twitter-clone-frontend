"use client";

import { Post } from "@/types/post";
import { formatRelativeTime } from "@/utils/format-relative";
import { Heart, MessageCircle, Share2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

type Props = {
  post: Post;
  hideComments?: boolean;
};

export default function PostItem({ post, hideComments }: Props) {
  const [liked, setLiked] = useState(post.liked);

  function handleLikeButton() {
    setLiked(!liked);
  }

  return (
    <div className="flex gap-2 p-6 border-b-2 border-gray-900">
      <div>
        <Link href={`/${post.user.username}`}>
          <img
            src={post.user.avatar}
            alt={post.user.name}
            className="rounded-full size-10"
          />
        </Link>
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-x-3">
          <div className="font-bold text-lg">
            <Link href={`/${post.user.username}`}>{post.user.name}</Link>
          </div>
          <div className="text-xs text-gray-500">
            @{post.user.username} - {formatRelativeTime(post.datePosted)}
          </div>
        </div>

        <div className="py-4 text-lg">{post.body}</div>
        {post.image && (
          <div className="w-full">
            <img src={post.image} alt="" className="w-full rounded-2xl" />
          </div>
        )}

        <div className="flex mt-6 text-gray-500">
          {!hideComments && (
            <div className="flex-1">
              <Link href={`/post/${post.id}`}>
                <div className="inline-flex items-center gap-2 cursor-pointer">
                  <MessageCircle className="size-6" />
                  <div className="text-lg">{post.commentCount}</div>
                </div>
              </Link>
            </div>
          )}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 cursor-pointer">
              <Share2 className="size-6" />
              <div className="text-lg">{post.repostCount}</div>
            </div>
          </div>
          <div className="flex-1">
            <div
              onClick={handleLikeButton}
              className={`inline-flex items-center gap-2 cursor-pointer ${liked && "text-red-400"}`}
            >
              <Heart
                className="size-6 transition-colors select-none"
                fill={liked ? "currentColor" : "none"}
                strokeWidth={liked ? 0 : 2}
              />
              <div className="text-lg">{post.likeCount}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
