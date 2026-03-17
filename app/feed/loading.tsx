// app/feed/loading.tsx
export default function FeedLoading() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      {/* Título de carga */}
      <div className="mb-6 h-8 w-40 animate-pulse rounded-lg bg-orange-200" />
      
      {/* Grid de esqueletos de tarjetas */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-44 animate-pulse rounded-2xl border border-slate-100 bg-white shadow-sm"
            style={{ borderTop: "4px solid #FED7AA" }} // Naranja claro para el pulso
          >
            <div className="mx-auto mt-4 h-16 w-16 rounded-full bg-slate-100" />
            <div className="mx-auto mt-4 h-4 w-20 rounded bg-slate-100" />
            <div className="mx-auto mt-2 h-3 w-12 rounded bg-slate-50" />
          </div>
        ))}
      </div>
    </div>
  );
}