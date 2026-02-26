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
      className={`has-focus:border-white flex items-center h-14 rounded-3xl border-2 border-gray-700 ${filled && "bg-gray-700"}`}
    >
      {Icon && <Icon className="ml-4 size-6 text-gray-500" />}
      <input
        type={password && !showPassword ? "password" : "text"}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        onKeyUp={handleKeyUp}
        className="flex-1 outline-none bg-transparent h-full px-4"
      />
      {password &&
        (showPassword ? (
          <EyeClosed
            onClick={() => setShowPassword(false)}
            className="cursor-pointer mr-4 size-6 text-gray-500 select-none"
          />
        ) : (
          <Eye
            onClick={() => setShowPassword(true)}
            className="cursor-pointer mr-4 size-6 text-gray-500 select-none"
          />
        ))}
    </div>
  );
}
