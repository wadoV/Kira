import { cookies } from "next/headers";
import { savePetWizardAction } from "@/app/onboarding/actions";
import { t, type KiraLocale } from "@/lib/i18n";
import { PetWizard } from "@/components/PetWizard";

function getLocaleFromCookies(c: Awaited<ReturnType<typeof cookies>>): KiraLocale {
  const raw = c.get("kira_lang")?.value;
  if (raw === "es" || raw === "en") return raw as KiraLocale;
  return "pt";
}

export default async function PetProfilePage() {
  const c = await cookies();
  const locale = getLocaleFromCookies(c);

  const copy = {
    header: t(locale, "pet_wizard.header_tell_us"),
    step1of4: t(locale, "pet_wizard.step_1_of_4"),
    photoTitle: t(locale, "pet_wizard.photo_title"),
    photoHelp: t(locale, "pet_wizard.photo_help"),
    uploadPhoto: t(locale, "pet_wizard.btn_upload_photo"),
    nameLabel: t(locale, "pet_wizard.pet_name_label"),
    namePlaceholder: t(locale, "pet_wizard.pet_name_placeholder"),
    nameHelper: t(locale, "pet_wizard.pet_name_helper"),
    speciesLabel: t(locale, "pet_wizard.species_label"),
    speciesDog: t(locale, "pet_wizard.species_dog"),
    speciesCat: t(locale, "pet_wizard.species_cat"),
    speciesOther: t(locale, "pet_wizard.species_other"),
    breedLabel: t(locale, "pet_wizard.breed_label"),
    breedPlaceholder: t(locale, "pet_wizard.breed_placeholder"),
    breedHelper: t(locale, "pet_wizard.breed_helper"),
    ageSizeQuestion: t(locale, "pet_wizard.age_size_question"),
    ageLabel: t(locale, "pet_wizard.age_label"),
    agePuppy: t(locale, "pet_wizard.age_puppy"),
    ageYoung: t(locale, "pet_wizard.age_young"),
    ageAdult: t(locale, "pet_wizard.age_adult"),
    ageSenior: t(locale, "pet_wizard.age_senior"),
    sizeLabel: t(locale, "pet_wizard.size_label"),
    sizeHint: t(locale, "pet_wizard.size_hint"),
    sizeXS: t(locale, "pet_wizard.size_xs"),
    sizeS: t(locale, "pet_wizard.size_s"),
    sizeM: t(locale, "pet_wizard.size_m"),
    sizeL: t(locale, "pet_wizard.size_l"),
    sizeXL: t(locale, "pet_wizard.size_xl"),
    behaviorTitle: t(locale, "pet_wizard.behavior_title"),
    behaviorHelper: t(locale, "pet_wizard.behavior_helper"),
    behaviorNotesLabel: t(locale, "pet_wizard.behavior_notes_label") !== "pet_wizard.behavior_notes_label" ? t(locale, "pet_wizard.behavior_notes_label") : (locale === "es" ? "Notas de comportamiento" : locale === "en" ? "Behavior notes" : "Notas de comportamento"),
    behaviorNotesPlaceholder: t(locale, "pet_wizard.behavior_notes_placeholder") !== "pet_wizard.behavior_notes_placeholder" ? t(locale, "pet_wizard.behavior_notes_placeholder") : (locale === "es" ? "Cuéntanos más sobre su personalidad..." : locale === "en" ? "Tell us more about their personality..." : "Conte-nos mais sobre a personalidade..."),
    healthTitle: t(locale, "pet_wizard.health_title") !== "pet_wizard.health_title" ? t(locale, "pet_wizard.health_title") : (locale === "es" ? "Salud" : locale === "en" ? "Health" : "Saúde"),
    healthNotesLabel: t(locale, "pet_wizard.health_notes_label") !== "pet_wizard.health_notes_label" ? t(locale, "pet_wizard.health_notes_label") : (locale === "es" ? "Notas de salud" : locale === "en" ? "Health notes" : "Notas de saúde"),
    healthNotesPlaceholder: t(locale, "pet_wizard.health_notes_placeholder") !== "pet_wizard.health_notes_placeholder" ? t(locale, "pet_wizard.health_notes_placeholder") : (locale === "es" ? "Alergias, medicamentos..." : locale === "en" ? "Allergies, medications..." : "Alergias, medicamentos..."),
    vetContactLabel: t(locale, "pet_wizard.vet_contact_label") !== "pet_wizard.vet_contact_label" ? t(locale, "pet_wizard.vet_contact_label") : (locale === "es" ? "Contacto veterinario" : locale === "en" ? "Vet Contact" : "Contato veterinário"),
    vetNamePlaceholder: t(locale, "pet_wizard.vet_name_placeholder") !== "pet_wizard.vet_name_placeholder" ? t(locale, "pet_wizard.vet_name_placeholder") : (locale === "es" ? "Nombre del veterinario" : locale === "en" ? "Vet name" : "Nome do veterinário"),
    vetPhonePlaceholder: t(locale, "pet_wizard.vet_phone_placeholder") !== "pet_wizard.vet_phone_placeholder" ? t(locale, "pet_wizard.vet_phone_placeholder") : (locale === "es" ? "Número de teléfono" : locale === "en" ? "Phone number" : "Número de telefone"),
    back: t(locale, "common.back") !== "common.back" ? t(locale, "common.back") : (locale === "es" ? "Atrás" : locale === "en" ? "Back" : "Voltar"),
    next: t(locale, "common.next") !== "common.next" ? t(locale, "common.next") : (locale === "es" ? "Siguiente" : locale === "en" ? "Next" : "Próximo"),
    savePet: t(locale, "pet_wizard.cta_save_pet") !== "pet_wizard.cta_save_pet" ? t(locale, "pet_wizard.cta_save_pet") : (locale === "es" ? "Guardar mascota" : locale === "en" ? "Save pet" : "Salvar pet"),
  };

  return (
    <div className="space-y-4">
      <PetWizard copy={copy} onSubmitAction={savePetWizardAction} />
    </div>
  );
}

