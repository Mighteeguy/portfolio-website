import type { Interest } from "../content/types";

/** Personal interests named in the supplied brief; descriptions remain editable TODOs. */
export const interests: Interest[] = [
  {
    id: "digital-art",
    title: "Digital art",
    status: "todo",
    href: "/personal#artwork",
    featured: true,
    todo: [
      "TODO: Add a short personal note and artwork only when Bhaavin supplies it.",
    ],
  },
  {
    id: "formula-1",
    title: "Formula 1",
    status: "todo",
    featured: true,
    todo: ["TODO: Add a short personal note about this interest."],
  },
  {
    id: "sim-racing",
    title: "Sim racing",
    status: "todo",
    featured: true,
    todo: ["TODO: Add a short personal note about this interest."],
  },
  {
    id: "cycling",
    title: "Cycling",
    status: "todo",
    todo: ["TODO: Add a short personal note about this interest."],
  },
  {
    id: "squash",
    title: "Squash",
    status: "todo",
    todo: ["TODO: Add a short personal note about this interest."],
  },
  {
    id: "design",
    title: "Design",
    status: "todo",
    todo: [
      "TODO: Add examples or a short note when factual material is available.",
    ],
  },
  {
    id: "photography",
    title: "Photography",
    status: "todo",
    todo: ["TODO: Add photographs or a short note when Bhaavin supplies them."],
  },
  {
    id: "technical-outreach",
    title: "Robotics and STEM outreach",
    status: "todo",
    featured: true,
    todo: ["TODO: Add verified outreach examples from the resume or CV."],
  },
  {
    id: "technical-communication",
    title: "Technical communication",
    status: "todo",
    todo: ["TODO: Add verified communication or presentation examples."],
  },
];

export default interests;
