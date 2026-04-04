import NavSidebar from "@/components/nav/nav-sidebar";
import Sidebar from "@/components/ui/sidebar";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <main className="mx-auto flex min-h-screen max-w-7xl justify-center px-0 xl:px-6">
      <NavSidebar />
      <section className="min-w-0 flex-1 max-w-2xl bg-black md:border-x md:border-[var(--border)]">
        {children}
      </section>
      <Sidebar />
    </main>
  );
}
