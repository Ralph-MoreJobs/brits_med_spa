import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-parchment-950 px-6 pt-16 pb-8 md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand column */}
          <div>
            <Link href="/" className="font-script text-3xl text-parchment-100">
              Tiny Beauty &amp; Wellness
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-parchment-500">
              Luxury skincare, injectables, and wellness treatments in the heart
              of Ontario. Where beauty meets serenity.
            </p>
            <p className="mt-4 text-xs text-parchment-600">
              Ontario, Canada
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-parchment-400">
              Quick Links
            </h3>
            <ul className="mt-4 flex flex-col gap-3">
              {[
                { href: "/", label: "Home" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-parchment-500 transition-colors duration-200 hover:text-parchment-100"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.15em] text-parchment-400">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-sm text-parchment-500">
              <li>info@tinybeautywellness.com</li>
              <li>(905) 555-0123</li>
              <li>Mon – Sat: 9:00 AM – 7:00 PM</li>
              <li>Sun: 11:00 AM – 5:00 PM</li>
            </ul>
            <div className="mt-6 flex gap-4">
              {["Instagram", "Facebook", "TikTok"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-xs font-bold uppercase tracking-[0.12em] text-parchment-600 transition-colors duration-200 hover:text-terracotta-400"
                  aria-label={`Follow us on ${social}`}
                >
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-parchment-800 pt-6 text-center">
          <p className="text-xs text-parchment-600">
            &copy; 2026 Tiny Beauty &amp; Wellness. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
