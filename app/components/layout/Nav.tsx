"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useBookingModal } from "@/app/hooks/useBookingModal";
import Button from "../ui/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
];

export default function Nav() {
  const pathname = usePathname();
  const { openModal } = useBookingModal();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav
      className="sticky top-0 z-[300] flex h-16 items-center bg-parchment-950 px-6 md:h-20 md:px-10"
      role="navigation"
      aria-label="Main navigation"
    >
      {/* Skip link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-terracotta-500 focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>

      {/* Logo */}
      <Link href="/" className="font-script text-[2rem] text-parchment-100">
        Tiny Beauty &amp; Wellness
      </Link>

      {/* Desktop links */}
      <div className="ml-auto hidden items-center gap-8 md:flex">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`text-[11px] font-bold uppercase tracking-[0.15em] transition-colors duration-200 ${
              pathname === link.href
                ? "text-terracotta-300"
                : "text-parchment-400 hover:text-parchment-100"
            }`}
            aria-current={pathname === link.href ? "page" : undefined}
          >
            {link.label}
          </Link>
        ))}
        <Button
          variant="accent-outline"
          size="sm"
          onClick={() => openModal()}
        >
          Book Now
        </Button>
      </div>

      {/* Mobile hamburger */}
      <button
        className="ml-auto flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-expanded={mobileOpen}
        aria-label="Toggle navigation menu"
      >
        <span
          className={`h-0.5 w-6 bg-parchment-100 transition-transform duration-300 ${
            mobileOpen ? "translate-y-2 rotate-45" : ""
          }`}
        />
        <span
          className={`h-0.5 w-6 bg-parchment-100 transition-opacity duration-300 ${
            mobileOpen ? "opacity-0" : ""
          }`}
        />
        <span
          className={`h-0.5 w-6 bg-parchment-100 transition-transform duration-300 ${
            mobileOpen ? "-translate-y-2 -rotate-45" : ""
          }`}
        />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 top-16 z-[299] flex flex-col items-center gap-8 bg-parchment-950 pt-16 md:hidden">
          {links.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`text-[14px] font-bold uppercase tracking-[0.15em] transition-colors duration-200 ${
                pathname === link.href
                  ? "text-terracotta-300"
                  : "text-parchment-400 hover:text-parchment-100"
              }`}
              style={{
                animation: `fadeUp 400ms var(--ease-luxury) ${i * 80}ms both`,
              }}
              aria-current={pathname === link.href ? "page" : undefined}
            >
              {link.label}
            </Link>
          ))}
          <Button
            variant="accent-outline"
            size="md"
            onClick={() => {
              setMobileOpen(false);
              openModal();
            }}
            style={{
              animation: `fadeUp 400ms var(--ease-luxury) ${links.length * 80}ms both`,
            }}
          >
            Book Now
          </Button>
        </div>
      )}
    </nav>
  );
}
