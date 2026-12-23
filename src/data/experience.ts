import type { Experience } from "../content/types";

/** Experience is ordered newest/current first and prioritizes the April 2026 resume. */
export const experience: Experience[] = [
  {
    id: "sevil-graduate-research-assistant",
    organization: "Sevil Research Group, University of West Florida",
    role: "Graduate Research Assistant",
    dates: { start: "2024-08", label: "Aug 2024 - Present" },
    location: "Pensacola, Florida, USA",
    summary:
      "Conducts multi-robot research, publishes and presents results, supports field demonstrations, and contributes to robotics outreach.",
    highlights: [
      "Prepared and submitted a $1,500 HMCSE Graduate Student Research Grant application as principal investigator; the project received full funding in 2025.",
      "Presented research at ASME IMECE 2025 and IEEE SoutheastCon 2025 and delivered an invited NMSU seminar to 30+ researchers.",
      "Ran a Unitree Go2 demonstration for approximately 320 attendees and robotics demonstrations for approximately 120 Pensacola Maker Faire attendees.",
      "Demonstrated Boston Dynamics Spot with two teammates for 100+ middle-school students and supervised a middle-school intern.",
    ],
    links: [
      {
        label: "NMSU invited seminar",
        href: "https://mae.nmsu.edu/news-events/2025/november/grad-seminar-series-dr-bhaavin-kishore-jogeshwar.html",
        external: true,
      },
    ],
  },
  {
    id: "sevil-research-technical-lead",
    organization: "Sevil Research Group, University of West Florida",
    role: "Research Technical Lead",
    dates: { start: "2024-08", label: "Aug 2024 - Present" },
    location: "Pensacola, Florida, USA",
    summary:
      "Leads scalable ROS2 rover integration, decentralized planning, simulation benchmarks, and multi-rover field operations for precision agriculture.",
    highlights: [
      "Architected an N-rover ROS2 stack with per-rover namespaces, two synchronized models, and four-sensor integration.",
      "Produced three stable coordinate transforms with GPS-based nonlinear state estimation.",
      "Directed three rovers through 105 GPS waypoints with obstacle-aware planning and 100% area completion.",
      "Developed fault-tolerant coordination that completed missions under 66% fleet loss.",
      "Across 20+ randomized scenarios, improved efficiency by 21% and completion time by 13% over a partitioned-column baseline.",
    ],
    links: [
      {
        label: "MultiAgentAgriCoverage repository",
        href: "https://github.com/sevilresearch/MultiAgentAgriCoverage",
        external: true,
      },
    ],
  },
  {
    id: "sevil-robotics-perception-engineer",
    organization: "Sevil Research Group, University of West Florida",
    role: "Robotics Perception Engineer",
    dates: { start: "2024-08", end: "2025-07", label: "Aug 2024 - Jul 2025" },
    location: "Pensacola, Florida, USA",
    summary:
      "Worked on visual egomotion, camera geometry, VIO, and perception-to-manipulation workflows for agricultural robotics.",
    highlights: [
      "Fused IMU cues into a visual-inertial odometry stack, improving accuracy by 28% over visual odometry.",
      "Benchmarked camera trajectory drift against GPS-RTK ground truth and documented approximately 0.70 m mean drift under over-optimization.",
      "Mapped 2D image targets into 3D grasp coordinates through calibration and registration.",
      "Reached 72% red and 64% silver chili detection and 76% pick-and-place success across 25 trials per color.",
    ],
  },
  {
    id: "wpi-imaging-ml-researcher",
    organization: "Neuroscience Lab, Worcester Polytechnic Institute",
    role: "Imaging ML Researcher",
    dates: { start: "2023-08", end: "2024-07", label: "Aug 2023 - Jul 2024" },
    location: "Worcester, Massachusetts, USA",
    summary:
      "Developed neuroimaging and machine-learning pipelines for age- and sex-aware Alzheimer's disease analysis.",
    highlights: [
      "Built a pipeline that segmented 815+ MRI scans into 95 regions and reduced per-scan processing from 3 hours to 1 minute.",
      "Used Random Forest and SMOTE to classify CN, MCI, and AD with 92.87% accuracy.",
      "Modeled nine demographic subgroups and identified age- and sex-related patterns hidden in aggregate data.",
      "Validated hippocampus and amygdala importance with 72% consistency across K-fold, stratified, and leave-one-out protocols.",
    ],
    links: [
      {
        label: "Neuroscience article",
        href: "https://www.sciencedirect.com/science/article/pii/S0306452225011777",
        external: true,
      },
    ],
  },
  {
    id: "wpi-global-lab-assistant",
    organization: "The Global Lab, Worcester Polytechnic Institute",
    role: "Lab Assistant",
    dates: { start: "2022-09", end: "2024-04", label: "Sep 2022 - Apr 2024" },
    location: "Worcester, Massachusetts, USA",
    summary:
      "Created and maintained research communication materials for the lab's project portfolio.",
    highlights: [
      "Designed media for 36 projects.",
      "Trained 11 lab members through Photoshop tutorials.",
      "Created and maintained eight lab web pages.",
      "Curated highlights from 300+ reports for multimedia project spotlights.",
    ],
  },
  {
    id: "wpi-openstem-technical-support-assistant",
    organization: "OpenSTEM, Worcester Polytechnic Institute",
    role: "Technical Support Assistant",
    dates: { start: "2022-09", end: "2023-06", label: "Sep 2022 - Jun 2023" },
    location: "Worcester, Massachusetts, USA",
    summary:
      "Supported educators and students using the XRP Robot Kit and its online curriculum.",
    highlights: [
      "Curated STEM curriculum and learning modules and supported 50+ educators and students with troubleshooting.",
      "Organized resources across Canvas, GitHub, and ReadTheDocs.",
    ],
  },
];

export default experience;
