import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
  backHref: string;
};

export default function GeneralHeader({ children, backHref }: Props) {
  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-[var(--border)] bg-[rgba(10,15,23,0.82)] px-5 py-4 backdrop-blur-md md:px-6">
      <Link
        href={backHref}
        className="flex size-11 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--panel)] transition-colors hover:border-[var(--accent)]"
      >
        <ArrowLeft className="size-5" />
      </Link>
      <div className="flex-1">{children}</div>
    </header>
  );
}
