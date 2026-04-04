"use client";

import { Post } from "@/types/post";
import { formatRelativeTime } from "@/utils/format-relative";
import { Heart, MessageCircle, Repeat2 } from "lucide-react";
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
    <article className="flex gap-3 border-b border-[var(--border)] px-5 py-5 transition-colors hover:bg-[rgba(255,255,255,0.015)] md:px-6">
      <div>
        <Link href={`/${post.user.username}`}>
          <img
            src={post.user.avatar}
            alt={post.user.name}
            className="size-11 rounded-full ring-2 ring-[rgba(255,255,255,0.05)]"
          />
        </Link>
      </div>

      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-x-3">
          <div className="text-[17px] font-semibold">
            <Link href={`/${post.user.username}`}>{post.user.name}</Link>
          </div>
          <div className="text-sm text-[var(--muted)]">
            @{post.user.username} · {formatRelativeTime(post.datePosted)}
          </div>
        </div>

        <div className="py-3 text-[16px] leading-7 text-[var(--text)] md:text-[17px]">
          {post.body}
        </div>
        {post.image && (
          <div className="w-full overflow-hidden rounded-[24px] border border-[var(--border)] bg-[var(--panel-strong)]">
            <img
              src={post.image}
              alt=""
              className="h-auto max-h-[420px] w-full object-cover"
            />
          </div>
        )}

        <div className="mt-4 flex text-[var(--muted)]">
          {!hideComments && (
            <div className="flex-1">
              <Link href={`/post/${post.id}`}>
                <div className="inline-flex items-center gap-2 rounded-full px-3 py-2 transition-colors hover:bg-[rgba(88,166,255,0.08)] hover:text-[var(--accent)]">
                  <MessageCircle className="size-5" />
                  <div className="text-sm">{post.commentCount}</div>
                </div>
              </Link>
            </div>
          )}
          <div className="flex-1">
            <div className="inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 transition-colors hover:bg-[rgba(120,255,190,0.08)] hover:text-[#68d391]">
              <Repeat2 className="size-5" />
              <div className="text-sm">{post.repostCount}</div>
            </div>
          </div>
          <div className="flex-1">
            <div
              onClick={handleLikeButton}
              className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 transition-colors hover:bg-[rgba(255,107,129,0.08)] hover:text-[var(--danger)] ${liked ? "text-[var(--danger)]" : ""}`}
            >
              <Heart
                className="size-5 select-none transition-colors"
                fill={liked ? "currentColor" : "none"}
                strokeWidth={liked ? 0 : 2}
              />
              <div className="text-sm">{post.likeCount}</div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
