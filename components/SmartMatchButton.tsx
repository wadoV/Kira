"use client";

import { useState } from "react";
import { getSmartMatch } from "@/app/actions/ai-matching";
import Link from "next/link";

export function SmartMatchButton({ pet, caregivers }: { pet: any; caregivers: any[] }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ bestMatchId?: string; reason?: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleMatch = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const res = await getSmartMatch(pet, caregivers);
      if (res.match) {
        setResult(res.match);
      } else {
        setError("Ocurrió un error al procesar el match.");
      }
    } catch (err) {
      setError("El cerebro local está descansando. Asegúrate de que Ollama esté corriendo");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full mt-2 flex flex-col gap-2">
      <button
        onClick={handleMatch}
        disabled={loading}
        className="w-full rounded-full font-bold transition-opacity hover:opacity-90 flex items-center justify-center gap-2 p-2 text-sm disabled:opacity-50"
        style={{
          background: "var(--kira-orange)",
          color: "white",
          minHeight: "2.75rem",
        }}
      >
        {loading ? (
          <>✨ Ollama está analizando perfiles...</>
        ) : (
          <>✨ Buscar Match Inteligente</>
        )}
      </button>

      {error && (
        <p className="text-xs text-red-500 text-center font-medium leading-tight">
          {error}
        </p>
      )}

      {result && result.reason && (
        <div
          className="p-3 rounded-xl text-xs flex flex-col gap-3"
          style={{ background: "#FFF7ED", border: "1px solid var(--kira-orange)" }}
        >
          <div className="flex flex-col gap-1">
            <p className="font-bold text-[#EA580C]">¡Match Inteligente!</p>
            <p style={{ color: "var(--kira-ink)" }}>{result.reason}</p>
          </div>
          
          {result.bestMatchId && (
            <Link 
              href={`/caregiver/${result.bestMatchId}`}
              className="flex items-center justify-center font-bold text-white transition-opacity hover:opacity-90 rounded-lg"
              style={{ background: "var(--kira-orange)", minHeight: "2.5rem" }}
            >
              Ver Perfil del Cuidador
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
