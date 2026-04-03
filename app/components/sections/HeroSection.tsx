import Image from "next/image";
import HeroButtons from "./HeroButtons";

interface HeroSectionProps {
  image: string;
  eyebrow: string;
  title: string;
  titleItalic?: string;
  script?: string;
  body?: string;
  showButtons?: boolean;
  compact?: boolean;
}

export default function HeroSection({
  image,
  eyebrow,
  title,
  titleItalic,
  script,
  body,
  showButtons = true,
  compact = false,
}: HeroSectionProps) {
  return (
    <section
      className={`relative flex items-center overflow-hidden bg-parchment-950 ${
        compact ? "min-h-[55vh] md:min-h-[40vh]" : "min-h-[75vh] md:min-h-[70vh]"
      }`}
      id="main-content"
    >
      {/* Background image */}
      <Image
        src={image}
        alt=""
        fill
        className="object-cover object-[center_top] opacity-45"
        priority
        sizes="100vw"
      />

      {/* Atmospheric glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 80% 20%, rgba(176,90,56,0.15) 0%, transparent 60%), radial-gradient(ellipse at 20% 80%, rgba(74,107,68,0.1) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 md:px-10">
        <div className="max-w-[520px]">
          <p
            className="text-[10px] font-bold uppercase tracking-[0.2em] text-terracotta-300"
            style={{ animation: "fadeUp 800ms var(--ease-luxury) 0ms both" }}
          >
            {eyebrow}
          </p>
          <h1
            className="mt-4 font-display text-4xl font-light leading-tight text-parchment-100 md:text-5xl lg:text-6xl"
            style={{ animation: "fadeUp 800ms var(--ease-luxury) 100ms both" }}
          >
            {title}
            {titleItalic && <em className="font-light"> {titleItalic}</em>}
          </h1>
          {script && (
            <p
              className="mt-3 font-script text-2xl text-parchment-400 md:text-3xl"
              style={{ animation: "fadeUp 800ms var(--ease-luxury) 200ms both" }}
            >
              {script}
            </p>
          )}
          {body && (
            <p
              className="mt-5 max-w-[44ch] text-base leading-relaxed text-parchment-500 md:text-lg"
              style={{ animation: "fadeUp 800ms var(--ease-luxury) 300ms both" }}
            >
              {body}
            </p>
          )}
          {showButtons && (
            <div
              className="mt-8 flex flex-wrap gap-4"
              style={{ animation: "fadeUp 800ms var(--ease-luxury) 400ms both" }}
            >
              <HeroButtons />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
