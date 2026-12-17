/**
 * Plain constants (no zod), so client components can read them without pulling the
 * form schemas into the first bundle. Change accepted types, size and count here.
 */
/** Upload limits shared by the RFQ and job application forms. */
export const UPLOAD_LIMITS = {
  rfq: { accept: [".pdf", ".docx", ".xlsx", ".pptx", ".dwg", ".dxf", ".step", ".jpg", ".png"], maxBytes: 10 * 1024 * 1024, maxFiles: 5 },
  resume: { accept: [".pdf", ".doc", ".docx"], maxBytes: 5 * 1024 * 1024, maxFiles: 1 },
} as const;
