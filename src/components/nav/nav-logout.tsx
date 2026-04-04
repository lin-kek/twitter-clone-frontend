import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NavLogout() {
  const router = useRouter();

  function handleClick() {
    router.replace("/signin");
  }

  return (
    <div
      onClick={handleClick}
      className="flex cursor-pointer items-center gap-4 rounded-2xl px-4 py-3 text-[var(--muted-soft)] transition-colors hover:bg-[rgba(255,255,255,0.03)] hover:text-[var(--text)]"
    >
      <LogOut className="size-6" />
      <div className="text-[17px] font-medium">Logout</div>
    </div>
  );
}
