"use client";

import { CircleCheck, X } from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { CheckboxField, FileField, TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { submitForm } from "@/lib/forms";
import { fillTemplate } from "@/lib/template";
import type { ApplyFormInput, ApplyFormValues, UiStrings } from "@/lib/form-schemas";
import { lazyZodResolver } from "@/lib/lazy-resolver";
import { UPLOAD_LIMITS } from "@/lib/upload-limits";

type JobApplyProps = {
  role: string;
  copy: UiStrings["apply"];
  upload: UiStrings["upload"];
  errors: UiStrings["form"]["errors"];
  applyLabel: string;
  applyForLabel: string;
  closeLabel: string;
  optionalLabel: string;
  errorMessage: string;
  privacy: { label: string; href: string | null };
  endpoint: string;
};

/**
 * "Apply now" button + application form in a native <dialog> (no Radix): name, contact,
 * experience, CV upload (UI only) and a cover note. Mock reference like "JOB-7K3D9".
 */
export function JobApply({
  role,
  copy,
  upload,
  errors,
  applyLabel,
  applyForLabel,
  closeLabel,
  optionalLabel,
  errorMessage,
  privacy,
  endpoint,
}: JobApplyProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [reference, setReference] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const defaults: ApplyFormInput = { role, name: "", email: "", phone: "", experience: "", note: "", files: [], consent: false, company: "" };
  const form = useForm<ApplyFormInput, unknown, ApplyFormValues>({
    resolver: lazyZodResolver<ApplyFormInput, ApplyFormValues>("apply"),
    defaultValues: defaults,
    mode: "onTouched",
  });
  const { control, handleSubmit, register, formState, reset } = form;
  const L = copy.labels;

  async function onSubmit(values: ApplyFormValues) {
    setFailed(false);
    const res = await submitForm({ kind: "apply", input: values }, endpoint);
    if (res.ok) {
      setReference(res.reference);
      reset(defaults);
    } else setFailed(true);
  }

  return (
    <>
      <Button type="button" className="h-11" onClick={() => dialog.current?.showModal()}>
        {applyLabel}
        <span className="sr-only">: {role}</span>
      </Button>
      <dialog
        ref={dialog}
        aria-labelledby={`apply-${role}`}
        onClose={() => setReference(null)}
        className="m-auto w-[min(40rem,calc(100vw-1.5rem))] rounded-lg border bg-background p-0 text-foreground shadow-lg backdrop:bg-black/60"
      >
        <div className="flex items-start justify-between gap-4 border-b p-5">
          <h2 id={`apply-${role}`} className="font-heading text-xl font-bold">
            <span className="block text-sm font-normal text-muted-foreground">{applyForLabel}</span>
            {role}
          </h2>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-md hover:bg-muted"
          >
            <X className="size-5" aria-hidden="true" />
            <span className="sr-only">{closeLabel}</span>
          </button>
        </div>
        <div className="max-h-[75dvh] overflow-y-auto p-5">
          {reference ? (
            <div role="status" className="flex flex-col items-center gap-3 py-6 text-center">
              <CircleCheck className="size-12 text-success" aria-hidden="true" />
              <p className="font-heading text-xl font-bold">{copy.successTitle}</p>
              <p className="text-muted-foreground">{fillTemplate(copy.successMessage, { reference, role })}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-5">
              <TextField control={control} name="name" label={L.name} autoComplete="name" errorMessages={errors} />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField control={control} name="email" type="email" inputMode="email" label={L.email} autoComplete="email" errorMessages={errors} />
                <TextField control={control} name="phone" type="tel" inputMode="tel" label={L.phone} autoComplete="tel" errorMessages={errors} />
              </div>
              <TextField control={control} name="experience" label={L.experience} errorMessages={errors} />
              <FileField
                control={control}
                name="files"
                label={L.resume}
                accept={UPLOAD_LIMITS.resume.accept}
                maxBytes={UPLOAD_LIMITS.resume.maxBytes}
                maxFiles={UPLOAD_LIMITS.resume.maxFiles}
                copy={upload}
                errorMessages={errors}
              />
              <TextareaField control={control} name="note" label={L.note} optionalLabel={optionalLabel} rows={4} errorMessages={errors} />
              <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
              </div>
              <CheckboxField
                control={control}
                name="consent"
                errorMessages={errors}
                label={
                  <span>
                    {L.consent}
                    {privacy.href ? (
                      <>
                        {" "}
                        <Link href={privacy.href} className="font-medium underline underline-offset-4">
                          {privacy.label}
                        </Link>
                      </>
                    ) : null}
                  </span>
                }
              />
              {failed ? (
                <p role="alert" className="rounded-md bg-destructive/10 p-3 text-sm font-medium text-destructive">
                  {errorMessage}
                </p>
              ) : null}
              <Button type="submit" size="lg" className="h-12" disabled={formState.isSubmitting}>
                {formState.isSubmitting ? copy.submitting : copy.submit}
              </Button>
            </form>
          )}
        </div>
      </dialog>
    </>
  );
}
