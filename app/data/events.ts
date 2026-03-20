import { images } from "./images";

export interface Event {
  title: string;
  subtitle: string;
  description: string;
  schedule: string;
  image: string;
  cta: string;
}

export const events: Event[] = [
  {
    title: "Wellness Workshop Sundays",
    subtitle: "Every Sunday Afternoon",
    description:
      "Join us for guided wellness sessions including skincare routines, nutrition for glowing skin, and relaxation techniques. Open to all — no appointment needed.",
    schedule: "Sundays, 1:00 PM – 3:00 PM",
    image: images.events.wellness,
    cta: "Learn More",
  },
  {
    title: "Complimentary Skin Consultations",
    subtitle: "Every Friday",
    description:
      "Meet one-on-one with our licensed esthetician for a personalized skin assessment and treatment plan — completely free of charge.",
    schedule: "Fridays, 10:00 AM – 4:00 PM",
    image: images.events.consultation,
    cta: "Book Your Spot",
  },
  {
    title: "Spring Renewal Special",
    subtitle: "Limited Time Offer",
    description:
      "Refresh your skin this season with 20% off all Signature HydraFacials and Chemical Peels. The perfect way to unveil your spring glow.",
    schedule: "Now through April 30, 2026",
    image: images.events.seasonal,
    cta: "View Promotion",
  },
];
