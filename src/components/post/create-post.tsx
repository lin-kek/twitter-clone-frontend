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
    <div className="flex gap-6 px-8 py-6 border-b-2 border-gray-900">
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
          placeholder="What is happening?"
          rows={1}
          className="w-full min-h-14 resize-none outline-none text-lg text-white placeholder:text-gray-500 overflow-hidden"
        />

        <div className="flex justify-between items-center mt-2">
          <div onClick={handleImageUplod} className="cursor-pointer">
            <Image className="size-6" />
          </div>
          <div className="w-28">
            <Button onClick={handleCreatePost} label="Post" size="md" />
          </div>
        </div>
      </div>
    </div>
  );
}
