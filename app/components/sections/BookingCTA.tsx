import SectionReveal from "../ui/SectionReveal";
import BookingCTAButton from "./BookingCTAButton";

export default function BookingCTA() {
  return (
    <section className="bg-parchment-950 px-6 py-12 md:px-10 md:py-16">
      <SectionReveal className="mx-auto max-w-2xl text-center">
        <p className="font-script text-2xl text-terracotta-400">
          ready to glow?
        </p>
        <h2 className="mt-4 font-display text-3xl font-light text-parchment-100 md:text-4xl lg:text-5xl">
          Book Your Complimentary Consultation
        </h2>
        <p className="mt-5 text-base leading-relaxed text-parchment-500">
          Take the first step toward your best skin. Our expert team will craft
          a personalized treatment plan just for you — completely free of charge.
        </p>
        <div className="mt-8">
          <BookingCTAButton />
        </div>
      </SectionReveal>
    </section>
  );
}
