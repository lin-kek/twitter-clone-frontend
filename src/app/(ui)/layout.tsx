import NavSidebar from "@/components/nav/nav-sidebar";
import Sidebar from "@/components/ui/sidebar";
import { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <main className="min-h-screen flex justify-center mx-auto max-w-7xl">
      <NavSidebar />
      <section className="flex-1 max-w-lg">{children}</section>
      <Sidebar />
    </main>
  );
}
