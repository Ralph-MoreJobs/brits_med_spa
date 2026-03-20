import { images } from "./images";

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  initial: string;
}

export const team: TeamMember[] = [
  {
    name: "Britney R.",
    role: "Founder & Lead Aesthetician",
    bio: "With over 15 years in clinical dermatology, Britney founded this med spa to create a space where cutting-edge treatments meet genuine warmth.",
    image: images.team.britney,
    initial: "B",
  },
  {
    name: "Dr. Anika Patel",
    role: "Medical Director",
    bio: "Board-certified dermatologist with a passion for non-invasive rejuvenation. Dr. Patel oversees all clinical protocols and injectable treatments.",
    image: images.team.anika,
    initial: "A",
  },
  {
    name: "Sophie Chen",
    role: "Senior Injector",
    bio: "A certified aesthetic injector specializing in natural-looking enhancements. Sophie's artistry brings out each client's unique beauty.",
    image: images.team.sophie,
    initial: "S",
  },
  {
    name: "Lena Kowalski",
    role: "Esthetician & Wellness Specialist",
    bio: "Lena combines holistic wellness principles with advanced skincare techniques to deliver transformative facial and body treatments.",
    image: images.team.lena,
    initial: "L",
  },
];
