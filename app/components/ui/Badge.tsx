type BadgeVariant = "default" | "accent" | "blush" | "sage" | "gold" | "dark";

interface BadgeProps {
  variant?: BadgeVariant;
  dot?: boolean;
  children: React.ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  default: "bg-parchment-200 text-parchment-800",
  accent: "bg-terracotta-100 text-terracotta-600",
  blush: "bg-blush-100 text-blush-600",
  sage: "bg-sage-100 text-sage-600",
  gold: "bg-gold-100 text-gold-600",
  dark: "bg-parchment-950 text-parchment-100",
};

export default function Badge({ variant = "default", dot, children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-[5px] text-[10px] font-bold uppercase tracking-[0.12em] ${variantClasses[variant]}`}
    >
      {dot && (
        <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      )}
      {children}
    </span>
  );
}
