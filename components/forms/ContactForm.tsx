"use client";

import { useState, type FormEvent } from "react";
import { company } from "@/data/company";
import { contact } from "@/data/contact";
import { draftBody, gmailUrl, mailtoUrl, type EmailDraft } from "@/lib/emailDraft";
import { submitToWeb3Forms } from "@/lib/web3forms";
import { EMAIL_RE, FormSuccess, Honeypot, SendError, PHONE_RE, SubmitButton, TextArea, TextField, type Errors } from "./fields";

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

const FIELDS = (v: Record<Key, string>) => ({
  Name: v.name,
  Company: v.company,
  Email: v.email,
  Phone: v.phone,
  Subject: v.subject,
  Message: v.message,
});

/** Contact form. Sends via Web3Forms; if that fails, offers a pre-filled email instead. */
export function ContactForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [bot, setBot] = useState(false);

  const set = (k: Key) => (v: string) => {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    const draft = buildDraft(values);
    const res = await submitToWeb3Forms(draft.subject, FIELDS(values), {
      replyTo: values.email.trim(),
      fromName: values.name.trim(),
      botcheck: bot,
    });
    setStatus(res.ok ? "sent" : "error");
    if (res.ok)
      setTimeout(() => document.getElementById("contact-form-top")?.scrollIntoView({ behavior: "smooth", block: "center" }), 50);
  };

  if (status === "sent")
    return (
      <div id="contact-form-top">
        <FormSuccess
          message="Thank you. Your message has been sent, and our team will get back to you soon."
          onReset={() => {
            setValues(empty);
            setStatus("idle");
          }}
        />
      </div>
    );

  const draft = buildDraft(values);

  return (
    <form id="contact-form-top" noValidate onSubmit={onSubmit} className="grid gap-x-10 gap-y-10 md:grid-cols-2">
      <Honeypot checked={bot} onChange={setBot} />
      <TextField id="contact-name" label="Full Name" required autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
      <TextField id="contact-company" label="Company Name" autoComplete="organization" value={values.company} onChange={set("company")} />
      <TextField id="contact-email" label="Email Address" type="email" required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
      <TextField id="contact-phone" label="Phone Number" type="tel" autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} />
      <TextField id="contact-subject" label="Subject" required value={values.subject} onChange={set("subject")} error={errors.subject} className="md:col-span-2" />
      <TextArea id="contact-message" label="Message" required value={values.message} onChange={set("message")} error={errors.message} className="md:col-span-2" />
      {status === "error" ? (
        <div className="md:col-span-2">
          <SendError gmailHref={gmailUrl(draft)} mailtoHref={mailtoUrl(draft)} email={contact.email.label} />
        </div>
      ) : null}
      <div className="flex flex-col gap-4 md:col-span-2 md:flex-row md:items-center md:justify-between">
        <p className="max-w-sm text-xs text-muted">Your message is sent securely to {contact.email.label}.</p>
        <SubmitButton loading={status === "sending"}>Send Message</SubmitButton>
      </div>
    </form>
  );
}
