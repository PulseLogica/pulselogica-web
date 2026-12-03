import type { ContactFormValues } from "@/components/PulseCheck/utils/schema";
import type { Track } from "@/components/PulseCheck/utils/constants";

export type PulseCheckAnswer = {
  eyebrow: string;
  question: string;
  answer: string | undefined;
  score: number | undefined;
};

export type PulseCheckPayload = {
  contact: ContactFormValues & { consentAt?: string };
  answers: PulseCheckAnswer[];
  depAvg: number;
  urgAvg: number;
  overall: number;
  track: Track;
  hotLead: boolean;
};
