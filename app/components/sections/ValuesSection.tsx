import SectionReveal from "../ui/SectionReveal";

const values = [
  {
    title: "Personalized Care",
    description:
      "Every treatment plan is tailored to your unique skin, goals, and lifestyle. No one-size-fits-all here.",
  },
  {
    title: "Clinical Excellence",
    description:
      "Our team stays at the forefront of aesthetic medicine through ongoing education and the latest technologies.",
  },
  {
    title: "Warm Hospitality",
    description:
      "From the moment you walk in, you're family. We believe luxury and comfort should be part of every visit.",
  },
  {
    title: "Natural Results",
    description:
      "We enhance what makes you uniquely beautiful. Subtle, refined, and always authentically you.",
  },
];

export default function ValuesSection() {
  return (
    <section className="bg-parchment-100 px-6 py-20 md:px-10 md:py-28">
      <SectionReveal className="mx-auto max-w-6xl text-center">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-500">
          Our Philosophy
        </p>
        <h2 className="mt-4 font-display text-3xl font-light text-parchment-950 md:text-4xl">
          What We Stand For
        </h2>
      </SectionReveal>

      <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {values.map((value, i) => (
          <SectionReveal key={value.title} delay={i * 100}>
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
              <h3 className="font-display text-lg font-medium text-parchment-950">
                {value.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-parchment-700">
                {value.description}
              </p>
            </div>
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
