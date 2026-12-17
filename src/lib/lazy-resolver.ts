import type { FieldValues, Resolver } from "react-hook-form";

import type { FormKind } from "./form-schemas";

/**
 * react-hook-form resolver that downloads zod, the resolver and the form schemas on the
 * first validation (first blur or submit), not on page load. zod is the largest part of a
 * form page's JavaScript; keeping it off the critical path saves ~40 KB gzip and the
 * Lighthouse LCP/TBT that comes with it. Validation behaviour is unchanged.
 */
export function lazyZodResolver<TInput extends FieldValues, TOutput>(kind: FormKind): Resolver<TInput, unknown, TOutput> {
  let resolver: Resolver<TInput, unknown, TOutput> | undefined;
  return async (values, context, options) => {
    if (!resolver) {
      const [{ zodResolver }, schemas] = await Promise.all([import("@hookform/resolvers/zod"), import("./form-schemas")]);
      const schema = { contact: schemas.contactFormSchema, rfq: schemas.rfqFormSchema, apply: schemas.applyFormSchema }[kind];
      resolver = zodResolver(schema as never) as unknown as Resolver<TInput, unknown, TOutput>;
    }
    return resolver(values, context, options);
  };
}
