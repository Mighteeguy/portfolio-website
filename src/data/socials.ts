import type { SocialLink } from "../content/types";

export const socials: SocialLink[] = [
  {
    id: "email",
    label: "Email",
    href: "mailto:bj83@students.uwf.edu",
    ariaLabel: "Email Bhaavin Jogeshwar",
    visible: true,
    status: "published",
  },
  {
    id: "github",
    label: "GitHub",
    href: "https://github.com/Mighteeguy",
    handle: "Mighteeguy",
    ariaLabel: "Bhaavin Jogeshwar on GitHub",
    external: true,
    visible: true,
    status: "published",
  },
  {
    id: "google-scholar",
    label: "Google Scholar",
    href: "https://scholar.google.com/citations?user=6ZNg1p8AAAAJ&hl=en",
    ariaLabel: "Bhaavin Jogeshwar on Google Scholar",
    external: true,
    visible: true,
    status: "published",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/bhaavinjogeshwar/",
    handle: "bhaavinjogeshwar",
    ariaLabel: "Bhaavin Jogeshwar on LinkedIn",
    external: true,
    visible: true,
    status: "published",
  },
];

export default socials;
