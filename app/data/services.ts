export type ServiceCategory =
  | "Facials"
  | "Injectables"
  | "Body Contouring"
  | "Skin Rejuvenation"
  | "Wellness & Add-Ons";

export interface Service {
  category: ServiceCategory;
  name: string;
  description: string;
  duration: string;
  price: string;
  popular: boolean;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  "Facials",
  "Injectables",
  "Body Contouring",
  "Skin Rejuvenation",
  "Wellness & Add-Ons",
];

export const services: Service[] = [
  // ── Facials ──
  {
    category: "Facials",
    name: "Signature HydraFacial",
    description:
      "A multi-step treatment that cleanses, exfoliates, and hydrates the skin using vortex technology. Suitable for all skin types.",
    duration: "60 min",
    price: "$175",
    popular: true,
  },
  {
    category: "Facials",
    name: "Brightening Vitamin C Facial",
    description:
      "Targets dullness and uneven skin tone with a high-potency Vitamin C infusion. Leaves skin glowing and luminous.",
    duration: "50 min",
    price: "$145",
    popular: false,
  },
  {
    category: "Facials",
    name: "Anti-Aging Collagen Facial",
    description:
      "Stimulates collagen production to firm and plump the skin. Ideal for fine lines and loss of elasticity.",
    duration: "60 min",
    price: "$165",
    popular: true,
  },
  {
    category: "Facials",
    name: "Acne Clarifying Facial",
    description:
      "Deep-cleansing treatment designed to reduce breakouts, unclog pores, and calm inflammation.",
    duration: "50 min",
    price: "$135",
    popular: false,
  },
  {
    category: "Facials",
    name: "LED Light Therapy Facial",
    description:
      "Uses red and blue light wavelengths to target acne, redness, and signs of aging. Gentle and non-invasive.",
    duration: "45 min",
    price: "$120",
    popular: false,
  },

  // ── Injectables ──
  {
    category: "Injectables",
    name: "Botox – Forehead",
    description:
      "Smooths horizontal forehead lines with precision-placed botulinum toxin injections.",
    duration: "30 min",
    price: "$299",
    popular: true,
  },
  {
    category: "Injectables",
    name: "Botox – Crow's Feet",
    description:
      "Softens fine lines around the eyes for a refreshed and youthful appearance.",
    duration: "20 min",
    price: "$249",
    popular: false,
  },
  {
    category: "Injectables",
    name: "Botox – Glabellar Lines (11s)",
    description:
      "Targets the frown lines between the brows for a relaxed and open expression.",
    duration: "20 min",
    price: "$249",
    popular: true,
  },
  {
    category: "Injectables",
    name: "Lip Filler",
    description:
      "Adds volume, definition, and symmetry to the lips using hyaluronic acid filler.",
    duration: "30 min",
    price: "$549",
    popular: true,
  },
  {
    category: "Injectables",
    name: "Cheek Filler",
    description:
      "Restores or enhances cheek volume for a lifted, contoured look.",
    duration: "45 min",
    price: "$649",
    popular: false,
  },
  {
    category: "Injectables",
    name: "Jawline Filler",
    description:
      "Defines and sharpens the jawline using strategic filler placement.",
    duration: "45 min",
    price: "$699",
    popular: false,
  },
  {
    category: "Injectables",
    name: "Under-Eye Filler (Tear Trough)",
    description:
      "Addresses hollowness and dark circles under the eyes for a well-rested appearance.",
    duration: "30 min",
    price: "$599",
    popular: false,
  },

  // ── Body Contouring ──
  {
    category: "Body Contouring",
    name: "CoolSculpting – Abdomen",
    description:
      "Non-surgical fat reduction treatment that freezes and eliminates stubborn fat cells in the abdominal area.",
    duration: "60 min",
    price: "$799",
    popular: true,
  },
  {
    category: "Body Contouring",
    name: "CoolSculpting – Flanks (Love Handles)",
    description:
      "Targets and reduces fat along the sides and waist for a slimmer silhouette.",
    duration: "60 min",
    price: "$699",
    popular: false,
  },
  {
    category: "Body Contouring",
    name: "Body Sculpting Wrap",
    description:
      "A detoxifying and firming body wrap that tightens skin and reduces the appearance of cellulite.",
    duration: "75 min",
    price: "$225",
    popular: false,
  },
  {
    category: "Body Contouring",
    name: "Radio Frequency Skin Tightening",
    description:
      "Uses RF energy to heat deep layers of skin, stimulating collagen and tightening loose or sagging areas.",
    duration: "60 min",
    price: "$350",
    popular: true,
  },

  // ── Skin Rejuvenation ──
  {
    category: "Skin Rejuvenation",
    name: "Microneedling",
    description:
      "Creates micro-channels in the skin to stimulate collagen and elastin production. Improves texture, scars, and pores.",
    duration: "60 min",
    price: "$350",
    popular: true,
  },
  {
    category: "Skin Rejuvenation",
    name: "Microneedling with PRP",
    description:
      "Combines microneedling with platelet-rich plasma for enhanced skin regeneration and glow.",
    duration: "90 min",
    price: "$550",
    popular: true,
  },
  {
    category: "Skin Rejuvenation",
    name: "Chemical Peel – Light",
    description:
      "A superficial peel using AHA/BHA acids to refresh skin tone and texture with minimal downtime.",
    duration: "30 min",
    price: "$120",
    popular: false,
  },
  {
    category: "Skin Rejuvenation",
    name: "Chemical Peel – Medium",
    description:
      "A TCA-based peel targeting deeper pigmentation, fine lines, and sun damage.",
    duration: "45 min",
    price: "$225",
    popular: false,
  },
  {
    category: "Skin Rejuvenation",
    name: "Laser Skin Resurfacing",
    description:
      "Fractional laser treatment that reduces wrinkles, sun spots, and acne scars for dramatically smoother skin.",
    duration: "60 min",
    price: "$499",
    popular: false,
  },
  {
    category: "Skin Rejuvenation",
    name: "IPL Photofacial",
    description:
      "Intense Pulsed Light therapy that targets sun damage, redness, and broken capillaries for even skin tone.",
    duration: "45 min",
    price: "$299",
    popular: true,
  },

  // ── Wellness & Add-Ons ──
  {
    category: "Wellness & Add-Ons",
    name: "Complimentary Skin Consultation",
    description:
      "A one-on-one consultation with our licensed esthetician to assess your skin and build a personalized treatment plan.",
    duration: "30 min",
    price: "Free",
    popular: true,
  },
  {
    category: "Wellness & Add-Ons",
    name: "Lymphatic Drainage Massage",
    description:
      "A gentle, therapeutic massage that stimulates the lymphatic system to reduce puffiness and promote detoxification.",
    duration: "60 min",
    price: "$145",
    popular: false,
  },
  {
    category: "Wellness & Add-Ons",
    name: "Scalp Rejuvenation Treatment",
    description:
      "Nourishing scalp treatment using peptides and growth factors to stimulate circulation and hair health.",
    duration: "45 min",
    price: "$125",
    popular: false,
  },
  {
    category: "Wellness & Add-Ons",
    name: "Eye Rejuvenation Add-On",
    description:
      "Targeted treatment for the delicate eye area to reduce puffiness, dark circles, and fine lines. Add to any facial.",
    duration: "20 min",
    price: "$55",
    popular: false,
  },
  {
    category: "Wellness & Add-Ons",
    name: "Dermaplaning Add-On",
    description:
      "Manual exfoliation that removes dead skin cells and vellus hair for ultra-smooth skin. Add to any facial.",
    duration: "20 min",
    price: "$45",
    popular: true,
  },
];

export function getPopularServices(): Service[] {
  return services.filter((s) => s.popular);
}

export function getServicesByCategory(category: ServiceCategory): Service[] {
  return services.filter((s) => s.category === category);
}
