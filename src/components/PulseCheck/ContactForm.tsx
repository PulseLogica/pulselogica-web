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
      <label htmlFor={name} className="mb-2 block text-[15px] font-semibold text-ink">
        {label}
        {optional && <span className="font-normal text-sec"> (optional)</span>}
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
        className={`w-full rounded-[8px] border bg-surface px-4 py-[14px] text-[17px] text-ink transition ${
          error ? "border-danger" : "border-field"
        }`}
      />
      {error && (
        <p id={`${name}-error`} className="mt-1.5 text-xs text-danger">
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
        <span className="text-[13px] font-bold tracking-[0.18em] text-ink">PULSELOGICA</span>
        <span className="text-[13px] text-sec">
          {totalQuestions} of {totalQuestions} done
        </span>
      </div>
      <div className="mb-7 h-[54px] w-full [[data-theme=dark]_&]:drop-shadow-[0_0_6px_rgba(255,122,0,0.5)]">
        <svg viewBox="0 0 500 54" preserveAspectRatio="none" className="h-full w-full overflow-visible">
          <path
            d={progress}
            fill="none"
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ stroke: "var(--color-amber)" }}
          />
        </svg>
      </div>

      <h1 className="mb-3 text-[32px] font-extrabold leading-[1.1] tracking-[-0.01em] text-ink">
        Your result is <span className="emph">ready</span>.
      </h1>
      <p className="mb-8 text-[17px] leading-[1.55] text-sec">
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
          <span className="text-[14px] leading-[1.6] text-sec">
            I agree that PulseLogica may email me my result and follow up about it. I can unsubscribe
            any time.{" "}
            <a
              href="/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink underline underline-offset-2"
            >
              Privacy Policy
            </a>
          </span>
        </label>
        {consentError && (
          <p id="consent-error" className="mt-1.5 pl-9 text-xs text-danger">
            {consentError}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={formik.isSubmitting}
        className="btn-primary mt-7 block w-full rounded-[10px] py-4 text-[17px] font-bold"
      >
        {formik.isSubmitting ? "Sending…" : "See my result"}
      </button>
    </form>
  );
}
