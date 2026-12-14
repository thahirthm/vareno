import { contact } from "@/data/contact";

/** Pre-filled email links, used as a fallback if a form cannot be sent. */
export type EmailDraft = { subject: string; body: string; to?: string };
const recipient = (d: EmailDraft) => d.to ?? contact.email.label;

export function gmailUrl(d: EmailDraft) {
  const q = new URLSearchParams({ view: "cm", fs: "1", to: recipient(d), su: d.subject, body: d.body });
  return `https://mail.google.com/mail/?${q.toString()}`;
}

export function mailtoUrl(d: EmailDraft) {
  return `mailto:${recipient(d)}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.body)}`;
}

/** Builds a readable plain-text email body from label/value pairs, skipping empty values. */
export function draftBody(intro: string, rows: [string, string][], message?: string) {
  const lines = rows.filter(([, v]) => v.trim()).map(([k, v]) => `${k}: ${v.trim()}`);
  return [intro, "", ...lines, ...(message ? ["", "Message:", message.trim()] : []), "", "—", "Sent from the website contact form"].join("\n");
}
