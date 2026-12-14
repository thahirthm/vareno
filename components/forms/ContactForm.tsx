"use client";

import { useState, type FormEvent } from "react";
import { company } from "@/data/company";
import { contact } from "@/data/contact";
import { draftBody, gmailUrl, mailtoUrl, openEmailDraft, type DraftTarget, type EmailDraft } from "@/lib/emailDraft";
import { EMAIL_RE, FormSuccess, PHONE_RE, SubmitButton, TextArea, TextField, type Errors } from "./fields";

type Key = "name" | "company" | "email" | "phone" | "subject" | "message";
const empty: Record<Key, string> = { name: "", company: "", email: "", phone: "", subject: "", message: "" };

function validate(v: Record<Key, string>): Errors<Key> {
  const e: Errors<Key> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone.trim() && !PHONE_RE.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (v.subject.trim().length < 3) e.subject = "Please add a subject.";
  if (v.message.trim().length < 20) e.message = "Please write at least 20 characters.";
  return e;
}

function buildDraft(v: Record<Key, string>): EmailDraft {
  return {
    subject: `Website enquiry: ${v.subject.trim()}`,
    body: draftBody(
      `Hello ${company.name},`,
      [
        ["Name", v.name],
        ["Company", v.company],
        ["Email", v.email],
        ["Phone", v.phone],
        ["Subject", v.subject],
      ],
      v.message,
    ),
  };
}

/**
 * Contact form. On submit it opens a pre-filled email to the company:
 * Gmail compose on computers, the visitor's own mail app on phones.
 */
export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [sent, setSent] = useState<{ target: DraftTarget; draft: EmailDraft } | null>(null);

  const set = (k: Key) => (v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    const draft = buildDraft(values);
    setSent({ target: openEmailDraft(draft), draft });
  };

  if (sent)
    return (
      <FormSuccess
        message={
          sent.target === "gmail"
            ? "Your email is ready in Gmail. Please press Send there to deliver your message."
            : "Your email is ready in your mail app. Please press Send there to deliver your message."
        }
        onReset={() => {
          setValues(empty);
          setSent(null);
        }}
      >
        <p className="mt-5 text-sm leading-relaxed text-muted">
          Didn&rsquo;t open?{" "}
          <a href={gmailUrl(sent.draft)} target="_blank" rel="noreferrer" className="font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-gold-deep">
            Open in Gmail
          </a>{" "}
          or{" "}
          <a href={mailtoUrl(sent.draft)} className="font-semibold text-ink underline decoration-gold underline-offset-4 hover:text-gold-deep">
            use your email app
          </a>
          , or write to us directly at {contact.email.label}.
        </p>
      </FormSuccess>
    );

  return (
    <form noValidate onSubmit={onSubmit} className="grid gap-x-10 gap-y-10 md:grid-cols-2">
      <TextField id="contact-name" label="Full Name" required autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
      <TextField id="contact-company" label="Company Name" autoComplete="organization" value={values.company} onChange={set("company")} />
      <TextField id="contact-email" label="Email Address" type="email" required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
      <TextField id="contact-phone" label="Phone Number" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} />
      <TextField id="contact-subject" label="Subject" required value={values.subject} onChange={set("subject")} error={errors.subject} className="md:col-span-2" />
      <TextArea id="contact-message" label="Message" required value={values.message} onChange={set("message")} error={errors.message} className="md:col-span-2" />
      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="max-w-sm text-xs text-muted">Sending opens a pre-filled email to {contact.email.label}. Nothing is stored on this website.</p>
        <SubmitButton>Send Message</SubmitButton>
      </div>
    </form>
  );
}
