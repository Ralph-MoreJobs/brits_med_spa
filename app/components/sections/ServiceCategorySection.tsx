import Image from "next/image";
import type { Service } from "@/app/data/services";
import Badge from "../ui/Badge";
import ServiceBookButton from "./ServiceBookButton";

interface ServiceCategorySectionProps {
  category: string;
  subtitle: string;
  description: string;
  services: Service[];
  image: string;
  layout: "banner" | "reverse-dark" | "magazine" | "featured-grid" | "menu-list";
}

function ServiceListItem({ service }: { service: Service }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-current/10 py-5 last:border-b-0">
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h4 className="font-display text-lg font-medium">{service.name}</h4>
          {service.popular && <Badge variant="gold">Popular</Badge>}
        </div>
        <p className="mt-1 text-sm leading-relaxed opacity-70">{service.description}</p>
        <p className="mt-1.5 text-xs font-bold uppercase tracking-[0.1em] opacity-50">
          {service.duration}
        </p>
      </div>
      <div className="flex flex-col items-end gap-2 pt-1">
        <span className="font-display text-xl font-medium text-terracotta-500">
          {service.price}
        </span>
        <ServiceBookButton serviceName={service.name} />
      </div>
    </div>
  );
}

function BannerLayout({ category, subtitle, description, services, image }: Omit<ServiceCategorySectionProps, "layout">) {
  return (
    <section className="bg-parchment-50">
      {/* Full-width banner image */}
      <div className="relative h-[40vh] overflow-hidden md:h-[50vh]">
        <Image src={image} alt={category} fill className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-parchment-950/20 to-parchment-950/60" />
        <div className="absolute bottom-8 left-6 md:bottom-12 md:left-10">
          <p className="font-script text-xl text-parchment-200">{subtitle}</p>
          <h2 className="mt-1 font-display text-4xl font-light text-white md:text-5xl">
            {category}
          </h2>
        </div>
      </div>

      {/* Two-column: intro + services */}
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-[1fr_1.5fr] md:px-10 md:py-20">
        <div>
          <p className="text-base leading-relaxed text-parchment-700">{description}</p>
        </div>
        <div className="text-parchment-950">
          {services.map((s) => (
            <ServiceListItem key={s.name} service={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ReverseDarkLayout({ category, subtitle, description, services, image }: Omit<ServiceCategorySectionProps, "layout">) {
  return (
    <section className="bg-parchment-950 text-parchment-100">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.5fr_1fr] md:px-10 md:py-28">
        {/* Services */}
        <div>
          <p className="font-script text-xl text-terracotta-400">{subtitle}</p>
          <h2 className="mt-2 font-display text-4xl font-light md:text-5xl">{category}</h2>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-parchment-500">
            {description}
          </p>
          <div className="mt-10 text-parchment-100">
            {services.map((s) => (
              <ServiceListItem key={s.name} service={s} />
            ))}
          </div>
        </div>

        {/* Image */}
        <div className="relative hidden aspect-[3/4] overflow-hidden rounded-2xl md:block">
          <Image src={image} alt={category} fill className="object-cover" sizes="40vw" />
        </div>
      </div>
    </section>
  );
}

function MagazineLayout({ category, subtitle, description, services, image }: Omit<ServiceCategorySectionProps, "layout">) {
  return (
    <section className="bg-parchment-50">
      {/* Magazine spread: large image with text overlay */}
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="relative overflow-hidden rounded-2xl">
          <div className="relative aspect-[16/7] md:aspect-[21/9]">
            <Image src={image} alt={category} fill className="object-cover" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-parchment-950/80 via-parchment-950/40 to-transparent" />
            <div className="absolute bottom-8 left-8 top-8 flex max-w-md flex-col justify-end md:bottom-12 md:left-12 md:top-12">
              <p className="font-script text-xl text-terracotta-300">{subtitle}</p>
              <h2 className="mt-2 font-display text-3xl font-light text-white md:text-5xl">
                {category}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-parchment-300 md:text-base">
                {description}
              </p>
            </div>
          </div>
        </div>

        {/* Services below in 2-column grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {services.map((s) => (
            <div key={s.name} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <h4 className="font-display text-lg font-medium text-parchment-950">{s.name}</h4>
                {s.popular && <Badge variant="gold">Popular</Badge>}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-parchment-700">{s.description}</p>
              <div className="mt-4 flex items-center justify-between border-t border-parchment-200 pt-4">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-parchment-500">
                  {s.duration}
                </span>
                <span className="font-display text-xl font-medium text-terracotta-500">
                  {s.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedGridLayout({ category, subtitle, description, services, image }: Omit<ServiceCategorySectionProps, "layout">) {
  const featured = services.find((s) => s.popular) || services[0];
  const rest = services.filter((s) => s !== featured);

  return (
    <section className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="font-script text-xl text-terracotta-500">{subtitle}</p>
          <h2 className="mt-2 font-display text-4xl font-light text-parchment-950 md:text-5xl">
            {category}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-parchment-700">
            {description}
          </p>
        </div>

        {/* Featured service */}
        <div className="mt-12 overflow-hidden rounded-2xl bg-parchment-100 md:grid md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto">
            <Image src={image} alt={featured.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" />
          </div>
          <div className="flex flex-col justify-center p-8 md:p-12">
            <Badge variant="gold" dot>Featured Treatment</Badge>
            <h3 className="mt-4 font-display text-2xl font-medium text-parchment-950 md:text-3xl">
              {featured.name}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-parchment-700">
              {featured.description}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <span className="font-display text-3xl font-light text-terracotta-500">
                {featured.price}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.1em] text-parchment-500">
                {featured.duration}
              </span>
            </div>
            <div className="mt-6">
              <ServiceBookButton serviceName={featured.name} />
            </div>
          </div>
        </div>

        {/* Remaining services */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((s) => (
            <div key={s.name} className="rounded-2xl bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <h4 className="font-display text-lg font-medium text-parchment-950">{s.name}</h4>
                {s.popular && <Badge variant="gold">Popular</Badge>}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-parchment-700">{s.description}</p>
              <div className="mt-4 flex items-center justify-between border-t border-parchment-200 pt-4">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-parchment-500">
                  {s.duration}
                </span>
                <span className="font-display text-lg font-medium text-terracotta-500">
                  {s.price}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuListLayout({ category, subtitle, description, services }: Omit<ServiceCategorySectionProps, "layout" | "image">) {
  return (
    <section className="bg-parchment-100 px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-3xl text-center">
        {/* Ornament */}
        <div className="divider-ornament mx-auto mb-8 flex items-center gap-4 text-parchment-400">
          <span className="h-px flex-1 bg-parchment-300" />
          <span className="text-terracotta-400">✦</span>
          <span className="h-px flex-1 bg-parchment-300" />
        </div>

        <p className="font-script text-xl text-terracotta-500">{subtitle}</p>
        <h2 className="mt-2 font-display text-4xl font-light text-parchment-950 md:text-5xl">
          {category}
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-parchment-700">
          {description}
        </p>
      </div>

      {/* Menu-style list */}
      <div className="mx-auto mt-12 max-w-2xl">
        {services.map((s) => (
          <div key={s.name} className="border-b border-parchment-300 py-6 last:border-b-0">
            <div className="flex items-baseline gap-2">
              <h4 className="font-display text-xl font-medium text-parchment-950">
                {s.name}
              </h4>
              {s.popular && <Badge variant="gold">Popular</Badge>}
              <span className="flex-1 border-b border-dotted border-parchment-400" />
              <span className="font-display text-xl font-medium text-terracotta-500">
                {s.price}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-parchment-700">{s.description}</p>
            <p className="mt-1 text-xs font-bold uppercase tracking-[0.1em] text-parchment-500">
              {s.duration}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function ServiceCategorySection(props: ServiceCategorySectionProps) {
  switch (props.layout) {
    case "banner":
      return <BannerLayout {...props} />;
    case "reverse-dark":
      return <ReverseDarkLayout {...props} />;
    case "magazine":
      return <MagazineLayout {...props} />;
    case "featured-grid":
      return <FeaturedGridLayout {...props} />;
    case "menu-list":
      return <MenuListLayout {...props} />;
    default:
      return <BannerLayout {...props} />;
  }
}
