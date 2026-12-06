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
    number: null as string | null,
    message: "Hello VARENO DEVELOPERS, I would like to discuss an infrastructure project.",
  },
  social: [
    { label: "LinkedIn", href: null as string | null },
    { label: "Instagram", href: null as string | null },
    { label: "Facebook", href: null as string | null },
  ],
};

export const demoFormMessage =
  "Thank you. Your form has been validated successfully. This is a demonstration form, and no enquiry has been transmitted.";
