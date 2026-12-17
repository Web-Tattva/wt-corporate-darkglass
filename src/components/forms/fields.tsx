"use client";

import { Paperclip, Upload, X } from "lucide-react";
import { useId, useState, type ReactNode } from "react";
import {
  useController,
  type Control,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/**
 * Form fields wired to react-hook-form + zod.
 *
 * zod schemas in src/lib/schema.ts use error CODES as messages (e.g. "required").
 * Pass `errorMessages` (ui.form.errors from site.json) to turn codes into text,
 * so no user-facing copy lives in components or schemas.
 */

type BaseFieldProps<T extends FieldValues> = {
  control: Control<T>;
  name: FieldPath<T>;
  label: string;
  /** Shown next to the label for optional fields, e.g. ui.form.optional. */
  optionalLabel?: string;
  description?: string;
  errorMessages: Record<string, string>;
  className?: string;
};

type FieldShellProps = {
  id: string;
  label: ReactNode;
  optionalLabel?: string;
  description?: string;
  error?: string;
  className?: string;
  children: ReactNode;
  labelAfter?: boolean;
};

function FieldShell({
  id,
  label,
  optionalLabel,
  description,
  error,
  className,
  children,
  labelAfter,
}: FieldShellProps) {
  const labelNode = (
    <Label htmlFor={id} className={cn(labelAfter && "leading-snug font-normal")}>
      {label}
      {optionalLabel ? (
        <span className="font-normal text-muted-foreground">({optionalLabel})</span>
      ) : null}
    </Label>
  );
  return (
    <div className={cn("grid gap-2", className)}>
      {labelAfter ? (
        <div className="flex items-start gap-3">
          {children}
          {labelNode}
        </div>
      ) : (
        <>
          {labelNode}
          {children}
        </>
      )}
      {description ? (
        <p id={`${id}-description`} className="text-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="text-sm font-medium text-destructive" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function fieldA11y(id: string, hasError: boolean, hasDescription: boolean) {
  const describedBy = [hasDescription && `${id}-description`, hasError && `${id}-error`]
    .filter(Boolean)
    .join(" ");
  return {
    "aria-invalid": hasError || undefined,
    "aria-describedby": describedBy || undefined,
  };
}

function messageFor(code: string | undefined, messages: Record<string, string>) {
  if (!code) return undefined;
  return messages[code] ?? code;
}

type TextFieldProps<T extends FieldValues> = BaseFieldProps<T> & {
  type?: "text" | "email" | "tel" | "url" | "number" | "date";
  /** Minimum value (e.g. today's date for type="date"). */
  min?: string;
  autoComplete?: string;
  inputMode?: "text" | "email" | "tel" | "url" | "numeric";
  placeholder?: string;
};

export function TextField<T extends FieldValues>({
  control,
  name,
  label,
  optionalLabel,
  description,
  errorMessages,
  className,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
  min,
}: TextFieldProps<T>) {
  const id = useId();
  const { field, fieldState } = useController({ control, name });
  const error = messageFor(fieldState.error?.message, errorMessages);
  return (
    <FieldShell
      id={id}
      label={label}
      optionalLabel={optionalLabel}
      description={description}
      error={error}
      className={className}
    >
      <Input
        id={id}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        min={min}
        className="h-11"
        {...fieldA11y(id, !!error, !!description)}
        {...field}
        value={field.value ?? ""}
      />
    </FieldShell>
  );
}

type TextareaFieldProps<T extends FieldValues> = BaseFieldProps<T> & {
  placeholder?: string;
  rows?: number;
};

export function TextareaField<T extends FieldValues>({
  control,
  name,
  label,
  optionalLabel,
  description,
  errorMessages,
  className,
  placeholder,
  rows = 5,
}: TextareaFieldProps<T>) {
  const id = useId();
  const { field, fieldState } = useController({ control, name });
  const error = messageFor(fieldState.error?.message, errorMessages);
  return (
    <FieldShell
      id={id}
      label={label}
      optionalLabel={optionalLabel}
      description={description}
      error={error}
      className={className}
    >
      <Textarea
        id={id}
        rows={rows}
        placeholder={placeholder}
        {...fieldA11y(id, !!error, !!description)}
        {...field}
        value={field.value ?? ""}
      />
    </FieldShell>
  );
}

type SelectFieldProps<T extends FieldValues> = BaseFieldProps<T> & {
  options: { value: string; label: string }[];
  /** Label of the empty first option, e.g. ui.form.selectService. */
  emptyLabel?: string;
};

/** Native <select>: fully accessible, zero JS cost, great on mobile. */
export function SelectField<T extends FieldValues>({
  control,
  name,
  label,
  optionalLabel,
  description,
  errorMessages,
  className,
  options,
  emptyLabel,
}: SelectFieldProps<T>) {
  const id = useId();
  const { field, fieldState } = useController({ control, name });
  const error = messageFor(fieldState.error?.message, errorMessages);
  return (
    <FieldShell
      id={id}
      label={label}
      optionalLabel={optionalLabel}
      description={description}
      error={error}
      className={className}
    >
      <select
        id={id}
        className={cn(
          "h-11 w-full rounded-md border border-input bg-background px-3 text-base shadow-xs outline-none md:text-sm",
          "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
          "aria-invalid:border-destructive",
        )}
        {...fieldA11y(id, !!error, !!description)}
        {...field}
        value={field.value ?? ""}
      >
        {emptyLabel !== undefined ? <option value="">{emptyLabel}</option> : null}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}

type CheckboxFieldProps<T extends FieldValues> = Omit<BaseFieldProps<T>, "label"> & {
  label: ReactNode;
};

export function CheckboxField<T extends FieldValues>({
  control,
  name,
  label,
  description,
  errorMessages,
  className,
}: CheckboxFieldProps<T>) {
  const id = useId();
  const {
    field: { ref, name: fieldName, value, onChange, onBlur },
    fieldState,
  } = useController({ control, name });
  const error = messageFor(fieldState.error?.message, errorMessages);
  return (
    <FieldShell
      id={id}
      label={label}
      description={description}
      error={error}
      className={className}
      labelAfter
    >
      <Checkbox
        id={id}
        name={fieldName}
        ref={ref}
        checked={value === true}
        onCheckedChange={(checked) => onChange(checked === true)}
        onBlur={onBlur}
        className="mt-0.5 size-5"
        {...fieldA11y(id, !!error, !!description)}
      />
    </FieldShell>
  );
}

type FileFieldProps<T extends FieldValues> = BaseFieldProps<T> & {
  /** Accepted extensions, e.g. [".pdf", ".dwg"]. */
  accept: readonly string[];
  maxBytes: number;
  maxFiles: number;
  copy: { drop: string; browse: string; hint: string; hintSingle: string; remove: string; selected: string };
};

const formatBytes = (n: number) =>
  n >= 1024 * 1024 ? `${(n / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;

/**
 * Drag-and-drop file picker (UI only). Stores { name, size, type } metadata in the form value;
 * the File objects are not uploaded anywhere (mock forms). Rejects wrong types, oversize files
 * and too many files with the matching error code (fileType / fileSize / fileCount).
 */
export function FileField<T extends FieldValues>({
  control,
  name,
  label,
  optionalLabel,
  errorMessages,
  className,
  accept,
  maxBytes,
  maxFiles,
  copy,
}: FileFieldProps<T>) {
  const id = useId();
  const { field, fieldState } = useController({ control, name });
  const [dragging, setDragging] = useState(false);
  const [localError, setLocalError] = useState<string | undefined>();
  const files = (field.value ?? []) as { name: string; size: number; type: string }[];
  const error = localError ? errorMessages[localError] : messageFor(fieldState.error?.message, errorMessages);
  const hint = (maxFiles === 1 ? copy.hintSingle : copy.hint)
    .replace("{types}", accept.map((a) => a.replace(".", "").toUpperCase()).join(", "))
    .replace("{size}", formatBytes(maxBytes))
    .replace("{count}", String(maxFiles));

  function add(list: FileList | null) {
    if (!list) return;
    setLocalError(undefined);
    const next = [...files];
    for (const file of Array.from(list)) {
      const ext = `.${file.name.split(".").pop()?.toLowerCase() ?? ""}`;
      if (!accept.includes(ext)) return setLocalError("fileType");
      if (file.size > maxBytes) return setLocalError("fileSize");
      if (next.length >= maxFiles) return setLocalError("fileCount");
      if (!next.some((f) => f.name === file.name && f.size === file.size)) {
        next.push({ name: file.name, size: file.size, type: file.type || ext });
      }
    }
    field.onChange(next);
  }

  return (
    <FieldShell id={id} label={label} optionalLabel={optionalLabel} error={error} className={className}>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);
          add(e.dataTransfer.files);
        }}
        className={cn(
          "flex flex-col items-center gap-2 rounded-md border-2 border-dashed px-4 py-6 text-center text-sm transition-colors",
          dragging ? "border-primary bg-accent" : "border-input",
          error && "border-destructive",
        )}
      >
        <Upload className="size-6 text-muted-foreground" aria-hidden="true" />
        <p>
          {copy.drop}{" "}
          <label className="cursor-pointer font-semibold text-primary underline underline-offset-4 focus-within:outline-2 focus-within:outline-ring">
            {copy.browse}
            <input
              id={id}
              type="file"
              multiple={maxFiles > 1}
              accept={accept.join(",")}
              className="sr-only"
              {...fieldA11y(id, !!error, false)}
              onChange={(e) => {
                add(e.target.files);
                e.target.value = "";
              }}
              onBlur={field.onBlur}
            />
          </label>
        </p>
        <p className="text-xs text-muted-foreground">{hint}</p>
      </div>
      {files.length > 0 ? (
        <ul aria-label={copy.selected} className="grid gap-2">
          {files.map((f) => (
            <li key={`${f.name}-${f.size}`} className="flex items-center gap-3 rounded-md border bg-card px-3 py-2 text-sm">
              <Paperclip className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <span className="min-w-0 flex-1 truncate">{f.name}</span>
              <span className="font-mono text-xs text-muted-foreground">{formatBytes(f.size)}</span>
              <button
                type="button"
                onClick={() => field.onChange(files.filter((x) => x !== f))}
                className="inline-flex size-10 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <X className="size-4" aria-hidden="true" />
                <span className="sr-only">
                  {copy.remove} {f.name}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </FieldShell>
  );
}
