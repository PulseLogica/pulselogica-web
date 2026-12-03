import { z } from "zod";

const tldRegex = /\.[a-z]{2,}$/i;
const websiteSchema = z
  .string()
  .trim()
  .optional()
  .refine((val) => !val || tldRegex.test(val) || val.includes('localhost'), {
    message: "Website must include a valid top-level domain extension (e.g., .com, .co)",
  })
  .transform((val) => {
    if (!val) return val;
    if (!/^https?:\/\//i.test(val)) {
      return `https://${val}`;
    }
    return val;
  })
  .pipe(
    z.string().url({ message: "Invalid website format" }).optional()
  );

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Your name is required"),
  email: z.string().trim().min(1, "Work email is required").email("Enter a valid work email"),
  businessName: z.string().trim().min(1, "Company name is required"),
  website: websiteSchema,
  consent: z.literal(true, { message: "Please agree so we can email your result" }),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

type ContactFormState = Omit<ContactFormValues, "consent"> & { consent: boolean };

export const CONTACT_INITIAL_VALUES: ContactFormState = {
  name: "",
  email: "",
  businessName: "",
  website: "",
  consent: false,
};

export type { ContactFormState };
