import type { Pet } from "@prisma/client";
import { SmartMatchButton } from "./SmartMatchButton";

const SPECIES_EMOJI: Record<string, string> = {
  dog: "🐶",
  cat: "🐱",
  other: "🐾",
};

const SIZE_LABEL: Record<string, string> = {
  XS: "Mini",
  S: "Pequeño",
  M: "Mediano",
  L: "Grande",
  XL: "Gigante",
};

const AGE_LABEL: Record<string, string> = {
  puppy: "Cachorro",
  young: "Joven",
  adult: "Adulto",
  senior: "Senior",
};

export function PetCard({ pet, caregivers = [] }: { pet: Pet; caregivers?: any[] }) {
  const emoji = SPECIES_EMOJI[pet.species] ?? "🐾";

  return (
    <article
      className="kira-card flex flex-col items-center p-4 gap-4 transition-shadow hover:shadow-md h-full justify-between"
      style={{ borderTop: "0.25rem solid var(--kira-orange)" }}
    >
      <div className="flex flex-col items-center gap-4 w-full">
        {/* Avatar circular moderno */}
        <div
          className="flex h-16 w-16 items-center justify-center rounded-full text-3xl select-none"
          style={{ background: "#FFF7ED" }}
          aria-hidden="true"
        >
          {emoji}
        </div>

        {/* Info */}
        <div className="text-center w-full">
          <h3
            className="font-bold truncate text-base leading-tight"
            style={{ color: "var(--kira-ink)" }}
          >
            {pet.name}
          </h3>
          <p
            className="text-xs truncate mt-1"
            style={{ color: "var(--kira-muted)" }}
          >
            {pet.breed || "SRD"}
          </p>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap justify-center gap-2 w-full">
          {pet.ageGroup && (
            <span
              className="rounded-full px-3 py-1 text-xs font-semibold"
              style={{ background: "#FFF7ED", color: "#EA580C" }}
            >
              {AGE_LABEL[pet.ageGroup] ?? pet.ageGroup}
            </span>
          )}
          {pet.size && (
            <span
              className="rounded-full border px-3 py-1 text-xs font-semibold"
              style={{
                borderColor: "var(--kira-border)",
                color: "var(--kira-muted)",
              }}
            >
              {SIZE_LABEL[pet.size] ?? pet.size}
            </span>
          )}
        </div>
      </div>

      {/* Botón CTA Inteligente Ollama con área mínima de 44px (2.75rem) */}
      <SmartMatchButton pet={pet} caregivers={caregivers} />
    </article>
  );
}