import type { Education } from "../content/types";

export const education: Education[] = [
  {
    id: "uwf-phd-intelligent-systems-robotics",
    institution: "University of West Florida",
    degree: "Doctor of Philosophy",
    field: "Intelligent Systems & Robotics",
    dates: { end: "2028-08", label: "Expected Aug 2028" },
    location: "Pensacola, Florida, USA",
    details: [
      "GPA: 4.00/4.00",
      "Coursework: Foundations of Robotics; Foundation of Intelligent Systems; Research Methods in Intelligent Systems and Robotics.",
    ],
  },
  {
    id: "wpi-ms-robotics-engineering",
    institution: "Worcester Polytechnic Institute",
    degree: "Master of Science",
    field: "Robotics Engineering",
    dates: { end: "2024-08", label: "Aug 2024" },
    location: "Worcester, Massachusetts, USA",
    details: [
      "GPA: 3.90/4.00",
      "Thesis: Neuroanatomical-Based Machine Learning Prediction of Alzheimer's Disease Across Sex and Age.",
      "Coursework: Motion Planning; Reinforcement Learning; Vision-based Robotic Manipulation; Robot Control; Legged Robotics.",
    ],
  },
  {
    id: "mit-btech-mechatronics",
    institution: "Manipal Institute of Technology",
    degree: "Bachelor of Technology",
    field: "Mechatronics Engineering",
    dates: { end: "2022-05", label: "May 2022" },
    location: "Karnataka, India",
    details: ["GPA: 8.85/10.00", "Minor in Robotics and Automation."],
  },
];

export default education;
