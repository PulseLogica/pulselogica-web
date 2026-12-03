import { NextRequest, NextResponse } from "next/server";
import { createClickUpTask, createClickUpProspectSubpage } from "@/lib/clickup";
import { sendPulseCheckResultEmail } from "@/lib/email";
import { notifyFoundersOfPulseCheck } from "@/lib/slack";
import { logError } from "@/lib/logger";
import { contactSchema } from "@/components/PulseCheck/utils/schema";
import type { PulseCheckPayload } from "@/types/pulse-check-types";

async function syncToGoogleSheets(payload: PulseCheckPayload) {
  const webhookUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;

  if (!webhookUrl) {
    throw new Error("GOOGLE_SHEETS_WEBHOOK_URL is not configured");
  }

  const upstream = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!upstream.ok) {
    throw new Error(`Upstream responded with ${upstream.status}`);
  }
}

export async function POST(req: NextRequest) {
  let body: PulseCheckPayload;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsedContact = contactSchema.safeParse(body?.contact);
  if (!parsedContact.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid contact details", issues: parsedContact.error.issues },
      { status: 400 }
    );
  }

  const payload: PulseCheckPayload = {
    ...body,
    contact: { ...parsedContact.data, consentAt: new Date().toISOString() },
  };

  const clickupTask = createClickUpTask(payload);
  const founderNotification = clickupTask
    .then((task) => task?.url ?? null, () => null)
    .then((taskUrl) => notifyFoundersOfPulseCheck(payload, taskUrl));

  const [sheetsResult, clickupResult, prospectSubpageResult, slackResult, emailResult] =
    await Promise.allSettled([
      syncToGoogleSheets(payload),
      clickupTask,
      createClickUpProspectSubpage(payload),
      founderNotification,
      sendPulseCheckResultEmail(payload),
    ]);

  const failures = {
    google_sheets: sheetsResult,
    clickup_task: clickupResult,
    clickup_prospect_subpage: prospectSubpageResult,
    slack_founders: slackResult,
    result_email: emailResult,
  };
  for (const [step, result] of Object.entries(failures)) {
    if (result.status === "rejected") {
      logError("pulse_check_step_failed", { step }, result.reason);
    }
  }

  return NextResponse.json({
    ok: true,
    clickupTaskId: clickupResult.status === "fulfilled" ? clickupResult.value.id : null,
  });
}
