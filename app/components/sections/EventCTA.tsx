"use client";

import { useBookingModal } from "@/app/hooks/useBookingModal";
import Button from "../ui/Button";

export default function EventCTA({ label }: { label: string }) {
  const { openModal } = useBookingModal();

  return (
    <Button variant="accent-outline" size="sm" onClick={() => openModal()}>
      {label}
    </Button>
  );
}
