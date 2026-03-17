import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";

export default async function CaregiverProfilePage({ params }: { params: Promise<{ id: string }> }) {
  // En Next.js 15, params es una promesa
  const resolvedParams = await params;
  
  const caregiver = await prisma.user.findUnique({
    where: { id: resolvedParams.id },
    select: {
      name: true,
      bio: true,
      city: true,
      neighborhood: true,
      specialties: true,
      isCaregiver: true
    }
  });

  if (!caregiver || !caregiver.isCaregiver) {
    notFound();
  }

  return (
    <main className="min-h-screen pb-12" style={{ background: "var(--kira-bg)" }} suppressHydrationWarning>
      <div className="mb-4 pt-2">
        <Link 
          href="/feed" 
          className="text-sm font-bold flex items-center gap-2 mb-2" 
          style={{ color: "var(--kira-orange)" }}
        >
          ← Volver al Feed
        </Link>
      </div>

      <article className="kira-card p-6 border border-orange-100 shadow-sm bg-white rounded-2xl">
        <header className="flex flex-col items-center text-center gap-3 mb-6">
          <div 
            className="w-24 h-24 rounded-full flex items-center justify-center text-4xl bg-orange-50 shadow-inner"
            style={{ border: "4px solid var(--kira-orange)" }}
          >
            👤
          </div>
          <div>
            <h1 className="text-2xl font-black" suppressHydrationWarning>
              {caregiver.name || "Cuidador Anónimo"}
            </h1>
            <p className="text-sm mt-1 font-medium kira-muted flex items-center justify-center gap-1" suppressHydrationWarning>
              📍 {caregiver.city}, {caregiver.neighborhood}
            </p>
          </div>
        </header>

        <section className="space-y-5">
          <div>
            <h2 className="text-xs uppercase font-bold tracking-wider mb-2" style={{ color: "var(--kira-orange)" }} suppressHydrationWarning>Sobre mí</h2>
            <p className="text-sm leading-relaxed font-medium" style={{ color: "var(--kira-ink)" }}>
              {caregiver.bio || "Este cuidador aún no ha añadido una biografía, pero estamos seguros de que ama a los animales."}
            </p>
          </div>

          <div>
            <h2 className="text-xs uppercase font-bold tracking-wider mb-2" style={{ color: "var(--kira-orange)" }} suppressHydrationWarning>Especialidades</h2>
            {caregiver.specialties && caregiver.specialties.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {caregiver.specialties.map((spec, index) => (
                  <span 
                    key={index}
                    className="px-3 py-1 text-xs font-bold rounded-full bg-orange-50 border border-orange-200"
                    style={{ color: "var(--kira-orange)" }}
                  >
                    {spec}
                  </span>
                ))}
              </div>
            ) : (
              <p className="text-sm font-medium kira-muted">Sin especialidades listadas.</p>
            )}
          </div>
        </section>
        
        <div className="mt-8 pt-6 border-t border-slate-100">
          <button 
            className="w-full flex items-center justify-center font-bold text-white rounded-xl transition-opacity hover:opacity-90 active:scale-[0.98]"
            style={{ background: "var(--kira-orange)", minHeight: "3rem" }}
          >
            Contactar Cuidador
          </button>
        </div>
      </article>
    </main>
  );
}
