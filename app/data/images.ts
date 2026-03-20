// Centralized image paths for the entire site.
// All images stored locally in /public/images/ as optimized WebP files.

export const images = {
  // ── Hero backgrounds ──
  hero: {
    home: "/images/hero-home.webp",
    services: "/images/hero-services.webp",
    about: "/images/hero-about.webp",
  },

  // ── Service categories ──
  categories: {
    facials: "/images/category-facials.webp",
    injectables: "/images/category-injectables.webp",
    bodyContouring: "/images/category-body-contouring.webp",
    skinRejuvenation: "/images/category-skin-rejuvenation.webp",
    wellness: "/images/category-wellness.webp",
  },

  // ── Service category banners (large, for brochure page) ──
  categoryBanners: {
    facials: "/images/banner-facials.webp",
    injectables: "/images/banner-injectables.webp",
    bodyContouring: "/images/banner-body-contouring.webp",
    skinRejuvenation: "/images/banner-skin-rejuvenation.webp",
    wellness: "/images/banner-wellness.webp",
  },

  // ── Team photos ──
  team: {
    britney: "/images/team-britney.webp",
    anika: "/images/team-anika.webp",
    sophie: "/images/team-sophie.webp",
    lena: "/images/team-lena.webp",
  },

  // ── Events ──
  events: {
    wellness: "/images/event-wellness.webp",
    consultation: "/images/event-consultation.webp",
    seasonal: "/images/event-seasonal.webp",
  },

  // ── About page ──
  about: {
    founder: "/images/about-founder.webp",
    interior: "/images/about-interior.webp",
    values: "/images/about-values.webp",
  },
} as const;
