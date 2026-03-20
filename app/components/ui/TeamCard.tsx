import Image from "next/image";

interface TeamCardProps {
  name: string;
  role: string;
  bio: string;
  image: string;
  initial: string;
}

export default function TeamCard({ name, role, bio, image, initial }: TeamCardProps) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm">
      <div className="relative mb-4 h-24 w-24 overflow-hidden rounded-[50%_50%_40%_40%] border-2 border-parchment-200">
        <Image src={image} alt={name} fill className="object-cover" sizes="96px" />
        <span className="absolute bottom-1 right-1 flex h-6 w-6 items-center justify-center rounded-full bg-terracotta-500 font-script text-xs text-white">
          {initial}
        </span>
      </div>
      <h3 className="font-display text-lg font-medium text-parchment-950">{name}</h3>
      <p className="text-[11px] font-bold uppercase tracking-[0.15em] text-terracotta-500">
        {role}
      </p>
      <p className="mt-3 text-sm leading-relaxed text-parchment-700">{bio}</p>
    </div>
  );
}
