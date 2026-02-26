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
      className="cursor-pointer flex items-center gap-6 py-3 opacity-50 hover:opacity-100"
    >
      <LogOut className="size-6" />
      <div className="text-lg">Logout</div>
    </div>
  );
}
