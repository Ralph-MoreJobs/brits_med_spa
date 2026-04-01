import { images } from "../data/images";
import HeroSection from "../components/sections/HeroSection";
import FounderSection from "../components/sections/FounderSection";
import ValuesSection from "../components/sections/ValuesSection";
import TeamSection from "../components/sections/TeamSection";
import BookingCTA from "../components/sections/BookingCTA";

export default function AboutPage() {
  return (
    <>
      <HeroSection
        image={images.hero.about}
        eyebrow="Our Story"
        title="Where Beauty Meets"
        titleItalic="Serenity"
        body="Founded on a passion for personalized care and clinical excellence, Tiny Beauty & Wellness is Ontario's destination for luxury aesthetic treatments."
        showButtons={false}
        compact
      />
      <FounderSection />
      <ValuesSection />
      <TeamSection />
      <BookingCTA />
    </>
  );
}
