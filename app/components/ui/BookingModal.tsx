"use client";

import { useEffect, useRef, useState } from "react";
import { useBookingModal } from "@/app/hooks/useBookingModal";
import { services } from "@/app/data/services";
import FormInput from "./FormInput";
import FormSelect from "./FormSelect";
import Button from "./Button";

export default function BookingModal() {
  const { isOpen, preselectedService, closeModal } = useBookingModal();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);
  const [submitted, setSubmitted] = useState(false);

  const serviceOptions = services.map((s) => ({
    value: s.name,
    label: `${s.name} — ${s.price}`,
  }));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      dialog.showModal();
      setSubmitted(false);
      requestAnimationFrame(() => firstInputRef.current?.focus());
    } else {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleCancel = (e: Event) => {
      e.preventDefault();
      closeModal();
    };
    dialog.addEventListener("cancel", handleCancel);
    return () => dialog.removeEventListener("cancel", handleCancel);
  }, [closeModal]);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <dialog
      ref={dialogRef}
      className="m-auto w-full max-w-lg rounded-2xl border-none bg-white p-0 shadow-2xl backdrop:bg-parchment-950/60 backdrop:backdrop-blur-sm"
      aria-label="Book an appointment"
    >
      <div className="p-8 md:p-10">
        {/* Header */}
        <div className="mb-8 flex items-start justify-between">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-500">
              Book an Appointment
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-parchment-950">
              {submitted ? "Thank You!" : "Reserve Your Visit"}
            </h2>
          </div>
          <button
            onClick={closeModal}
            className="flex h-8 w-8 items-center justify-center rounded-full text-parchment-500 transition-colors hover:bg-parchment-100 hover:text-parchment-950"
            aria-label="Close booking dialog"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 4l8 8M12 4l-8 8" />
            </svg>
          </button>
        </div>

        {submitted ? (
          <div className="text-center py-8">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-sage-100">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-sage-600">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="font-display text-xl font-medium text-parchment-950">
              We&apos;ve received your booking request!
            </p>
            <p className="mt-2 text-sm text-parchment-700">
              Our team will reach out within 24 hours to confirm your appointment.
            </p>
            <Button onClick={closeModal} variant="secondary" className="mt-6">
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <FormInput ref={firstInputRef} label="Full Name" placeholder="Your name" required />
            <FormInput label="Email" type="email" placeholder="you@example.com" required />
            <FormSelect
              label="Service"
              placeholder="Select a service"
              options={serviceOptions}
              defaultValue={preselectedService}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <FormInput label="Preferred Date" type="date" required />
              <FormInput label="Preferred Time" type="time" required />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="booking-notes"
                className="text-[11px] font-bold uppercase tracking-[0.15em] text-parchment-700"
              >
                Notes (Optional)
              </label>
              <textarea
                id="booking-notes"
                rows={3}
                placeholder="Any special requests or concerns..."
                className="w-full rounded-lg border border-parchment-300 bg-white px-4 py-3 font-body text-[15px] text-parchment-950 placeholder:text-parchment-500 transition-all duration-200 focus:border-terracotta-500 focus:shadow-[0_0_0_3px_var(--primitive-terracotta-100)] focus:outline-none"
              />
            </div>
            <Button type="submit" variant="primary" size="lg" className="mt-2 w-full">
              Request Appointment
            </Button>
          </form>
        )}
      </div>
    </dialog>
  );
}
