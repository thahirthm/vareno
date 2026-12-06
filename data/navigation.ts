import type { NavItem } from "@/types";

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Company",
    href: "/about-us/",
    children: [
      { label: "About Us", href: "/about-us/", description: "Who we are and what we value" },
      { label: "Vision & Mission", href: "/vision-mission/", description: "The purpose behind our work" },
      { label: "Our Approach", href: "/our-approach/", description: "From discovery to delivery" },
    ],
  },
  { label: "Services", href: "/services/" },
  { label: "Innovation", href: "/concept-innovation/" },
  { label: "Projects", href: "/projects/" },
  { label: "Contact", href: "/contact-us/" },
];

/** Flat list of every page — used by the mobile menu, footer and sitemap. */
export const allPages: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Vision & Mission", href: "/vision-mission/" },
  { label: "Services & Solutions", href: "/services/" },
  { label: "Our Approach", href: "/our-approach/" },
  { label: "Concept & Innovation", href: "/concept-innovation/" },
  { label: "Projects", href: "/projects/" },
  { label: "Contact Us", href: "/contact-us/" },
  { label: "Start a Project", href: "/start-a-project/" },
];

export const ctaLink: NavItem = { label: "Start a Project", href: "/start-a-project/" };
