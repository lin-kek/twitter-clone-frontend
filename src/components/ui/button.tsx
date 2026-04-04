type Props = {
  label: string;
  size: "sm" | "md" | "lg";
  onClick?: () => void;
  variant?: "primary" | "secondary";
};

export default function Button({
  label,
  size,
  onClick,
  variant = "primary",
}: Props) {
  return (
    <div
      onClick={onClick}
      className={`cursor-pointer select-none flex items-center justify-center rounded-full font-medium transition-all duration-200
        ${variant === "primary" ? "bg-white text-black shadow-[0_12px_30px_rgba(255,255,255,0.12)] hover:-translate-y-0.5 hover:bg-zinc-100" : "border border-slate-600 bg-slate-900 text-white hover:border-slate-400 hover:bg-slate-800"}
        ${size === "lg" && "h-14 px-6 text-lg"} 
        ${size === "md" && "h-11 px-5 text-sm"} 
        ${size === "sm" && "h-9 px-4 text-sm"}`}
    >
      {label}
    </div>
  );
}
