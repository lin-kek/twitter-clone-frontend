import SigninForm from "@/components/auth/signin-form";
import Logo from "@/components/ui/logo";
import Link from "next/link";

export default function Page() {
  return (
    <div className="max-w-lg mx-auto mt-12 px-6">
      <Logo size={56} />
      <h1 className="mt-10 text-2xl">Log in to your account</h1>
      <div className="mt-10 mb-14 flex flex-col gap-6">
        <SigninForm />
      </div>
      <div className="flex flex-col justify-center items-center gap-1 md:flex-row">
        <div className="text-gray-400">Don't have an account yet?</div>
        <Link href={"/signup"} className="hover:underline">
          Register here.
        </Link>
      </div>
    </div>
  );
}
