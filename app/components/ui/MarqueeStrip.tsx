const items = [
  "Facials",
  "Injectables",
  "Body Contouring",
  "Skin Rejuvenation",
  "Wellness",
  "HydraFacial",
  "Botox",
  "Microneedling",
  "CoolSculpting",
  "Chemical Peels",
];

function MarqueeContent() {
  return (
    <>
      {items.map((item, i) => (
        <span key={i} className="flex shrink-0 items-center gap-6 whitespace-nowrap">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-parchment-500">
            {item}
          </span>
          <span className="text-terracotta-400" aria-hidden="true">
            ✦
          </span>
        </span>
      ))}
    </>
  );
}

export default function MarqueeStrip() {
  return (
    <div
      className="flex h-12 items-center overflow-hidden bg-parchment-950"
      aria-hidden="true"
    >
      <div className="marquee-track">
        <MarqueeContent />
        <MarqueeContent />
      </div>
    </div>
  );
}
