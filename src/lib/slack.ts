import type { PulseCheckPayload } from "@/types/pulse-check-types";
import { logWarn } from "@/lib/logger";

/** chat.postMessage as Pip. Throws when Slack is unreachable or rejects the post. */
async function postToSlack(token: string, channel: string, text: string): Promise<void> {
  const res = await fetch("https://slack.com/api/chat.postMessage", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ channel, text, unfurl_links: false }),
    signal: AbortSignal.timeout(10_000),
  });
  const body = (await res.json()) as { ok: boolean; error?: string };
  if (!body.ok) throw new Error(`slack chat.postMessage rejected: ${body.error ?? `HTTP ${res.status}`}`);
}

/** Escapes Slack mrkdwn control characters in user-supplied text. */
function esc(value: string) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function buildPulseCheckSlackText(payload: PulseCheckPayload, clickupTaskUrl: string | null) {
  const { contact, track, hotLead, depAvg, urgAvg, overall } = payload;
  const headline = [
    `🫀 New Pulse Check: *${esc(contact.name)}*, ${esc(contact.businessName)}`,
    `Track: *${track}*`,
    ...(hotLead ? ["🔥 Hot lead"] : []),
  ].join("  ·  ");

  return [
    headline,
    `Dependency ${depAvg.toFixed(2)} · Urgency ${urgAvg.toFixed(2)} · Overall ${overall.toFixed(2)}`,
    [contact.email, contact.website].filter(Boolean).map((v) => esc(v as string)).join(" · "),
    ...(clickupTaskUrl ? [`<${clickupTaskUrl}|Open in ClickUp>`] : []),
  ].join("\n");
}

/** Pip posts a new Pulse Check submission to #founders. Skips (with a warning) when not configured. */
export async function notifyFoundersOfPulseCheck(payload: PulseCheckPayload, clickupTaskUrl: string | null) {
  const token = process.env.SLACK_BOT_TOKEN;
  const channel = process.env.SLACK_FOUNDERS_CHANNEL_ID;

  if (!token || !channel) {
    logWarn("pulse_check_slack_skipped", { reason: "SLACK_BOT_TOKEN or SLACK_FOUNDERS_CHANNEL_ID not set" });
    return;
  }

  await postToSlack(token, channel, buildPulseCheckSlackText(payload, clickupTaskUrl));
}
