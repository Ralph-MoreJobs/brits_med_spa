import Image from "next/image";
import { images } from "@/app/data/images";
import SectionReveal from "../ui/SectionReveal";

export default function FounderSection() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Image */}
        <SectionReveal>
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
            <Image
              src={images.about.founder}
              alt="Britney, Founder of Tiny Beauty & Wellness"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </SectionReveal>

        {/* Story */}
        <SectionReveal delay={150}>
          <div>
            <p className="font-script text-xl text-terracotta-500">Our Founder</p>
            <h2 className="mt-2 font-display text-3xl font-light text-parchment-950 md:text-4xl">
              Britney R.
            </h2>
            <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.15em] text-terracotta-500">
              Founder &amp; Lead Aesthetician
            </p>

            <div className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-parchment-700">
              <p>
                After more than fifteen years in clinical dermatology, Britney
                saw the same story again and again: talented practitioners, state-of-the-art
                treatments, but an experience that felt rushed and impersonal. She knew
                there had to be a better way.
              </p>
              <p>
                In 2026, she opened the doors of Tiny Beauty &amp; Wellness in Ontario with
                a simple vision — a place where cutting-edge aesthetic science lives
                alongside genuine human connection. A place where every client
                is seen, heard, and celebrated.
              </p>
              <p>
                As a licensed aesthetician and registered nurse, Britney brings a
                rare blend of clinical precision and intuitive care to every
                treatment. Her philosophy is rooted in enhancing your natural
                beauty, never masking it — because the most radiant version of you
                is already there, waiting to be revealed.
              </p>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}
