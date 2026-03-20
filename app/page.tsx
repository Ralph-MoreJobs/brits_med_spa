import { images } from "./data/images";
import HeroSection from "./components/sections/HeroSection";
import MarqueeStrip from "./components/ui/MarqueeStrip";
import WelcomeSection from "./components/sections/WelcomeSection";
import ServiceCircleRow from "./components/sections/ServiceCircleRow";
import EventsSection from "./components/sections/EventsSection";
import BookingCTA from "./components/sections/BookingCTA";

export default function Home() {
  return (
    <>
      <HeroSection
        image={images.hero.home}
        eyebrow="Luxury Skincare & Wellness"
        title="Reveal Your Natural"
        titleItalic="Radiance"
        script="where beauty meets serenity"
        body="Experience world-class skincare, injectables, and body contouring treatments in our serene Ontario sanctuary. Your journey to radiant skin starts here."
      />
      <MarqueeStrip />
      <WelcomeSection />
      <ServiceCircleRow />
      <EventsSection />
      <BookingCTA />
    </>
  );
}
