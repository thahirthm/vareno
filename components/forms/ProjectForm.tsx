"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { company } from "@/data/company";
import { contact } from "@/data/contact";
import { draftBody, gmailUrl, mailtoUrl, openEmailDraft, type DraftTarget, type EmailDraft } from "@/lib/emailDraft";
import { services } from "@/data/services";
import { EMAIL_RE, FormSuccess, PHONE_RE, SelectField, SubmitButton, TextArea, TextField, type Errors } from "./fields";

type Key =
  | "name"
  | "organization"
  | "email"
  | "phone"
  | "location"
  | "service"
  | "budget"
  | "timeline"
  | "description";

const empty: Record<Key, string> = {
  name: "",
  organization: "",
  email: "",
  phone: "",
  location: "",
  service: "",
  budget: "",
  timeline: "",
  description: "",
};

const serviceOptions = [...services.map((s) => s.title), "Multiple Services", "Other Infrastructure Requirements"];
const budgetOptions = ["Not yet defined", "Small-scale project", "Medium-scale project", "Large-scale project", "Prefer to discuss"];
const timelineOptions = ["As soon as possible", "Within 3 months", "3 – 6 months", "6 – 12 months", "More than 12 months", "Flexible"];

function validate(v: Record<Key, string>): Errors<Key> {
  const e: Errors<Key> = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!EMAIL_RE.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(v.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (v.location.trim().length < 2) e.location = "Please enter the project location.";
  if (!v.service) e.service = "Please choose the service you require.";
  if (!v.timeline) e.timeline = "Please choose an expected timeline.";
  if (v.description.trim().length < 30) e.description = "Please describe your project in at least 30 characters.";
  return e;
}

function Group({ index, title, children }: { index: string; title: string; children: ReactNode }) {
  return (
    <fieldset className="grid gap-x-10 gap-y-10 border-t border-line pt-10 md:grid-cols-2">
      <legend className="float-left mb-2 flex w-full items-baseline gap-4 md:col-span-2">
        <span className="font-serif text-lg text-gold-deep">{index}</span>
        <span className="t-h3">{title}</span>
      </legend>
      {children}
    </fieldset>
  );
}

function buildDraft(v: Record<Key, string>): EmailDraft {
  return {
    subject: `Project enquiry: ${v.service} – ${v.location.trim()}`,
    body: draftBody(
      `Hello ${company.name},`,
      [
        ["Name", v.name],
        ["Company / Organization", v.organization],
        ["Email", v.email],
        ["Phone", v.phone],
        ["Project location", v.location],
        ["Service required", v.service],
        ["Budget range", v.budget],
        ["Timeline", v.timeline],
      ],
      v.description,
    ).replace("Message:", "Project description:").replace("website contact form", "website project form"),
  };
}

/** Project enquiry form. Opens a pre-filled email: Gmail on computers, the mail app on phones. */
export function ProjectForm() {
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
      document.getElementById(`project-${first}`)?.focus();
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
            ? "Your project enquiry is ready in Gmail. Please press Send there to deliver it."
            : "Your project enquiry is ready in your mail app. Please press Send there to deliver it."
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
    <form noValidate onSubmit={onSubmit} className="space-y-16">
      <Group index="01" title="About you">
        <TextField id="project-name" label="Full Name" required autoComplete="name" value={values.name} onChange={set("name")} error={errors.name} />
        <TextField id="project-organization" label="Company or Organization" autoComplete="organization" value={values.organization} onChange={set("organization")} />
        <TextField id="project-email" label="Email Address" type="email" required autoComplete="email" value={values.email} onChange={set("email")} error={errors.email} />
        <TextField id="project-phone" label="Phone Number" type="tel" required autoComplete="tel" value={values.phone} onChange={set("phone")} error={errors.phone} />
      </Group>

      <Group index="02" title="Project details">
        <TextField id="project-location" label="Project Location" required value={values.location} onChange={set("location")} error={errors.location} hint="City, district or site description" />
        <SelectField id="project-service" label="Service Required" required options={serviceOptions} value={values.service} onChange={set("service")} error={errors.service} />
        <SelectField id="project-budget" label="Estimated Budget Range" options={budgetOptions} value={values.budget} onChange={set("budget")} />
        <SelectField id="project-timeline" label="Expected Project Timeline" required options={timelineOptions} value={values.timeline} onChange={set("timeline")} error={errors.timeline} />
      </Group>

      <Group index="03" title="Your idea">
        <TextArea
          id="project-description"
          label="Project Description"
          required
          rows={7}
          value={values.description}
          onChange={set("description")}
          error={errors.description}
          placeholder="Describe the site, the opportunity and what you would like to achieve."
          className="md:col-span-2"
        />
      </Group>

      <div className="flex flex-col gap-4 border-t border-line pt-10 md:flex-row md:items-center md:justify-between">
        <p className="max-w-sm text-xs text-muted">
          Submitting opens a pre-filled email to {contact.email.label}. Nothing is stored on this website.
        </p>
        <SubmitButton>Submit Project Enquiry</SubmitButton>
      </div>
    </form>
  );
}
