import SignupForm from "@/components/auth/signup-form";
import Logo from "@/components/ui/logo";
import Link from "next/link";

export default function Page() {
  return (
    <div className="mx-auto mt-12 max-w-lg px-6">
      <Logo size={56} />
      <h1 className="mt-10 text-3xl font-semibold">Create your account</h1>
      <div className="mb-14 mt-10 flex flex-col gap-6 rounded-[28px] border border-[var(--border)] bg-[var(--panel)] p-6 shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
        <SignupForm />
      </div>
      <div className="flex flex-col justify-center items-center gap-1 md:flex-row">
        <div className="text-[var(--muted)]">Already have an account?</div>
        <Link href={"/signin"} className="text-[var(--accent)] hover:underline">
          Enter here.
        </Link>
      </div>
    </div>
  );
}
