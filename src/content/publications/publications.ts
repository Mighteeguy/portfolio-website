import type { Publication } from "../types";

/** Publication records verified against the April 2026 resume. */
export const publications: Publication[] = [
  {
    id: "neuroanatomical-ml-alzheimers-neuroscience-2026",
    title:
      "Neuroanatomical-based machine learning prediction of Alzheimer's Disease across sex and age",
    authors: ["Bhaavin K. Jogeshwar", "Senbao Lu", "Benjamin C. Nephew"],
    venue: "Neuroscience, volume 594, pages 95-112",
    year: 2026,
    type: "journal article",
    paperUrl:
      "https://www.sciencedirect.com/science/article/pii/S0306452225011777",
    citation:
      "Jogeshwar, B. K., Lu, S., & Nephew, B. C. (2026). Neuroanatomical-based machine learning prediction of Alzheimer's Disease across sex and age. Neuroscience, 594, 95-112.",
    associatedProject:
      "neuroanatomical-machine-learning-for-alzheimers-disease",
    featured: true,
    status: "published",
    todo: ["TODO: Add the verified DOI and BibTeX if desired."],
  },
  {
    id: "multi-agent-coverage-planning-asme-imece-2025",
    title:
      "Multi-Agent Coverage Planning for Agricultural Soil and Crop Monitoring",
    authors: ["Bhaavin K. Jogeshwar", "H. E. Sevil", "M. Haghshenas-Jaryani"],
    venue:
      "ASME International Mechanical Engineering Congress and Exposition, volume 89367, V005T08A046",
    year: 2025,
    type: "conference paper",
    paperUrl:
      "https://asmedigitalcollection.asme.org/IMECE/proceedings-abstract/IMECE2025/89367/1231167",
    citation:
      "Jogeshwar, B. K., Sevil, H. E., & Haghshenas-Jaryani, M. (2025, November). Multi-Agent Coverage Planning for Agricultural Soil and Crop Monitoring. In ASME International Mechanical Engineering Congress and Exposition (Vol. 89367, p. V005T08A046). American Society of Mechanical Engineers.",
    associatedProject: "resilient-decentralized-agricultural-coordination",
    featured: true,
    status: "published",
    todo: ["TODO: Add the verified DOI and BibTeX if desired."],
  },
  {
    id: "domestic-object-retrieval-ugv-southeastcon-2025",
    title:
      "Design and Development of a Small UGV for Object Retrieval in Domestic Environments",
    authors: ["Bhaavin K. Jogeshwar", "Joshua Bohannon", "Hakki Erhan Sevil"],
    venue: "IEEE SoutheastCon 2025, pages 537-542",
    year: 2025,
    type: "conference paper",
    paperUrl: "https://ieeexplore.ieee.org/document/10971595",
    citation:
      "Jogeshwar, B. K., Bohannon, J., & Sevil, H. E. (2025, March). Design and Development of a Small UGV for Object Retrieval in Domestic Environments. In SoutheastCon 2025 (pp. 537-542). IEEE.",
    associatedProject: "domestic-object-retrieval-ugv",
    featured: true,
    status: "published",
    todo: ["TODO: Add the verified DOI and BibTeX if desired."],
  },
  {
    id: "neuroanatomical-ml-alzheimers-thesis-2024",
    title:
      "Neuroanatomical-Based Machine Learning Prediction of Alzheimer's Disease Across Sex and Age",
    authors: ["Bhaavin K. Jogeshwar"],
    venue: "Worcester Polytechnic Institute master's thesis",
    year: 2024,
    type: "thesis",
    paperUrl: "https://digital.wpi.edu/downloads/7w62fd47j",
    citation:
      "Jogeshwar, B. K. (2024). Neuroanatomical-Based Machine Learning Prediction of Alzheimer's Disease Across Sex and Age (Master's thesis, Worcester Polytechnic Institute).",
    associatedProject:
      "neuroanatomical-machine-learning-for-alzheimers-disease",
    featured: false,
    status: "published",
    todo: [
      "TODO: Add a repository landing-page URL if WPI provides one in addition to the verified download.",
    ],
  },
  {
    id: "multi-agent-3d-mapping-rcaai-2022",
    title: "3D Mapping Using Multi-agent Systems",
    authors: [
      "Bhaavin K. Jogeshwar",
      "Baisravan HomChaudhuri",
      "Sivayazi Kappagantula",
    ],
    venue:
      "International Conference on Robotics, Control, Automation and Artificial Intelligence, pages 39-51",
    year: 2022,
    type: "conference paper",
    paperUrl: "https://link.springer.com/chapter/10.1007/978-981-99-4634-1_4",
    citation:
      "Jogeshwar, B. K., HomChaudhuri, B., & Kappagantula, S. (2022, November). 3D Mapping Using Multi-agent Systems. In International Conference on Robotics, Control, Automation and Artificial Intelligence (pp. 39-51). Springer Nature Singapore.",
    associatedProject: "multi-agent-3d-mapping",
    featured: true,
    status: "published",
    todo: ["TODO: Add the verified chapter DOI and BibTeX if desired."],
  },
  {
    id: "mobile-robot-path-planning-ifac-2022",
    title: "Algorithms for Path Planning on Mobile Robots",
    authors: ["Bhaavin K. Jogeshwar", "K. Lochan"],
    venue: "IFAC-PapersOnLine, volume 55, issue 1, pages 94-100",
    year: 2022,
    type: "conference paper",
    paperUrl:
      "https://www.sciencedirect.com/science/article/pii/S2405896322000167",
    citation:
      "Jogeshwar, B. K., & Lochan, K. (2022). Algorithms for Path Planning on Mobile Robots. IFAC-PapersOnLine, 55(1), 94-100.",
    featured: true,
    status: "published",
    todo: [
      "TODO: Add the verified DOI and BibTeX if desired.",
      "TODO: Associate this output if a mobile-robot path-planning case study is added later.",
    ],
  },
];

export default publications;
