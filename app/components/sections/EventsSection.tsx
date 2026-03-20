import Image from "next/image";
import { events } from "@/app/data/events";
import SectionReveal from "../ui/SectionReveal";
import EventCTA from "./EventCTA";

export default function EventsSection() {
  return (
    <section className="bg-parchment-100 px-6 py-20 md:px-10 md:py-28">
      <SectionReveal className="mx-auto max-w-6xl text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-500">
          What&apos;s Happening
        </p>
        <h2 className="mt-4 font-display text-3xl font-light text-parchment-950 md:text-4xl">
          Upcoming Events &amp; Promotions
        </h2>
      </SectionReveal>

      <div className="mx-auto mt-12 grid max-w-6xl gap-8 md:grid-cols-3">
        {events.map((event, i) => (
          <SectionReveal key={event.title} delay={i * 100}>
            <div className="group overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              style={{ transitionTimingFunction: "var(--ease-luxury)" }}
            >
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-parchment-950/40 to-transparent" />
              </div>
              <div className="p-6">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-500">
                  {event.subtitle}
                </p>
                <h3 className="mt-2 font-display text-xl font-medium text-parchment-950">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-parchment-700">
                  {event.description}
                </p>
                <p className="mt-3 text-xs font-bold uppercase tracking-[0.1em] text-parchment-500">
                  {event.schedule}
                </p>
                <div className="mt-4">
                  <EventCTA label={event.cta} />
                </div>
              </div>
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
