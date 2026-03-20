"use client";

import { useBookingModal } from "@/app/hooks/useBookingModal";
import Button from "../ui/Button";

export default function ServiceBookButton({ serviceName }: { serviceName: string }) {
  const { openModal } = useBookingModal();

  return (
    <Button
      variant="accent-outline"
      size="sm"
      onClick={() => openModal(serviceName)}
    >
      Book Now
    </Button>
  );
}
