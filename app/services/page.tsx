import { images } from "../data/images";
import { getServicesByCategory } from "../data/services";
import HeroSection from "../components/sections/HeroSection";
import MarqueeStrip from "../components/ui/MarqueeStrip";
import ServiceCategorySection from "../components/sections/ServiceCategorySection";
import BookingCTA from "../components/sections/BookingCTA";

export default function ServicesPage() {
  return (
    <>
      <HeroSection
        image={images.hero.services}
        eyebrow="Our Treatments"
        title="Luxury Treatments, Exceptional"
        titleItalic="Results"
        body="Browse our complete menu of facials, injectables, body contouring, skin rejuvenation, and wellness services — each designed to bring out your best."
        showButtons={false}
        compact
      />
      <MarqueeStrip />

      {/* Facials — Banner layout */}
      <ServiceCategorySection
        category="Facials"
        subtitle="radiant skin starts here"
        description="Our signature facials combine the latest in skincare science with a deeply relaxing experience. Each treatment is customized to your skin's unique needs, leaving you refreshed, glowing, and rejuvenated."
        services={getServicesByCategory("Facials")}
        image={images.categoryBanners.facials}
        layout="banner"
      />

      {/* Injectables — Dark reverse layout */}
      <ServiceCategorySection
        category="Injectables"
        subtitle="subtle artistry, striking results"
        description="From smoothing fine lines to sculpting your ideal profile, our expert injectors deliver natural-looking results with the highest standards of safety and precision."
        services={getServicesByCategory("Injectables")}
        image={images.categoryBanners.injectables}
        layout="reverse-dark"
      />

      {/* Body Contouring — Magazine spread */}
      <ServiceCategorySection
        category="Body Contouring"
        subtitle="sculpt your confidence"
        description="Non-invasive body sculpting and skin tightening treatments that help you achieve the silhouette you've always wanted — without surgery or downtime."
        services={getServicesByCategory("Body Contouring")}
        image={images.categoryBanners.bodyContouring}
        layout="magazine"
      />

      {/* Skin Rejuvenation — Featured grid */}
      <ServiceCategorySection
        category="Skin Rejuvenation"
        subtitle="reveal your best skin"
        description="Advanced treatments that go beneath the surface to stimulate collagen, reduce pigmentation, and unveil dramatically smoother, more youthful skin."
        services={getServicesByCategory("Skin Rejuvenation")}
        image={images.categoryBanners.skinRejuvenation}
        layout="featured-grid"
      />

      {/* Wellness & Add-Ons — Elegant menu list */}
      <ServiceCategorySection
        category="Wellness & Add-Ons"
        subtitle="complete your experience"
        description="Enhance any treatment with our curated add-ons, or discover our holistic wellness offerings designed to nourish your body and soul."
        services={getServicesByCategory("Wellness & Add-Ons")}
        image={images.categoryBanners.wellness}
        layout="menu-list"
      />

      <BookingCTA />
    </>
  );
}
