import type { Video } from "../types";

/**
 * Video URLs and media were not supplied. These explicit TODO entries reserve
 * space for demonstrations without implying that a particular recording exists.
 */
export const videos: Video[] = [
  {
    id: "multi-robot-field-deployment-todo",
    title: "TODO: Add multi-robot field deployment video",
    provider: "todo",
    status: "todo",
    projectSlug: "multi-robot-autonomy-for-precision-agriculture",
    projectTitle: "Multi-Robot Autonomy for Precision Agriculture",
    sortOrder: 1,
    todo: [
      "TODO: Add a YouTube, Vimeo, or local MP4 source.",
      "TODO: Add a poster image, duration, caption, and viewing context.",
    ],
  },
  {
    id: "decentralized-coordination-todo",
    title: "TODO: Add resilient decentralized coordination demonstration",
    provider: "todo",
    status: "todo",
    projectSlug: "resilient-decentralized-agricultural-coordination",
    projectTitle: "Resilient Decentralized Agricultural Coordination",
    sortOrder: 2,
    todo: [
      "TODO: Add a YouTube, Vimeo, or local MP4 source.",
      "TODO: Explain what the viewer should notice about coordination and fault tolerance.",
      "TODO: Add a poster image, duration, and caption.",
    ],
  },
  {
    id: "chili-harvesting-todo",
    title: "TODO: Add vision-guided chili pepper harvesting demonstration",
    provider: "todo",
    status: "todo",
    projectSlug: "vision-guided-chili-pepper-harvesting",
    projectTitle: "Vision-Guided Chili Pepper Harvesting",
    sortOrder: 3,
    todo: [
      "TODO: Add a YouTube, Vimeo, or local MP4 source.",
      "TODO: Explain what the viewer should notice about perception and manipulation.",
      "TODO: Add a poster image, duration, and caption.",
    ],
  },
  {
    id: "coverage-planning-todo",
    title: "TODO: Add multi-agent coverage-planning simulation video",
    provider: "todo",
    status: "todo",
    projectSlug: "multi-agent-coverage-planning",
    projectTitle: "Multi-Agent Coverage Planning",
    sortOrder: 4,
    todo: [
      "TODO: Add a YouTube, Vimeo, or local MP4 source.",
      "TODO: Add a poster image, duration, caption, and viewing context.",
    ],
  },
  {
    id: "object-retrieval-ugv-todo",
    title: "TODO: Add domestic object-retrieval UGV demonstration",
    provider: "todo",
    status: "todo",
    projectSlug: "domestic-object-retrieval-ugv",
    projectTitle: "Domestic Object-Retrieval UGV",
    sortOrder: 5,
    todo: [
      "TODO: Add a YouTube, Vimeo, or local MP4 source if this project is featured.",
      "TODO: Add a poster image, duration, caption, and viewing context.",
    ],
  },
];

export default videos;
