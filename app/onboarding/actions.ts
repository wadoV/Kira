"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const COOKIE_USER_ID = "kira_user_id";
const COOKIE_LANG = "kira_lang";

async function ensureUser() {
  const store = await cookies();
  let userId = store.get(COOKIE_USER_ID)?.value;
  const lang = store.get(COOKIE_LANG)?.value;

  if (!userId) {
    const user = await prisma.user.create({
      data: {
        city: "São Paulo",
        language: lang === "es" ? "es" : lang === "en" ? "en" : "pt",
      },
      select: { id: true },
    });
    userId = user.id;
    store.set(COOKIE_USER_ID, userId, { httpOnly: true, sameSite: "lax", path: "/" });
  }

  return { userId };
}

export async function setLanguageAction(formData: FormData) {
  const schema = z.object({ lang: z.enum(["es", "pt", "en"]) });
  const parsed = schema.parse({ lang: formData.get("lang") });
  const store = await cookies();
  store.set(COOKIE_LANG, parsed.lang, { httpOnly: true, sameSite: "lax", path: "/" });
}

export async function saveRoleAction(formData: FormData) {
  const schema = z.object({
    role: z.enum(["owner", "caregiver", "both"]),
  });
  const parsed = schema.parse({ role: formData.get("role") });
  const { userId } = await ensureUser();

  // US-01: re-sincroniza idioma en DB cada vez que se guarda el rol,
  // por si el usuario cambió de idioma después de haberse creado.
  const store = await cookies();
  const lang = store.get(COOKIE_LANG)?.value ?? "pt";

  const isOwner = parsed.role === "owner" || parsed.role === "both";
  const isCaregiver = parsed.role === "caregiver" || parsed.role === "both";

  await prisma.user.update({
    where: { id: userId },
    data: { isOwner, isCaregiver, language: lang === "es" ? "es" : lang === "en" ? "en" : "pt" },
  });

  redirect("/onboarding/pet-profile");
}

export async function savePetWizardAction(formData: FormData) {
  const { userId } = await ensureUser();

  const schema = z.object({
    name: z.string().min(1),
    species: z.enum(["dog", "cat", "other"]),
    breed: z.string().optional().transform((v) => (v?.trim() ? v.trim() : undefined)),
    ageGroup: z.enum(["puppy", "young", "adult", "senior"]).optional(),
    size: z.enum(["XS", "S", "M", "L", "XL"]).optional(),
    behaviorTags: z.string().optional(),
    behaviorNotes: z.string().optional().transform((v) => (v?.trim() ? v.trim() : undefined)),
    healthNotes: z.string().optional().transform((v) => (v?.trim() ? v.trim() : undefined)),
    vetName: z.string().optional().transform((v) => (v?.trim() ? v.trim() : undefined)),
    vetPhone: z.string().optional().transform((v) => (v?.trim() ? v.trim() : undefined)),
  });

  const parsed = schema.parse({
    name: formData.get("name"),
    species: formData.get("species"),
    breed: formData.get("breed") ?? undefined,
    ageGroup: formData.get("ageGroup") ?? undefined,
    size: formData.get("size") ?? undefined,
    behaviorTags: formData.get("behaviorTags") ?? undefined,
    behaviorNotes: formData.get("behaviorNotes") ?? undefined,
    healthNotes: formData.get("healthNotes") ?? undefined,
    vetName: formData.get("vetName") ?? undefined,
    vetPhone: formData.get("vetPhone") ?? undefined,
  });

  const tags = parsed.behaviorTags
    ? parsed.behaviorTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  await prisma.pet.create({
    data: {
      ownerId: userId,
      name: parsed.name,
      species: parsed.species,
      breed: parsed.breed,
      ageGroup: parsed.ageGroup,
      size: parsed.size,
      behaviorTags: tags,
      behaviorNotes: parsed.behaviorNotes,
      healthNotes: parsed.healthNotes,
      vetName: parsed.vetName,
      vetPhone: parsed.vetPhone,
    },
    select: { id: true },
  });

  redirect("/onboarding/success");
}
