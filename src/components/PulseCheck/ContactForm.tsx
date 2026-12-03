"use client";

import { useFormik } from "formik";
import { toFormikValidationSchema } from "zod-formik-adapter";
import {
  contactSchema,
  CONTACT_INITIAL_VALUES,
  type ContactFormState,
  type ContactFormValues,
} from "./utils/schema";
import { buildPulsePath } from "./utils/scoring";

type TextFieldName = Exclude<keyof ContactFormState, "consent">;

function Field({
  label,
  name,
  type = "text",
  optional,
  autoComplete,
  formik,
}: {
  label: string;
  name: TextFieldName;
  type?: string;
  optional?: boolean;
  autoComplete?: string;
  formik: ReturnType<typeof useFormik<ContactFormState>>;
}) {
  const error = formik.touched[name] && formik.errors[name];

  return (
    <div>
      <label htmlFor={name} className="mb-2 block text-[15px] font-semibold text-white">
        {label}
        {optional && <span className="font-normal text-slate-400"> (optional)</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={formik.values[name] ?? ""}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${name}-error` : undefined}
        className="w-full rounded-[8px] border bg-white/[0.06] px-4 py-[14px] text-[17px] text-white outline-none transition focus:ring-2 focus:ring-amber/40"
        style={{ borderColor: error ? "#ef4444" : "rgba(148,163,184,0.35)" }}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function ContactForm({
  totalQuestions,
  onSubmit,
}: {
  totalQuestions: number;
  onSubmit: (values: ContactFormValues) => void | Promise<void>;
}) {
  const formik = useFormik<ContactFormState>({
    initialValues: CONTACT_INITIAL_VALUES,
    validationSchema: toFormikValidationSchema(contactSchema),
    onSubmit: (values) => onSubmit(contactSchema.parse(values)),
  });

  const consentError = formik.touched.consent && formik.errors.consent;
  const progress = buildPulsePath(1, totalQuestions);

  return (
    <form onSubmit={formik.handleSubmit} noValidate>
      <div className="mb-3 flex items-center justify-between">
        <span className="text-[13px] font-bold tracking-[0.18em] text-white">PULSELOGICA</span>
        <span className="text-[13px] text-slate-400">
          {totalQuestions} of {totalQuestions} done
        </span>
      </div>
      <div className="mb-7 h-[54px] w-full">
        <svg viewBox="0 0 500 54" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          <path
            d={progress}
            fill="none"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: "var(--color-amber)", filter: "drop-shadow(0 0 6px rgba(255,122,0,0.5))" }}
          />
        </svg>
      </div>

      <h1 className="mb-3 text-[32px] font-extrabold leading-[1.1] tracking-[-0.01em] text-white">
        Your result is <span className="font-serif font-normal italic text-amber">ready</span>.
      </h1>
      <p className="mb-8 text-[17px] leading-[1.55] text-slate-400">
        Tell us where to send it. You will see your result on the next screen.
      </p>

      <div className="flex flex-col gap-5">
        <Field label="Your name" name="name" autoComplete="name" formik={formik} />
        <Field label="Work email" name="email" type="email" autoComplete="email" formik={formik} />
        <Field label="Company name" name="businessName" autoComplete="organization" formik={formik} />
        <Field label="Company website" name="website" optional autoComplete="url" formik={formik} />
      </div>

      <div className="mt-7">
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-4">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={formik.values.consent}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            aria-invalid={Boolean(consentError)}
            aria-describedby={consentError ? "consent-error" : undefined}
            className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-[#FF7A00]"
          />
          <span className="text-[14px] leading-[1.6] text-slate-400">
            I agree that PulseLogica may email me my result and follow up about it. I can unsubscribe
            any time.{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-2"
            >
              Privacy Policy
            </a>
          </span>
        </label>
        {consentError && (
          <p id="consent-error" className="mt-1.5 pl-9 text-xs text-red-400">
            {consentError}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={formik.isSubmitting}
        className="btn-primary mt-7 block w-full rounded-[10px] py-4 text-[17px] font-bold text-black"
      >
        {formik.isSubmitting ? "Sending…" : "See my result"}
      </button>
    </form>
  );
}
