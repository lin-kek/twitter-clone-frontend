type Props = {
  label: string;
  size: "sm" | "md" | "lg";
  onClick?: () => void;
};

export default function Button({ label, size, onClick }: Props) {
  return (
    <div
      onClick={onClick}
      className={`flex justify-center items-center cursor-pointer bg-white text-black font-medium rounded-3xl 
        ${size === "lg" && "h-14 text-lg"} 
        ${size === "md" && "h-10 text-md"} 
        ${size === "sm" && "h-7 text-xs"}`}
    >
      {label}
    </div>
  );
}
