"use client";

import { Search } from "lucide-react";
import Input from "./input";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

type Props = {
  defaultValue?: string;
  hideOnSearch?: boolean;
};

export default function SearchInput({ defaultValue, hideOnSearch }: Props) {
  const router = useRouter();
  const pathName = usePathname();

  const [searchInput, setSearchInput] = useState(defaultValue ?? "");

  function handleSearchEnter() {
    if (searchInput) {
      router.push("/search?q=" + encodeURIComponent(searchInput));
    }
  }

  if (hideOnSearch && pathName === "/search") return null;

  return (
    <Input
      placeholder="Search people and posts"
      icon={Search}
      value={searchInput}
      onChange={(t) => setSearchInput(t)}
      onEnter={handleSearchEnter}
      filled
    />
  );
}
