import { Resend } from "resend";
import { TRACK_COPY } from "@/components/PulseCheck/utils/constants";
import type { PulseCheckPayload } from "@/types/pulse-check-types";

function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;

  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not configured");
  }

  return new Resend(apiKey);
}

export async function sendUnlockedBlueprintEmail({
  to,
  clientName,
  pdfBuffer,
}: {
  to: string;
  clientName: string | null;
  pdfBuffer: Buffer;
}): Promise<void> {
  const resend = getResendClient();
  const greetingName = clientName?.trim() || "there";

  const { error } = await resend.emails.send({
    from: "Pulselogica <business@pulselogica.com>",
    to,
    subject: "Your Operational Blueprint is unlocked",
    text: [
      `Hi ${greetingName},`,
      "",
      "Payment received — your full Operational Blueprint is attached to this email.",
      "",
      "Where your pulse becomes logic.",
      "Pulselogica",
    ].join("\n"),
    attachments: [
      {
        filename: "Pulselogica-Operational-Blueprint.pdf",
        content: pdfBuffer,
      },
    ],
  });

  if (error) {
    throw new Error(`Resend email send failed: ${error.message}`);
  }
}

const PULSE_CHECK_FROM = "Pulselogica <business@pulselogica.com>";
const PULSE_CHECK_REPLY_TO = "business@pulselogica.com";

function areaLabel(avg: number) {
  if (avg < 1.25) return "needs attention";
  if (avg < 2.25) return "some gaps";
  return "in good shape";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function buildPulseCheckResultEmail(payload: PulseCheckPayload) {
  const { contact, track, depAvg, urgAvg } = payload;
  const firstName = contact.name.trim().split(/\s+/)[0] || "there";
  const trackCopy = TRACK_COPY[track];
  const dependency = areaLabel(depAvg);
  const urgency = areaLabel(urgAvg);

  const subject = `Your Pulse Check result: ${track}`;

  const text = [
    `Hi ${firstName},`,
    "",
    `Thanks for taking the Pulse Check for ${contact.businessName}. Here is your result.`,
    "",
    `Your track: ${track}`,
    "",
    trackCopy,
    "",
    "What this is based on",
    `Running the business without you: ${dependency}`,
    `Cost, team and cash-flow pressure: ${urgency}`,
    "",
    "What to do next",
    "A 30-minute discovery call is the fastest way to turn this into a plan. We will walk through your answers and point to the one or two things worth fixing first. Reply to this email and we will send you times that work.",
    "",
    "Systemize before you augment.",
    "The PulseLogica team",
    "",
    "--",
    'You are getting this because you took the Pulse Check at pulselogica.com and asked us to email your result. Reply "unsubscribe" and we will stop.',
  ].join("\n");

  const p = "margin:0 0 16px;font-size:16px;line-height:1.6;color:#CBD5E1;";
  const h = "margin:24px 0 8px;font-size:13px;letter-spacing:0.12em;text-transform:uppercase;color:#94A3B8;";
  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#020408;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#020408;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#0A0F1D;border:1px solid rgba(255,255,255,0.08);border-radius:14px;font-family:Inter,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;">
<tr><td style="padding:28px 32px 0;">
<div style="font-size:13px;font-weight:700;letter-spacing:0.18em;color:#FFFFFF;">PULSELOGICA</div>
<div style="height:2px;background:#FF7A00;margin:16px 0 28px;"></div>
<p style="${p}">Hi ${escapeHtml(firstName)},</p>
<p style="${p}">Thanks for taking the Pulse Check for ${escapeHtml(contact.businessName)}. Here is your result.</p>
<div style="${h}">Your track</div>
<div style="margin:0 0 16px;font-family:'Instrument Serif',Georgia,serif;font-style:italic;font-size:40px;line-height:1.1;color:#FF7A00;">${track}</div>
<p style="${p}">${escapeHtml(trackCopy)}</p>
<div style="${h}">What this is based on</div>
<p style="${p}">Running the business without you: <strong style="color:#FFFFFF;">${dependency}</strong><br>
Cost, team and cash-flow pressure: <strong style="color:#FFFFFF;">${urgency}</strong></p>
<div style="${h}">What to do next</div>
<p style="${p}">A 30-minute discovery call is the fastest way to turn this into a plan. We will walk through your answers and point to the one or two things worth fixing first. Reply to this email and we will send you times that work.</p>
<p style="margin:24px 0 0;font-size:16px;line-height:1.6;color:#FFFFFF;">Systemize before you augment.<br><span style="color:#94A3B8;">The PulseLogica team</span></p>
</td></tr>
<tr><td style="padding:24px 32px 28px;">
<p style="margin:0;font-size:12px;line-height:1.6;color:#64748B;border-top:1px solid rgba(148,163,184,0.15);padding-top:16px;">You are getting this because you took the Pulse Check at pulselogica.com and asked us to email your result. Reply &quot;unsubscribe&quot; and we will stop.</p>
</td></tr>
</table>
</td></tr>
</table>
</body></html>`;

  return { subject, text, html };
}

export async function sendPulseCheckResultEmail(payload: PulseCheckPayload): Promise<void> {
  const resend = getResendClient();
  const { subject, text, html } = buildPulseCheckResultEmail(payload);

  const { error } = await resend.emails.send({
    from: PULSE_CHECK_FROM,
    to: payload.contact.email,
    replyTo: PULSE_CHECK_REPLY_TO,
    subject,
    text,
    html,
  });

  if (error) {
    throw new Error(`Resend email send failed: ${error.message}`);
  }
}
