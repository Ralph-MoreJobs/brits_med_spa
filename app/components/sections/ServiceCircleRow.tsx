import Image from "next/image";
import Link from "next/link";
import { images } from "@/app/data/images";
import SectionReveal from "../ui/SectionReveal";

const categories = [
  { label: "Facials", image: images.categories.facials },
  { label: "Injectables", image: images.categories.injectables },
  { label: "Body Contouring", image: images.categories.bodyContouring },
  { label: "Skin Rejuvenation", image: images.categories.skinRejuvenation },
  { label: "Wellness", image: images.categories.wellness },
];

export default function ServiceCircleRow() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28">
      <SectionReveal className="mx-auto max-w-6xl text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-500">
          Our Specialties
        </p>
        <h2 className="mt-4 font-display text-3xl font-light text-parchment-950 md:text-4xl">
          Explore Our Services
        </h2>
      </SectionReveal>

      <div className="mx-auto mt-12 flex max-w-4xl justify-center gap-8 overflow-x-auto pb-4 md:gap-12">
        {categories.map((cat, i) => (
          <SectionReveal key={cat.label} delay={i * 80}>
            <Link
              href="/services"
              className="group flex flex-col items-center gap-3"
            >
              <div className="relative h-[120px] w-[120px] overflow-hidden rounded-full border-[3px] border-parchment-300 transition-all duration-300 group-hover:border-terracotta-500 group-hover:scale-105"
                style={{ transitionTimingFunction: "var(--ease-spring)" }}
              >
                <Image
                  src={cat.image}
                  alt={cat.label}
                  fill
                  className="object-cover"
                  sizes="120px"
                />
              </div>
              <span className="font-display text-base font-medium text-parchment-950">
                {cat.label}
              </span>
            </Link>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
