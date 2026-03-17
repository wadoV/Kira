import { cookies } from "next/headers";
import { saveRoleAction, setLanguageAction } from "@/app/onboarding/actions";
import { t, type KiraLocale } from "@/lib/i18n";

function getLocaleFromCookies(c: Awaited<ReturnType<typeof cookies>>): KiraLocale {
  const raw = c.get("kira_lang")?.value;
  if (raw === "es" || raw === "en") return raw as KiraLocale;
  return "pt";
}

export default async function RolePage() {
  const c = await cookies();
  const locale = getLocaleFromCookies(c);

  return (
    <div className="space-y-4">
      <header className="space-y-1">
        <p className="text-xs font-semibold uppercase tracking-wider kira-muted" suppressHydrationWarning>KIRA</p>
        <h1 className="text-2xl font-bold">Onboarding</h1>
        <p className="text-sm kira-muted">São Paulo • MVP</p>
      </header>

      <div className="kira-card p-4 space-y-3">
        <form action={setLanguageAction} className="flex items-center justify-between gap-3">
          <div className="text-sm font-semibold">{locale === "es" ? "Idioma" : locale === "en" ? "Language" : "Idioma"}</div>
          <div className="flex gap-2">
            <button
              name="lang"
              value="pt"
              className={`px-3 py-2 rounded-xl border text-sm font-semibold ${
                locale === "pt" ? "kira-primary border-transparent" : "bg-white border-slate-200"
              }`}
              type="submit"
              suppressHydrationWarning
            >
              PT
            </button>
            <button
              name="lang"
              value="es"
              className={`px-3 py-2 rounded-xl border text-sm font-semibold ${
                locale === "es" ? "kira-primary border-transparent" : "bg-white border-slate-200"
              }`}
              type="submit"
              suppressHydrationWarning
            >
              ES
            </button>
            <button
              name="lang"
              value="en"
              className={`px-3 py-2 rounded-xl border text-sm font-semibold ${
                locale === "en" ? "kira-primary border-transparent" : "bg-white border-slate-200"
              }`}
              type="submit"
              suppressHydrationWarning
            >
              EN
            </button>
          </div>
        </form>
      </div>

      <form action={saveRoleAction} className="kira-card p-4 space-y-3">
        <h2 className="text-lg font-bold">{locale === "es" ? "¿Cómo usarás KIRA?" : locale === "en" ? "How will you use KIRA?" : "Como você vai usar o KIRA?"}</h2>

        <div className="space-y-2">
          <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3">
            <input name="role" type="radio" value="owner" defaultChecked className="mt-1" />
            <div className="space-y-1">
              <div className="font-semibold">{locale === "es" ? "Mascota" : locale === "en" ? "Pet Owner" : "Tutor de Pet"}</div>
              <div className="text-sm kira-muted">
                {locale === "es" ? "Busco cuidado para mis mascotas." : locale === "en" ? "I am looking for pet care." : "Quero encontrar cuidadores para meus pets."}
              </div>
            </div>
          </label>

          <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3">
            <input name="role" type="radio" value="caregiver" className="mt-1" />
            <div className="space-y-1">
              <div className="font-semibold">{locale === "es" ? "Cuidador" : locale === "en" ? "Caregiver" : "Cuidador"}</div>
              <div className="text-sm kira-muted">
                {locale === "es" ? "Ofrezco servicios de cuidado." : locale === "en" ? "I offer pet care services." : "Quero oferecer serviços de cuidado."}
              </div>
            </div>
          </label>

          <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-3">
            <input name="role" type="radio" value="both" className="mt-1" />
            <div className="space-y-1">
              <div className="font-semibold">{locale === "es" ? "Ambos" : locale === "en" ? "Both" : "Ambos"}</div>
              <div className="text-sm kira-muted">
                {locale === "es" ? "Busco cuidado y también ofrezco." : locale === "en" ? "I need care and also offer it." : "Quero encontrar e também oferecer."}
              </div>
            </div>
          </label>
        </div>

        <button className="w-full rounded-xl kira-primary py-3 font-bold" type="submit">
          {t(locale, "common.continue")}
        </button>
      </form>
    </div>
  );
}

