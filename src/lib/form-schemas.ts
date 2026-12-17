/**
 * zod schemas for form input (contact, RFQ, job application) and upload limits.
 *
 * Client components (forms) import from here, not from ./schema.ts: importing schema.ts
 * would build every content schema (site.json, data/*.json) in the browser on page load.
 * ./schema.ts re-exports everything in this file, so server code may use either.
 */
import { z } from "zod";

import type { UiStrings } from "./schema";
import { UPLOAD_LIMITS } from "./upload-limits";

export type { UiStrings };

/* -------------------------------------------------------------------------- */
/* Forms                                                                      */
/* -------------------------------------------------------------------------- */

/**
 * Error messages are codes (keys of ui.form.errors in site.json), not text,
 * so the same schema works on client and server and copy stays in JSON.
 */
export type FormErrorCode = keyof UiStrings["form"]["errors"];
const err = (code: FormErrorCode) => ({ error: code });

const nameField = z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(80, err("tooLong"));
const phoneField = z
  .string()
  .trim()
  .min(1, err("required"))
  .regex(/^\+?[\d\s\-()]{7,20}$/, err("invalidPhone"));
const consentField = z.boolean().refine((v) => v, err("consent"));

export const contactFormSchema = z.object({
  name: nameField,
  phone: phoneField,
  email: z.union([z.literal(""), z.email(err("invalidEmail")).max(120, err("tooLong"))]),
  service: z.string().max(120, err("tooLong")),
  message: z.string().trim().min(1, err("required")).min(10, err("tooShort")).max(2000, err("tooLong")),
  consent: consentField,
  /** Honeypot: real users never fill this hidden field. */
  company: z.string().max(0).optional(),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.output<typeof contactFormSchema>;

/**
 * Attached files (UI only). Only name/size/type travel with the mock submission;
 * a backend would upload the File objects themselves.
 */
export const fileMetaSchema = z.object({ name: z.string(), size: z.number(), type: z.string() });
export type FileMeta = z.infer<typeof fileMetaSchema>;

export { UPLOAD_LIMITS } from "./upload-limits";

export const rfqFormSchema = z.object({
  companyName: z.string().trim().min(1, err("required")).min(2, err("tooShort")).max(120, err("tooLong")),
  name: nameField,
  designation: z.string().trim().max(80, err("tooLong")),
  email: z.email(err("invalidEmail")).max(120, err("tooLong")),
  phone: phoneField,
  city: z.string().trim().min(1, err("required")).max(80, err("tooLong")),
  product: z.string().min(1, err("required")),
  quantity: z.string().trim().regex(/^[1-9]\d{0,3}$/, err("required")),
  requiredBy: z.string(),
  requirements: z.string().trim().min(1, err("required")).min(20, err("tooShort")).max(3000, err("tooLong")),
  files: z.array(fileMetaSchema).max(UPLOAD_LIMITS.rfq.maxFiles, err("fileCount")),
  consent: consentField,
  company: z.string().max(0).optional(),
});

export type RfqFormInput = z.input<typeof rfqFormSchema>;
export type RfqFormValues = z.output<typeof rfqFormSchema>;

export const applyFormSchema = z.object({
  role: z.string().min(1),
  name: nameField,
  email: z.email(err("invalidEmail")).max(120, err("tooLong")),
  phone: phoneField,
  experience: z.string().trim().min(1, err("required")).max(40, err("tooLong")),
  note: z.string().trim().max(1500, err("tooLong")),
  files: z.array(fileMetaSchema).min(1, err("required")).max(1, err("fileCount")),
  consent: consentField,
  company: z.string().max(0).optional(),
});

export type ApplyFormInput = z.input<typeof applyFormSchema>;
export type ApplyFormValues = z.output<typeof applyFormSchema>;

export type FormKind = "contact" | "rfq" | "apply";
export type SubmitFormResult =
  | { ok: true; reference: string }
  | { ok: false; error: "invalid" | "network" };
