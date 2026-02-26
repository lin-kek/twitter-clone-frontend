"use client";

import { LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

type Props = {
  label: string;
  icon: LucideIcon;
  href: string;
  active?: boolean;
};

export default function NavItem({ label, icon: Icon, href, active }: Props) {
  const pathName = usePathname();
  const samePage = pathName === href;

  return (
    <Link
      href={href}
      className={`flex items-center gap-6 py-3 ${active || samePage ? "opacity-100" : "opacity-70"} hover:opacity-100`}
    >
      <Icon className="size-6" />
      <div className="text-lg">{label}</div>
    </Link>
  );
}
