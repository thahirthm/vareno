import { company } from "@/data/company";
import { contact } from "@/data/contact";

export type SubmitResult = { ok: true } | { ok: false; message: string };

/** Sends a form submission to Web3Forms, which emails it to the company inbox. */
export async function submitToWeb3Forms(
  subject: string,
  fields: Record<string, string>,
  opts: { replyTo: string; fromName: string; botcheck?: boolean },
): Promise<SubmitResult> {
  const clean = Object.fromEntries(Object.entries(fields).filter(([, v]) => v.trim()).map(([k, v]) => [k, v.trim()]));
  try {
    // Plain FormData (no custom headers) keeps this a "simple" request, avoiding a CORS preflight.
    const body = new FormData();
    body.append("access_key", contact.web3formsKey);
    body.append("subject", subject);
    body.append("from_name", `${opts.fromName} via ${company.name} website`);
    body.append("replyto", opts.replyTo);
    if (opts.botcheck) body.append("botcheck", "on");
    for (const [k, v] of Object.entries(clean)) body.append(k, v);
    const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
    const data = (await res.json().catch(() => null)) as { success?: boolean; message?: string } | null;
    if (res.ok && data?.success) return { ok: true };
    return { ok: false, message: data?.message ?? `Request failed (${res.status})` };
  } catch {
    return { ok: false, message: "Network error" };
  }
}
