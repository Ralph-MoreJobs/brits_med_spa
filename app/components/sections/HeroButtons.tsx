"use client";

import { useBookingModal } from "@/app/hooks/useBookingModal";
import Button from "../ui/Button";

export default function HeroButtons() {
  const { openModal } = useBookingModal();

  return (
    <>
      <Button variant="primary" size="lg" onClick={() => openModal()}>
        Book Now
      </Button>
      <Button variant="ghost" size="lg" as="a" href="/services">
        Explore Services
      </Button>
    </>
  );
}
