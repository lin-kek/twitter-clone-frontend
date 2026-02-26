import Link from "next/link";

type Props = {
  size: number;
};

export default function Logo({ size }: Props) {
  return (
    <Link href="/" className="inline-block">
      <img src="/logo-l-full.svg" alt="L" width={size} height={size} />
    </Link>
  );
}
