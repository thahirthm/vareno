import { contact } from "@/data/contact";

export type EmailDraft = { subject: string; body: string; to?: string };
export type DraftTarget = "gmail" | "mail-app";

/** Phones and tablets open the visitor's own mail app; computers open Gmail compose. */
export function isMobileDevice() {
  if (typeof navigator === "undefined") return false;
  const ua = navigator.userAgent;
  const iPadOS = /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
  return /Android|iPhone|iPad|iPod|Mobile/i.test(ua) || iPadOS;
}

const recipient = (d: EmailDraft) => d.to ?? contact.email.label;

export function gmailUrl(d: EmailDraft) {
  const q = new URLSearchParams({ view: "cm", fs: "1", to: recipient(d), su: d.subject, body: d.body });
  return `https://mail.google.com/mail/?${q.toString()}`;
}

export function mailtoUrl(d: EmailDraft) {
  return `mailto:${recipient(d)}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`;
}

/** Opens the draft. Call directly from the submit handler so the browser treats it as a user action. */
export function openEmailDraft(d: EmailDraft): DraftTarget {
  if (isMobileDevice()) {
    window.location.href = mailtoUrl(d);
    return "mail-app";
  }
  const tab = window.open(gmailUrl(d), "_blank");
  if (tab) tab.opener = null;
  else window.location.href = gmailUrl(d); // pop-up blocked: open in this tab
  return "gmail";
}

/** Builds a readable plain-text email body from label/value pairs, skipping empty values. */
export function draftBody(intro: string, rows: [string, string][], message?: string) {
  const lines = rows.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
  return [intro, "", ...lines, ...(message ? ["", "Message:", message.trim()] : []), "", "—", "Sent from the website contact form"].join("\n");
}
