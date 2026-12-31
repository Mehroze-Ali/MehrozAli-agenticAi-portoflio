/* Every link on the site lives here. Leave one empty ("") and its button does not appear. */

export const SITE_URL = "https://mehroz-agentic-ai.vercel.app";

export const links = {
  email: "mehroseali003@gmail.com",
  linkedin: "https://www.linkedin.com/in/mehrozali03/",
  github: "https://github.com/Mehroze-Ali",
  whatsapp: "https://wa.me/923219044719",
  /** Calendly or similar. Empty: "Get in touch" scrolls to Contact. */
  booking: "",
  /** https://getneuris.com/ did not answer when the site was built. Add it here once it is online. */
  neuris: "",
};

/** Per project. No github: the button opens the profile. No demo or video: nothing is shown. video is the YouTube id. */
export const projectLinks: Record<string, { github?: string; demo?: string; video?: string }> = {
  "shopify-store-agent": { video: "KUyd6Ps5emE" },
  "whatsapp-booking-agent": {},
  "support-voice-agent": { video: "rICfYdUu3kY" },
  "tickettriage-ai": { demo: "https://tickettriageai.vercel.app" },
  "audiotracer-ai": {},
  "urban-issues-classifier": { github: "https://github.com/Mehroze-Ali/CityWatch_MobileApp" },
  "enterprise-erp-system": {},
  "venture-car-renting": { github: "https://github.com/Mehroze-Ali/Venture_CarRentingApp" },
};

/** CVs in /public/cv. The first one opens first. pages: preview pictures named <file>-1.webp, <file>-2.webp and so on. */
export const cvs = [
  { label: "Master", file: "Mehrose_Ali_Master_CV", pages: 3, width: 1100, height: 1424 },
  { label: "AI Engineer", file: "Mehrose_Ali_AI_Engineer_CV", pages: 1, width: 1100, height: 1556 },
  { label: "App Developer", file: "Mehrose_Ali_App_Developer_CV", pages: 1, width: 1100, height: 1556 },
];
