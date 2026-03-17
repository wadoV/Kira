"use client";

import { useMemo, useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import clsx from "clsx";

const petWizardSchema = z.object({
  name: z.string().min(1, "Required"),
  species: z.enum(["dog", "cat", "other"]),
  breed: z.string().optional(),
  ageGroup: z.enum(["puppy", "young", "adult", "senior"]).optional(),
  size: z.enum(["XS", "S", "M", "L", "XL"]).optional(),
  behaviorTags: z.array(z.string()).optional(),
  behaviorNotes: z.string().optional(),
  healthNotes: z.string().optional(),
  vetName: z.string().optional(),
  vetPhone: z.string().optional(),
});

export type PetWizardValues = z.infer<typeof petWizardSchema>;

type Copy = {
  header: string;
  step1of4: string;
  photoTitle: string;
  photoHelp: string;
  uploadPhoto: string;
  nameLabel: string;
  namePlaceholder: string;
  nameHelper: string;
  speciesLabel: string;
  speciesDog: string;
  speciesCat: string;
  speciesOther: string;
  breedLabel: string;
  breedPlaceholder: string;
  breedHelper: string;
  ageSizeQuestion: string;
  ageLabel: string;
  agePuppy: string;
  ageYoung: string;
  ageAdult: string;
  ageSenior: string;
  sizeLabel: string;
  sizeHint: string;
  sizeXS: string;
  sizeS: string;
  sizeM: string;
  sizeL: string;
  sizeXL: string;
  behaviorTitle: string;
  behaviorHelper: string;
  behaviorNotesLabel: string;
  behaviorNotesPlaceholder: string;
  healthTitle: string;
  healthNotesLabel: string;
  healthNotesPlaceholder: string;
  vetContactLabel: string;
  vetNamePlaceholder: string;
  vetPhonePlaceholder: string;
  back: string;
  next: string;
  savePet: string;
};

export function PetWizard({
  copy,
  onSubmitAction,
}: {
  copy: Copy;
  onSubmitAction: (formData: FormData) => void;
}) {
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [isPending, startTransition] = useTransition();

  const {
    register,
    setValue,
    getValues,
    watch,
    formState: { errors },
    handleSubmit,
  } = useForm<PetWizardValues>({
    resolver: zodResolver(petWizardSchema),
    defaultValues: {
      species: "dog",
      behaviorTags: [],
    },
    mode: "onChange",
  });

  const selectedTags = watch("behaviorTags") ?? [];

  const tags = useMemo(
    () => [
      { id: "friendly", label: "Amigable" },
      { id: "nervous", label: "Nervioso" },
      { id: "active", label: "Activo" },
      { id: "independent", label: "Independiente" },
      { id: "calm", label: "Tranquilo" },
      { id: "protective", label: "Protector" },
      { id: "playful", label: "Juguetón" },
      { id: "fearful", label: "Miedoso" },
    ],
    [],
  );

  function toggleTag(id: string) {
    const current = getValues("behaviorTags") ?? [];
    const next = current.includes(id) ? current.filter((t) => t !== id) : [...current, id];
    setValue("behaviorTags", next, { shouldValidate: false });
  }

  function nextStep() {
    setStep((s) => (s < 5 ? ((s + 1) as any) : s));
  }

  function prevStep() {
    setStep((s) => (s > 1 ? ((s - 1) as any) : s));
  }

  const onSubmit = handleSubmit((values) => {
    const fd = new FormData();
    fd.set("name", values.name);
    fd.set("species", values.species);
    if (values.breed) fd.set("breed", values.breed);
    if (values.ageGroup) fd.set("ageGroup", values.ageGroup);
    if (values.size) fd.set("size", values.size);
    if (values.behaviorTags?.length) fd.set("behaviorTags", values.behaviorTags.join(","));
    if (values.behaviorNotes) fd.set("behaviorNotes", values.behaviorNotes);
    if (values.healthNotes) fd.set("healthNotes", values.healthNotes);
    if (values.vetName) fd.set("vetName", values.vetName);
    if (values.vetPhone) fd.set("vetPhone", values.vetPhone);

    startTransition(() => onSubmitAction(fd));
  });

  return (
    <div className="kira-card p-4 overflow-hidden">
      <div className="space-y-1">
        <h1 className="text-xl font-bold">{copy.header}</h1>
        <p className="text-sm kira-muted">{step === 1 ? copy.step1of4 : `Paso ${step} de 5`}</p>
      </div>

      <form onSubmit={onSubmit} className="mt-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -12 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {step === 1 && (
              <>
                <div className="rounded-xl border border-dashed border-orange-300 bg-orange-50 p-4 text-center">
                  <div className="text-base font-bold">{copy.photoTitle}</div>
                  <div className="text-sm kira-muted">{copy.photoHelp}</div>
                  <button
                    type="button"
                    className="mt-3 inline-flex items-center justify-center rounded-lg border border-orange-200 bg-white px-4 py-2 text-sm font-bold text-orange-600"
                    onClick={() => {
                      // MVP: storage not wired yet
                      alert("MVP: subida de foto se conecta en fase 2.");
                    }}
                  >
                    {copy.uploadPhoto}
                  </button>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold">{copy.nameLabel}</label>
                  <input className="kira-input w-full" placeholder={copy.namePlaceholder} {...register("name")} />
                  <p className="text-xs kira-muted">{copy.nameHelper}</p>
                  {errors.name?.message && <p className="text-xs text-red-600">Nombre requerido</p>}
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="space-y-2">
                  <div className="text-sm font-semibold">{copy.speciesLabel}</div>
                  <div className="space-y-2">
                    {[
                      { value: "dog", label: copy.speciesDog },
                      { value: "cat", label: copy.speciesCat },
                      { value: "other", label: copy.speciesOther },
                    ].map((opt) => (
                      <label key={opt.value} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-3">
                        <input type="radio" value={opt.value} {...register("species")} />
                        <span className="font-semibold">{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold">{copy.breedLabel}</label>
                  <input className="kira-input w-full" placeholder={copy.breedPlaceholder} {...register("breed")} />
                  <p className="text-xs kira-muted">{copy.breedHelper}</p>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div className="text-base font-bold">{copy.ageSizeQuestion}</div>
                <div className="space-y-2">
                  <div className="text-sm font-semibold">{copy.ageLabel}</div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { value: "puppy", label: copy.agePuppy },
                      { value: "young", label: copy.ageYoung },
                      { value: "adult", label: copy.ageAdult },
                      { value: "senior", label: copy.ageSenior },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={clsx(
                          "rounded-xl border px-3 py-3 text-sm font-bold",
                          watch("ageGroup") === opt.value ? "kira-primary border-transparent" : "bg-white border-slate-200",
                        )}
                        onClick={() => setValue("ageGroup", opt.value as any, { shouldValidate: false })}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="text-sm font-semibold">{copy.sizeLabel}</div>
                    <div className="text-xs kira-muted">{copy.sizeHint}</div>
                  </div>
                  <div className="space-y-2">
                    {[
                      { value: "XS", label: copy.sizeXS },
                      { value: "S", label: copy.sizeS },
                      { value: "M", label: copy.sizeM },
                      { value: "L", label: copy.sizeL },
                      { value: "XL", label: copy.sizeXL },
                    ].map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        className={clsx(
                          "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left",
                          watch("size") === opt.value ? "border-orange-300 bg-orange-50" : "border-slate-200 bg-white",
                        )}
                        onClick={() => setValue("size", opt.value as any, { shouldValidate: false })}
                      >
                        <span className="font-bold">{opt.value}</span>
                        <span className="text-sm kira-muted">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            {step === 4 && (
              <>
                <div>
                  <div className="text-base font-bold">{copy.behaviorTitle}</div>
                  <div className="text-sm kira-muted">{copy.behaviorHelper}</div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => {
                    const active = selectedTags.includes(tag.id);
                    return (
                      <button
                        key={tag.id}
                        type="button"
                        className={clsx(
                          "rounded-full px-4 py-2 text-sm font-bold border",
                          active ? "kira-primary border-transparent" : "bg-white border-slate-200",
                        )}
                        onClick={() => toggleTag(tag.id)}
                      >
                        {tag.label}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold">{copy.behaviorNotesLabel}</label>
                  <textarea className="kira-input w-full min-h-28" placeholder={copy.behaviorNotesPlaceholder} {...register("behaviorNotes")} />
                </div>
              </>
            )}

            {step === 5 && (
              <>
                <div className="text-base font-bold">{copy.healthTitle}</div>

                <div className="space-y-2">
                  <label className="text-sm font-semibold">{copy.healthNotesLabel}</label>
                  <textarea className="kira-input w-full min-h-28" placeholder={copy.healthNotesPlaceholder} {...register("healthNotes")} />
                </div>

                <div className="space-y-2">
                  <div className="text-sm font-semibold">{copy.vetContactLabel}</div>
                  <input className="kira-input w-full" placeholder={copy.vetNamePlaceholder} {...register("vetName")} />
                  <input className="kira-input w-full" placeholder={copy.vetPhonePlaceholder} {...register("vetPhone")} />
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            className="w-1/2 rounded-xl bg-white border border-slate-200 py-3 font-bold"
            onClick={prevStep}
            disabled={isPending || step === 1}
          >
            {copy.back}
          </button>

          {step < 5 ? (
            <button
              type="button"
              className="w-1/2 rounded-xl kira-primary py-3 font-bold"
              onClick={nextStep}
              disabled={isPending}
            >
              {copy.next}
            </button>
          ) : (
            <button type="submit" className="w-1/2 rounded-xl kira-primary py-3 font-bold" disabled={isPending}>
              {isPending ? "..." : copy.savePet}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

