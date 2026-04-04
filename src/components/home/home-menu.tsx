import { House, User, X } from "lucide-react";
import Logo from "../ui/logo";
import SearchInput from "../ui/search-input";
import NavItem from "../nav/nav-item";
import NavLogout from "../nav/nav-logout";

type Props = {
  closeAction: () => void;
};

export default function HomeMenu({ closeAction }: Props) {
  return (
    <div className="fixed inset-0 z-[80] lg:hidden">
      <div className="absolute inset-0" />
      <div className="relative flex min-h-screen flex-col p-6 text-white bg-black">
        <div className="flex items-center justify-between">
          <Logo size={32} />
          <div
            onClick={closeAction}
            className="flex size-12 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--panel)]"
          >
            <X className="size-6" />
          </div>
        </div>

        <div className="my-6">
          <SearchInput />
        </div>

        <div>
          <NavItem href="/home" icon={House} label="Home" />
          <NavItem href="/profile" icon={User} label="Profile" />
        </div>

        <div className="mt-6">
          <NavLogout />
        </div>
      </div>
    </div>
  );
}
