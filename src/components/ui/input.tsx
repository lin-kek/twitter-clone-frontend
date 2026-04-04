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
      className={`flex min-h-14 w-full items-center rounded-full border border-[var(--border)] bg-[var(--panel)] transition-colors has-focus:border-[var(--accent)] has-focus:bg-[var(--panel-soft)] ${filled && "bg-[var(--panel-soft)]"}`}
    >
      {Icon && <Icon className="ml-4 size-5 text-[var(--muted)]" />}
      <input
        type={password && !showPassword ? "password" : "text"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        onKeyUp={handleKeyUp}
        className="h-full flex-1 bg-transparent px-4 py-4 text-base text-[var(--text)] outline-none placeholder:text-[var(--muted)]"
      />
      {password &&
        (showPassword ? (
          <EyeClosed
            onClick={() => setShowPassword(false)}
            className="mr-4 size-5 cursor-pointer select-none text-[var(--muted)]"
          />
        ) : (
          <Eye
            onClick={() => setShowPassword(true)}
            className="mr-4 size-5 cursor-pointer select-none text-[var(--muted)]"
          />
        ))}
    </div>
  );
}
