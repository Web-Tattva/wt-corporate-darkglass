"use client";

import { CircleCheck } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

import { CheckboxField, FileField, SelectField, TextareaField, TextField } from "@/components/forms/fields";
import { Button } from "@/components/ui/button";
import { submitForm } from "@/lib/forms";
import { fillTemplate } from "@/lib/template";
import type { RfqFormInput, RfqFormValues, UiStrings } from "@/lib/form-schemas";
import { lazyZodResolver } from "@/lib/lazy-resolver";
import { UPLOAD_LIMITS } from "@/lib/upload-limits";

type RfqFormProps = {
  copy: UiStrings["rfq"];
  upload: UiStrings["upload"];
  errors: UiStrings["form"]["errors"];
  optionalLabel: string;
  errorMessage: string;
  products: { value: string; label: string }[];
  privacy: { label: string; href: string | null };
  endpoint: string;
};

const OTHER = "other";

const DEFAULTS: RfqFormInput = {
  companyName: "",
  name: "",
  designation: "",
  email: "",
  phone: "",
  city: "",
  product: "",
  quantity: "1",
  requiredBy: "",
  requirements: "",
  files: [],
  consent: false,
  company: "",
};

/**
 * Request for quotation: company, requirement and attachments (drawings) in one page,
 * grouped in fieldsets. `?product=<slug>` preselects the product (links from product pages).
 * UI only: submitForm returns a mock reference like "RFQ-7K3D9" unless forms.endpoint is set.
 */
export function RfqForm({ copy, upload, errors, optionalLabel, errorMessage, products, privacy, endpoint }: RfqFormProps) {
  const [result, setResult] = useState<{ reference: string; name: string } | null>(null);
  const [failed, setFailed] = useState(false);
  const form = useForm<RfqFormInput, unknown, RfqFormValues>({
    resolver: lazyZodResolver<RfqFormInput, RfqFormValues>("rfq"),
    defaultValues: DEFAULTS,
    mode: "onTouched",
  });
  const { control, handleSubmit, register, formState, reset, setValue } = form;

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("product");
    if (slug && products.some((p) => p.value === slug)) setValue("product", slug);
  }, [products, setValue]);

  async function onSubmit(values: RfqFormValues) {
    setFailed(false);
    const res = await submitForm({ kind: "rfq", input: values }, endpoint);
    if (res.ok) {
      setResult({ reference: res.reference, name: values.name });
      reset(DEFAULTS);
    } else setFailed(true);
  }

  if (result) {
    return (
      <div role="status" className="flex flex-col items-center gap-4 glass-card rounded-xl p-8 text-center">
        <CircleCheck className="size-12 text-success" aria-hidden="true" />
        <p className="font-heading text-2xl font-bold">{copy.successTitle}</p>
        <p className="max-w-md text-muted-foreground">
          {fillTemplate(copy.successMessage, { reference: result.reference, name: result.name })}
        </p>
        <p className="rounded-md bg-muted px-4 py-2 font-mono text-sm">
          {copy.referenceLabel}: <strong>{result.reference}</strong>
        </p>
        <Button variant="outline" className="h-11" onClick={() => setResult(null)}>
          {copy.startOver}
        </Button>
      </div>
    );
  }

  const legend = "mb-4 font-mono text-xs font-semibold tracking-wider text-highlight uppercase";
  const L = copy.labels;

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="relative grid gap-8">
      <fieldset className="grid gap-5">
        <legend className={legend}>{copy.groups.company}</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField control={control} name="companyName" label={L.company} placeholder={copy.placeholders.company} autoComplete="organization" errorMessages={errors} />
          <TextField control={control} name="city" label={L.city} placeholder={copy.placeholders.city} autoComplete="address-level2" errorMessages={errors} />
          <TextField control={control} name="name" label={L.name} autoComplete="name" errorMessages={errors} />
          <TextField control={control} name="designation" label={L.designation} optionalLabel={optionalLabel} autoComplete="organization-title" errorMessages={errors} />
          <TextField control={control} name="email" type="email" inputMode="email" label={L.email} autoComplete="email" errorMessages={errors} />
          <TextField control={control} name="phone" type="tel" inputMode="tel" label={L.phone} autoComplete="tel" errorMessages={errors} />
        </div>
      </fieldset>

      <fieldset className="grid gap-5">
        <legend className={legend}>{copy.groups.requirement}</legend>
        <SelectField
          control={control}
          name="product"
          label={L.product}
          emptyLabel={copy.selectProduct}
          options={[...products, { value: OTHER, label: copy.otherProduct }]}
          errorMessages={errors}
        />
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField control={control} name="quantity" type="number" inputMode="numeric" min="1" label={L.quantity} errorMessages={errors} />
          <TextField control={control} name="requiredBy" type="date" label={L.requiredBy} optionalLabel={optionalLabel} errorMessages={errors} />
        </div>
        <TextareaField control={control} name="requirements" label={L.requirements} placeholder={copy.placeholders.requirements} rows={6} errorMessages={errors} />
      </fieldset>

      <fieldset className="grid gap-5">
        <legend className={legend}>{copy.groups.files}</legend>
        <FileField
          control={control}
          name="files"
          label={L.drawings}
          optionalLabel={optionalLabel}
          accept={UPLOAD_LIMITS.rfq.accept}
          maxBytes={UPLOAD_LIMITS.rfq.maxBytes}
          maxFiles={UPLOAD_LIMITS.rfq.maxFiles}
          copy={upload}
          errorMessages={errors}
        />
      </fieldset>

      {/* Honeypot: hidden from people and assistive tech, bots fill it in. */}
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

      <Button type="submit" size="lg" className="h-12 w-full sm:w-auto sm:justify-self-start" disabled={formState.isSubmitting}>
        {formState.isSubmitting ? copy.submitting : copy.submit}
      </Button>
    </form>
  );
}
