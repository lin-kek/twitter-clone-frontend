"use client";

import { user } from "@/data/user";
import { Image } from "lucide-react";
import Button from "../ui/button";
import { useRef, useState } from "react";

export default function CreatePost() {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  function autoResize(el: HTMLTextAreaElement) {
    el.style.height = "0px";
    el.style.height = el.scrollHeight + "px";
  }

  function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
    setText(e.target.value);
    autoResize(e.target);
  }

  function handleImageUplod() {}

  function handleCreatePost() {
    if (!text) return;

    setText("");
    requestAnimationFrame(() => {
      if (textareaRef.current) {
        textareaRef.current.style.height = "0px";
        textareaRef.current.style.height =
          textareaRef.current.scrollHeight + "px";
      }
    });
  }

  return (
    <div className="flex gap-4 border-b border-[var(--border)] px-5 py-5 md:px-6">
      <div>
        <img
          src={user.avatar}
          alt={user.name}
          className="size-12 rounded-full"
        />
      </div>

      <div className="flex-1">
        <textarea
          ref={textareaRef}
          value={text}
          onChange={handleChange}
          placeholder="What is happening today?"
          rows={1}
          className="min-h-14 w-full resize-none overflow-hidden bg-transparent text-[17px] leading-7 text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
        />

        <div className="mt-4 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <div
            onClick={handleImageUplod}
            className="flex cursor-pointer items-center gap-2 rounded-full px-3 py-2 text-sm text-[var(--accent)] transition-colors hover:bg-[var(--accent-soft)]"
          >
            <Image className="size-5" />
            <span>Photo</span>
          </div>
          <div className="w-28">
            <Button onClick={handleCreatePost} label="Post" size="md" />
          </div>
        </div>
      </div>
    </div>
  );
}
