/**
 * Editable contact placeholders. Replace bracketed values with verified details.
 * Leave `href` as null until a real link exists.
 */
export const contact = {
  address: ["[Office address line 1]", "[City, State, Postal code]", "[Country]"],
  phone: { label: "[+00 00000 00000]", href: null as string | null },
  email: { label: "[hello@your-domain.com]", href: null as string | null },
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
