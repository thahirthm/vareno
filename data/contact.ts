/**
 * Editable contact placeholders. Replace bracketed values with verified details.
 * Leave `href` as null until a real link exists.
 */
export const contact = {
  address: ["EEDEEYOU Iral, Kacheripadi", "Manjeri, Malappuram District", "Kerala, India"],
  phone: { label: "+91 91439 93444", href: "tel:+919143993444" as string | null },
  email: { label: "info@varenodevelopers.com", href: "mailto:info@varenodevelopers.com" as string | null },
  hours: ["Monday – Friday: [09:00 – 18:00]", "Saturday: [By appointment]"],
  /**
   * WhatsApp chat button. Set `number` in international format, digits only
   * (country code + number, e.g. "9715XXXXXXXX"). While null, the button opens the Contact page.
   */
  whatsapp: {
    number: "919143993444" as string | null,
    message: "Hello VARENO DEVELOPERS, I would like to discuss an infrastructure project.",
  },
  /** Only entries with an href are shown on the site. */
  social: [
    { label: "LinkedIn", href: null as string | null },
    { label: "Instagram", href: "https://www.instagram.com/vareno_develepors/" as string | null },
    { label: "Facebook", href: "https://www.facebook.com/profile.php?id=61597482926254" as string | null },
  ],
};

export const demoFormMessage =
  "Thank you. Your form has been validated successfully. This is a demonstration form, and no enquiry has been transmitted.";

/** Social profiles that have a real link. */
export const socialLinks = contact.social.filter((s): s is { label: string; href: string } => Boolean(s.href));
