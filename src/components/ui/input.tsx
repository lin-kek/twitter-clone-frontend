"use client";

import { Eye, EyeClosed, LucideIcon } from "lucide-react";
import { KeyboardEvent, useState } from "react";

type Props = {
  placeholder: string;
  password?: boolean;
  filled?: boolean;
  icon?: LucideIcon;
  value?: string;
  onChange?: (newValue: string) => void;
  onEnter?: () => void;
};

export default function Input({
  placeholder,
  password,
  filled,
  icon: Icon,
  value,
  onChange,
  onEnter,
}: Props) {
  const [showPassword, setShowPassword] = useState(false);

  function handleKeyUp(event: KeyboardEvent<HTMLInputElement>) {
    if (event.code.toLowerCase() === "enter" && onEnter) {
      onEnter();
    }
  }

  return (
    <div
      className={`flex min-h-14 w-full items-center rounded-full border border-(--border) bg-(--panel) transition-colors as-focus:border-(--accent) has-focus:bg-(--panel-soft) ${filled && "bg-(--panel-soft)"}`}
    >
      {Icon && <Icon className="ml-4 size-5 text-(--muted)" />}
      <input
        type={password && !showPassword ? "password" : "text"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        onKeyUp={handleKeyUp}
        className="h-full flex-1 bg-transparent px-4 py-4 text-base text-(--text) outline-none placeholder:text-(--muted)"
      />
      {password &&
        (showPassword ? (
          <EyeClosed
            onClick={() => setShowPassword(false)}
            className="mr-4 size-5 cursor-pointer select-none text-(--muted)"
          />
        ) : (
          <Eye
            onClick={() => setShowPassword(true)}
            className="mr-4 size-5 cursor-pointer select-none text-(--muted)"
          />
        ))}
    </div>
  );
}
