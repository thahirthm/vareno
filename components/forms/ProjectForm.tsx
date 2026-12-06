"use client";

import { useState, type FormEvent, type ReactNode } from "react";
import { demoFormMessage } from "@/data/contact";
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

export function ProjectForm() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors<Key>>({});
  const [done, setDone] = useState(false);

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
    // Future integration point: send `values` to an API here.
    setDone(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (done)
    return (
      <FormSuccess
        message={demoFormMessage}
        onReset={() => {
          setValues(empty);
          setDone(false);
        }}
      />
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
          Demonstration form: details are validated in your browser only and are not transmitted or stored.
        </p>
        <SubmitButton>Submit Project Enquiry</SubmitButton>
      </div>
    </form>
  );
}
