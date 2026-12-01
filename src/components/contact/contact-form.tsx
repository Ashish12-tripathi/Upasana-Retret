"use client";

import { useId, useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/layout/button";
import {
  enquiryMailto,
  MESSAGE_MAX_LENGTH,
  validateEnquiry,
  type ContactSectionContent,
  type Enquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/contact-page";
import { cn } from "@/lib/utils/cn";

/*
 * Enquiry form, with the fields and copy of the existing site's form: Name (required),
 * Email (required) and Subject in a row, then the Message box. Validates in the browser, then opens
 * the visitor's email app with the enquiry addressed to the resort (no backend needed).
 * To store enquiries instead, replace the `window.location` line with a Server Action
 * or Firestore write.
 *
 * The card fills the height of its grid cell and the message box takes the spare
 * height, so the form always lines up with the details panel beside it.
 */

/** Boxed input: ivory fill, forest hairline border; focus lifts it with a gold ring. */
const inputClass =
  "w-full min-w-0 appearance-none rounded-none border bg-ivory/70 px-4 text-[0.95rem] text-charcoal outline-none transition-[border-color,background-color,box-shadow,translate] duration-500 ease-out-expo placeholder:text-charcoal/45 hover:border-forest/40 focus:-translate-y-0.5 focus:border-gold focus:bg-snow focus:shadow-[0_10px_24px_-14px_color-mix(in_oklab,var(--color-ink)_45%,transparent),0_0_0_3px_color-mix(in_oklab,var(--color-gold)_22%,transparent)]";

const borderClass = (invalid: boolean) => (invalid ? "border-destructive" : "border-forest/20");

const EMPTY: Enquiry = { name: "", email: "", subject: "", message: "" };
/** Order in which fields are checked for focus after a failed submit. */
const FIELD_ORDER: readonly EnquiryField[] = ["name", "email", "subject", "message"];

type ContactFormProps = {
  content: ContactSectionContent["form"];
  className?: string;
};

export function ContactForm({ content, className }: ContactFormProps) {
  const { title, lead, recipient, placeholders, submit, errors: errorText, success } = content;

  const formId = useId();
  const id = (field: string) => `${formId}-${field}`;
  const formRef = useRef<HTMLFormElement>(null);

  const [values, setValues] = useState<Enquiry>(EMPTY);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [sent, setSent] = useState(false);

  /** Updates one field and clears its error (re-checked on submit). */
  const update = (field: EnquiryField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => (current[field] ? { ...current, [field]: undefined } : current));
    setSent(false);
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);

    const firstInvalid = FIELD_ORDER.find((field) => found[field]);
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`#${CSS.escape(id(firstInvalid))}`)?.focus();
      return;
    }

    window.location.href = enquiryMailto(recipient, values);
    setSent(true);
  };

  /** Shared props: value, change handler, visually hidden label, error wiring. */
  const field = (name: EnquiryField, required = false) => {
    const error = errors[name];
    return {
      id: id(name),
      name,
      value: values[name],
      placeholder: placeholders[name],
      "aria-label": placeholders[name],
      "aria-required": required || undefined,
      "aria-invalid": error ? true : undefined,
      "aria-describedby": error ? id(`${name}-error`) : undefined,
      className: cn(inputClass, borderClass(Boolean(error))),
      onChange: (event: { target: { value: string } }) => update(name, event.target.value),
    };
  };

  const errorFor = (name: EnquiryField) => {
    const error = errors[name];
    return error ? (
      <p id={id(`${name}-error`)} className="mt-1.5 text-sm text-destructive">
        {errorText[error]}
      </p>
    ) : null;
  };

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={id("title")}
      className={cn(
        "flex flex-col border border-forest/10 bg-card px-5 py-8 shadow-float sm:px-8 lg:px-10 lg:py-9",
        className,
      )}
    >
      <header className="text-center">
        <h3 id={id("title")} className="font-display text-[clamp(1.625rem,2.6vw,2.25rem)] leading-tight text-forest">
          {title}
        </h3>
        <span aria-hidden="true" className="gold-rule mt-4" />
        <p className="mx-auto mt-4 max-w-xl text-[0.95rem] leading-relaxed text-charcoal/75">{lead}</p>
      </header>

      <div className="mt-7 flex flex-1 flex-col gap-4">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="min-w-0">
            <input type="text" autoComplete="name" maxLength={80} {...field("name", true)} className={cn(field("name", true).className, "h-12")} />
            {errorFor("name")}
          </div>
          <div className="min-w-0">
            <input
              type="email"
              inputMode="email"
              autoComplete="email"
              maxLength={120}
              {...field("email", true)}
              className={cn(field("email", true).className, "h-12")}
            />
            {errorFor("email")}
          </div>
          <div className="min-w-0">
            <input type="text" maxLength={120} {...field("subject")} className={cn(field("subject").className, "h-12")} />
          </div>
        </div>

        <textarea
          rows={5}
          maxLength={MESSAGE_MAX_LENGTH}
          {...field("message")}
          className={cn(field("message").className, "min-h-32 flex-1 resize-none py-3 leading-relaxed")}
        />
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" variant="forest" size="lg" fullWidth="mobile" className="shadow-soft">
          {submit}
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            aria-hidden="true"
            className="transition-transform duration-500 group-hover/button:translate-x-1"
          >
            <path d="M4 12h16m0 0l-6-6m6 6l-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Button>

        <p role="status" aria-live="polite" className="text-sm text-emerald empty:hidden sm:max-w-sm">
          {sent && (
            <>
              {success}{" "}
              <a href={`mailto:${recipient}`} className="underline underline-offset-4 hover:text-forest">
                {recipient}
              </a>
              .
            </>
          )}
        </p>
      </div>
    </form>
  );
}
