import { team } from "@/app/data/team";
import TeamCard from "../ui/TeamCard";
import SectionReveal from "../ui/SectionReveal";

export default function TeamSection() {
  return (
    <section className="px-6 py-20 md:px-10 md:py-28">
      <SectionReveal className="mx-auto max-w-6xl text-center">
        <p className="font-script text-xl text-terracotta-500">the dream team</p>
        <h2 className="mt-2 font-display text-3xl font-light text-parchment-950 md:text-4xl">
          Meet Our Experts
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-parchment-700">
          Our team of skilled and dedicated professionals is committed to
          ongoing education and the latest innovations in aesthetic medicine.
        </p>
      </SectionReveal>

      <div className="mx-auto mt-12 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((member, i) => (
          <SectionReveal key={member.name} delay={i * 100}>
            <TeamCard {...member} />
          </SectionReveal>
        ))}
      </div>
    </section>
  );
}
