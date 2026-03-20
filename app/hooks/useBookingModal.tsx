"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";

interface BookingModalContextValue {
  isOpen: boolean;
  preselectedService: string;
  openModal: (serviceName?: string) => void;
  closeModal: () => void;
}

const BookingModalContext = createContext<BookingModalContextValue | null>(null);

export function BookingModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("");

  const openModal = useCallback((serviceName?: string) => {
    setPreselectedService(serviceName ?? "");
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setPreselectedService("");
  }, []);

  return (
    <BookingModalContext.Provider value={{ isOpen, preselectedService, openModal, closeModal }}>
      {children}
    </BookingModalContext.Provider>
  );
}

export function useBookingModal() {
  const ctx = useContext(BookingModalContext);
  if (!ctx) {
    throw new Error("useBookingModal must be used within a BookingModalProvider");
  }
  return ctx;
}
