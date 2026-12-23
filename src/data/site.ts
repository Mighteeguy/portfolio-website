import type { SiteConfig } from "../content/types";

export const site: SiteConfig = {
  name: "Bhaavin Jogeshwar",
  fullName: "Bhaavin Kishore Jogeshwar",
  title: "Bhaavin Jogeshwar - Portfolio",
  role: "Ph.D. student in Intelligent Systems & Robotics",
  institution: "University of West Florida",
  email: "bj83@students.uwf.edu",
  tagline: "Robots, visual experiments, motion, and whatever comes next.",
  description:
    "Bhaavin Jogeshwar makes robots, visual experiments, and other things shaped by curiosity, motion, and the pleasure of figuring something out.",
  locale: "en-US",
  resumeHref: "/downloads/Bhaavin_Jogeshwar_Resume_Apr2026.pdf",
  cvHref: "/downloads/Bhaavin_Jogeshwar_CV_Dec2025.pdf",
  personalHref: "/personal",
  primaryNavigation: [
    { label: "Work", href: "/work" },
    { label: "Publications", href: "/publications" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  todo: [
    "TODO: Add the production site URL before deployment.",
    "TODO: Add a social preview image after approved media is available.",
  ],
};

export default site;
