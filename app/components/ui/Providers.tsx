"use client";

import { BookingModalProvider } from "@/app/hooks/useBookingModal";
import BookingModal from "./BookingModal";
import type { ReactNode } from "react";

export function Providers({ children }: { children: ReactNode }) {
  return (
    <BookingModalProvider>
      {children}
      <BookingModal />
    </BookingModalProvider>
  );
}
