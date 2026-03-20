import Link from "next/link";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "accent-outline" | "icon";
  size?: "sm" | "md" | "lg";
  shape?: "sharp" | "pill";
  as?: "button" | "a";
  href?: string;
  children: React.ReactNode;
}

const variantClasses: Record<string, string> = {
  primary:
    "bg-terracotta-500 text-white border-transparent hover:bg-terracotta-600 active:bg-terracotta-700",
  secondary:
    "bg-transparent text-parchment-950 border-parchment-300 hover:bg-parchment-100 active:bg-parchment-200",
  ghost:
    "bg-transparent text-parchment-100 border-white/30 hover:bg-white/10 active:bg-white/15",
  "accent-outline":
    "bg-transparent text-terracotta-500 border-terracotta-500 hover:bg-terracotta-500 hover:text-white active:bg-terracotta-600",
  icon: "bg-white text-parchment-950 border-parchment-300 hover:bg-parchment-100 rounded-full !p-3",
};

const sizeClasses: Record<string, string> = {
  sm: "px-6 py-2 text-[10px]",
  md: "px-10 py-3.5 text-[11px]",
  lg: "px-12 py-[18px] text-[12px]",
};

export default function Button({
  variant = "primary",
  size = "md",
  shape = "sharp",
  as = "button",
  href,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center font-body font-bold uppercase tracking-[0.18em] border transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-terracotta-500 focus-visible:outline-offset-2";
  const shapeClass = shape === "pill" ? "rounded-full" : "rounded-none";
  const classes = `${base} ${variantClasses[variant]} ${sizeClasses[size]} ${shapeClass} ${className}`;

  if (as === "a" && href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
