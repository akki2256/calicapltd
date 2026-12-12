/**
 * Single source for Calicon NAP, form copy, and contact-related constants.
 */
import { PILLARS } from "@/lib/brand-architecture";

export const CALICON_SITE_NAME = "Calicon";

export const calicapContact = {
  brand: CALICON_SITE_NAME,
  /** Public mailto / NAP display. Form delivery uses CONTACT_INBOX_EMAIL server-side only. */
  email: "communications@calicon.in",
  /** Public phone for NAP, tel: links, and schema telephone. */
  phone: {
    display: "+91 99107 46730",
    e164: "+919910746730",
  },
  /** WhatsApp chat on the public phone number. */
  whatsappHref: "https://wa.me/919910746730",
  locale: "en_US",
  footerBlurb:
    "Technology built around what needs to happen next — from ideas and problems to digital products, practical automation, and everything that comes after launch.",
  footerTagline: "Think with us. Build with us. Grow with us.",
  footerCtaPrompt: "Have an idea, problem, or project in mind?",
  footerCtaBody: "Tell us what's happening.",
  footerCtaLabel: "Tell us your problem",
  footerCtaHref: "/contact",
  /** Update hrefs when live profiles are ready */
  social: [
    { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/calicon" },
    { id: "x", label: "X", href: "https://x.com/calicon" },
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/calicon" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/calicon" },
  ] as const,
  formSuccess: {
    title: "Thanks for reaching out.",
    body: "We'll review your requirements and someone from our team will contact you.",
  },
} as const;

export const calicapFooterLinks = [
  ...PILLARS.map((p) => ({ href: p.href, label: p.label })),
  { href: "/work", label: "Work" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy" },
] as const;

export const calicapQuickLinks = [
  { href: "/faqs", label: "FAQs" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
] as const;
