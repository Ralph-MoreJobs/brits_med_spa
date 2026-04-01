import SectionReveal from "../ui/SectionReveal";

export default function WelcomeSection() {
  return (
    <section className="bg-parchment-100 px-6 py-20 md:px-10 md:py-28">
      <SectionReveal className="mx-auto max-w-2xl text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-500">
          Welcome
        </p>
        <h2 className="mt-4 font-display text-3xl font-light text-parchment-950 md:text-4xl">
          Welcome to Tiny Beauty &amp; Wellness
        </h2>
        <p className="mt-2 font-script text-xl text-parchment-700">
          where beauty meets serenity
        </p>
        <p className="mt-6 text-base leading-relaxed text-parchment-700">
          Nestled in the heart of Ontario, our med spa offers a sanctuary where
          cutting-edge aesthetic treatments meet genuine warmth. Whether
          you&apos;re here for a rejuvenating facial, expertly placed
          injectables, or a transformative body contouring session, our team is
          dedicated to helping you look and feel your absolute best.
        </p>
      </SectionReveal>
    </section>
  );
}
