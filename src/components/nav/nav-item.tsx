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
      className={`mb-2 flex items-center gap-4 rounded-2xl px-4 py-3 transition-all ${active || samePage ? "bg-[var(--accent-soft)] text-[var(--text)]" : "text-[var(--muted-soft)] hover:bg-[rgba(255,255,255,0.03)] hover:text-[var(--text)]"}`}
    >
      <Icon className="size-6" />
      <div className="text-[17px] font-medium">{label}</div>
    </Link>
  );
}
