import { prisma } from "@/lib/prisma";
import { PetCard } from "@/components/PetCard";
import Link from "next/link";

export const metadata = {
  title: "Feed | KIRA",
  description: "Mascotas registradas en KIRA São Paulo",
};

export default async function FeedPage() {
  const pets = await prisma.pet.findMany({
    orderBy: { createdAt: "desc" },
    take: 20,
  });

  // Obtenemos a los cuidadores disponibles para pasárselos a Ollama
  const caregivers = await prisma.user.findMany({
    where: { isCaregiver: true },
    select: { 
      id: true, 
      name: true, 
      city: true, 
      neighborhood: true, 
      bio: true, 
      specialties: true 
    },
    take: 50,
  });

  return (
    <main className="min-h-screen pb-12" style={{ background: "var(--kira-bg)" }}>
      {/* Header */}
      <header className="mb-6">
        <h1
          className="text-2xl font-black tracking-tight"
          style={{ color: "var(--kira-orange)" }}
        >
          🐾 KIRA Feed
        </h1>
        <p className="mt-1 text-sm" style={{ color: "var(--kira-muted)" }}>
          Mascotas buscando amigos en São Paulo
        </p>
      </header>

      {/* Grid responsive: 1 col → 2 → 3 → 4 */}
      {pets.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-orange-200 bg-orange-50 p-8 text-center shadow-sm">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white text-3xl shadow-sm">
            🐾
          </div>
          <h2 className="mt-4 text-lg font-bold" style={{ color: "var(--kira-orange)" }}>
            El barrio está tranquilo
          </h2>
          <p className="mt-2 text-sm" style={{ color: "var(--kira-muted)" }}>
            Sé el primero en unir a tu mascota a la comunidad KIRA en São Paulo.
          </p>
          <Link
            href="/onboarding/pet-profile"
            className="mt-6 flex h-11 items-center justify-center rounded-full px-6 font-bold text-white transition-opacity hover:opacity-90 active:scale-[0.98]"
            style={{ background: "var(--kira-orange)", minHeight: "2.75rem" }}
          >
            Registrar la primera mascota
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 ss:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {pets.map((pet) => (
            <PetCard key={pet.id} pet={pet} caregivers={caregivers} />
          ))}
        </div>
      )}
    </main>
  );
}