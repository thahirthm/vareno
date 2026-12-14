/**
 * Editable contact placeholders. Replace bracketed values with verified details.
 * Leave `href` as null until a real link exists.
 */
export const contact = {
  address: ["EEDEEYOU Iral, Kacheripadi", "Manjeri, Malappuram District", "Kerala, India"],
  phone: { label: "+91 91439 93444", href: "tel:+919143993444" as string | null },
  email: { label: "info@varenodevelopers.com", href: "mailto:info@varenodevelopers.com" as string | null },
  /**
   * Web3Forms access key: form submissions are emailed to the address registered with it.
   * This key is designed to be public (it can only send to that inbox).
   */
  web3formsKey: "32a02329-9ee2-4348-a623-946412827095",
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


/** Social profiles that have a real link. */
export const socialLinks = contact.social.filter((s): s is { label: string; href: string } => Boolean(s.href));
