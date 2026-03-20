import Image from "next/image";
import Badge from "./Badge";

interface ServiceCardProps {
  title: string;
  description: string;
  price: string;
  duration: string;
  image?: string;
  popular?: boolean;
}

export default function ServiceCard({
  title,
  description,
  price,
  duration,
  image,
  popular,
}: ServiceCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
      style={{ transitionTimingFunction: "var(--ease-luxury)" }}
    >
      {image && (
        <div className="relative aspect-[3/2] overflow-hidden">
          <Image
            src={image}
            alt={title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-parchment-950/40 to-transparent" />
        </div>
      )}
      <div className="p-6">
        <div className="mb-2 flex items-center gap-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-500">
            {duration}
          </p>
          {popular && <Badge variant="gold">Most Popular</Badge>}
        </div>
        <h3 className="font-display text-[22px] font-medium text-parchment-950">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-parchment-700">
          {description}
        </p>
        <div className="mt-4 flex items-center justify-between border-t border-parchment-200 pt-4">
          <span className="font-display text-lg text-terracotta-500">{price}</span>
        </div>
      </div>
    </div>
  );
}
