import Link from "next/link";
import { cookies } from "next/headers";
import type { KiraLocale } from "@/src/lib/i18n";

function getLocaleFromCookies(c: Awaited<ReturnType<typeof cookies>>): KiraLocale {
  const raw = c.get("kira_lang")?.value;
  return raw === "es" ? "es" : "pt";
}

export default async function SuccessPage() {
  const c = await cookies();
  const locale = getLocaleFromCookies(c);

  return (
    <div className="kira-card p-6 space-y-3 text-center">
      <div className="mx-auto h-12 w-12 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 font-black">
        ✓
      </div>
      <h1 className="text-2xl font-bold">{locale === "es" ? "¡Listo!" : "Pronto!"}</h1>
      <p className="text-sm kira-muted">
        {locale === "es"
          ? "Tu mascota ya tiene perfil. Próximo paso: buscar cuidadores."
          : "Seu pet já tem perfil. Próximo passo: encontrar cuidadores."}
      </p>
      <Link className="inline-flex w-full justify-center rounded-xl kira-primary py-3 font-bold" href="/onboarding/role">
        {locale === "es" ? "Volver al inicio" : "Voltar ao início"}
      </Link>
    </div>
  );
}

