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
    <div className="lg:hidden fixed inset-0 p-6 bg-black">
      <div className="flex justify-between items-center">
        <Logo size={32} />
        <div
          onClick={closeAction}
          className="cursor-pointer flex justify-center items-center size-12 rounded-full border-2 border-gray-900"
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

      <NavLogout />
    </div>
  );
}
