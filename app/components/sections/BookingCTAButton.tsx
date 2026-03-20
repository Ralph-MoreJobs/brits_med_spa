"use client";

import { useBookingModal } from "@/app/hooks/useBookingModal";
import Button from "../ui/Button";

export default function BookingCTAButton() {
  const { openModal } = useBookingModal();

  return (
    <Button
      variant="primary"
      size="lg"
      onClick={() => openModal("Complimentary Skin Consultation")}
    >
      Book Now
    </Button>
  );
}
