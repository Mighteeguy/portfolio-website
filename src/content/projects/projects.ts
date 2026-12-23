import type { Project } from "../types";

const aprilResume = "Bhaavin_Jogeshwar_Resume_Apr2026.pdf";
const decemberCv = "CV_Dec2025.pdf";

/**
 * Manually curated case studies. Exactly four entries are featured on the
 * homepage; `homepageOrder` is intentionally omitted from supporting work.
 */
export const projects: Project[] = [
  {
    title: "Multi-Robot Autonomy for Precision Agriculture",
    slug: "multi-robot-autonomy-for-precision-agriculture",
    summary:
      "A scalable ROS2 rover stack for repeatable simulation and field operations in agricultural coverage missions.",
    problem:
      "Coordinate multiple sensor-equipped rovers across shared agricultural work areas without frame conflicts or incomplete coverage.",
    whyItMatters:
      "Reliable multi-robot coverage can distribute field monitoring work while preserving a consistent view of robot state and mission progress.",
    role: "Research Technical Lead, Sevil Research Group",
    dates: { start: "2024-08", label: "Aug 2024 - Present" },
    status: "published",
    featured: true,
    homepageOrder: 1,
    technologies: [
      "ROS2",
      "Python",
      "Ignition Gazebo",
      "GPS",
      "Nonlinear state estimation",
      "RViz",
      "URDF/SDF",
    ],
    metrics: [
      {
        label: "Field team",
        value: "3 rovers",
        context: "Coordinated during field operations.",
        source: aprilResume,
      },
      {
        label: "Mission plan",
        value: "105 GPS waypoints",
        context: "Executed with obstacle-aware path planning.",
        source: aprilResume,
      },
      {
        label: "Area completion",
        value: "100%",
        context: "Reported for the three-rover field operation.",
        source: aprilResume,
      },
      {
        label: "Sensor integration",
        value: "4 sensors",
        context: "Integrated into a namespace-based N-rover stack.",
        source: aprilResume,
      },
    ],
    collaborators: [
      "Sevil Research Group",
      "New Mexico State University collaborators",
    ],
    institutions: ["University of West Florida", "New Mexico State University"],
    publicationLinks: [
      {
        label: "ASME IMECE 2025 paper",
        href: "/publications#multi-agent-coverage-planning-asme-imece-2025",
      },
    ],
    repositoryLinks: [
      {
        label: "MultiAgentAgriCoverage on GitHub",
        href: "https://github.com/sevilresearch/MultiAgentAgriCoverage",
        external: true,
      },
    ],
    videoIds: ["multi-robot-field-deployment-todo"],
    architecture:
      "Per-rover ROS2 namespaces isolate rover models and sensor streams while localization and coordination layers maintain shared mission state.",
    technicalApproach:
      "Built synchronized rover models, integrated IMU, LiDAR, and GPS data, and generated stable coordinate transforms for navigation and visualization.",
    implementationDecisions: [
      "Use per-rover namespaces so the stack scales beyond a single vehicle.",
      "Unify transform frames to avoid conflicting /tf data in RViz.",
      "Convert URDF assets to SDF for the Ignition Gazebo simulation workflow.",
    ],
    challenges: [
      "Closing the simulation-to-field gap",
      "Maintaining consistent transforms across rovers",
    ],
    currentStatus:
      "Collaboration with New Mexico State University is extending the decentralized logic to physical rover deployments.",
    relatedProjects: [
      "resilient-decentralized-agricultural-coordination",
      "vision-guided-chili-pepper-harvesting",
    ],
    todo: [
      "TODO: Add a verified field-deployment video and poster image.",
      "TODO: Add an architecture figure showing namespaces, transforms, and sensor flow.",
      "TODO: Add approved field and simulation images with factual alt text.",
    ],
  },
  {
    title: "Resilient Decentralized Agricultural Coordination",
    slug: "resilient-decentralized-agricultural-coordination",
    summary:
      "A fault-tolerant decentralized planner that lets agricultural robots redistribute work after severe fleet loss.",
    problem:
      "Centralized or rigidly partitioned coverage plans can deadlock or leave work unfinished when robots fail during a mission.",
    whyItMatters:
      "Field robots need to finish useful work despite failures, changing occupancy, and incomplete local information.",
    role: "Lead developer and researcher",
    dates: { start: "2025-02", label: "Feb 2025 - Present" },
    status: "published",
    featured: true,
    homepageOrder: 2,
    technologies: [
      "Python",
      "Decentralized planning",
      "A* pathfinding",
      "Shared memory",
      "Helper behaviors",
      "Matplotlib",
    ],
    metrics: [
      {
        label: "Fault tolerance",
        value: "100% mission completion",
        context: "Maintained under 66% fleet loss.",
        source: aprilResume,
      },
      {
        label: "Efficiency",
        value: "+21%",
        context: "Compared with the partitioned-column baseline.",
        source: aprilResume,
      },
      {
        label: "Completion time",
        value: "13% faster",
        context: "Compared with the partitioned-column baseline.",
        source: aprilResume,
      },
      {
        label: "Evaluation",
        value: "20+ randomized scenarios",
        context:
          "Mission-throughput benchmark set; failure modes were also studied across 50+ environments.",
        source: aprilResume,
      },
    ],
    collaborators: [
      "Sevil Research Group",
      "New Mexico State University collaborators",
    ],
    institutions: ["University of West Florida", "New Mexico State University"],
    publicationLinks: [
      {
        label: "ASME IMECE 2025 paper",
        href: "/publications#multi-agent-coverage-planning-asme-imece-2025",
      },
    ],
    repositoryLinks: [
      {
        label: "MultiAgentAgriCoverage on GitHub",
        href: "https://github.com/sevilresearch/MultiAgentAgriCoverage",
        external: true,
      },
    ],
    videoIds: ["decentralized-coordination-todo"],
    architecture:
      "Robots use decentralized task logic, shared mission memory, and helper behaviors to recover unfinished work without a single central planner.",
    technicalApproach:
      "Progressed from a grid-based farming simulator to repeated scenario benchmarks that compare decentralized recovery with a partitioned-column baseline.",
    implementationDecisions: [
      "Allow agents to reprioritize planting and watering tasks from observed mission state.",
      "Add spatial occupancy limits and deadlock prevention to decentralized A* navigation.",
      "Track distance, revisits, completion time, and unfinished work across randomized trials.",
    ],
    challenges: [
      "Deadlock under competing local plans",
      "Work redistribution after multiple robot failures",
    ],
    currentStatus:
      "The planner is being prepared for deployment on physical rovers with NMSU collaborators.",
    relatedProjects: ["multi-robot-autonomy-for-precision-agriculture"],
    todo: [
      "TODO: Add a fault-injection demonstration video and poster image.",
      "TODO: Add an architecture diagram for shared memory, helper behaviors, and task reassignment.",
      "TODO: Add approved benchmark plots for the baseline comparison.",
    ],
  },
  {
    title: "Vision-Guided Chili Pepper Harvesting",
    slug: "vision-guided-chili-pepper-harvesting",
    summary:
      "A perception-to-manipulation workflow that detects colored peppers, maps image targets into 3D, and executes selective pick-and-place.",
    problem:
      "Clustered fruit, partial occlusion, and camera-to-robot registration make repeatable selective harvesting difficult.",
    whyItMatters:
      "Selective harvesting requires perception and manipulation to agree on a reliable grasp target rather than treating detection as an isolated task.",
    role: "Robotics Perception Engineer, Sevil Research Group",
    dates: { start: "2024-08", end: "2025-07", label: "Aug 2024 - Jul 2025" },
    status: "published",
    featured: true,
    homepageOrder: 3,
    technologies: [
      "Python",
      "Structural Similarity Index",
      "Color-based segmentation",
      "Zhang camera calibration",
      "SolvePnP",
      "Inverse kinematics",
      "3D registration",
    ],
    metrics: [
      {
        label: "Red pepper detection",
        value: "72%",
        context: "Measured on clustered fruit.",
        source: aprilResume,
      },
      {
        label: "Silver pepper detection",
        value: "64%",
        context: "Measured on clustered fruit.",
        source: aprilResume,
      },
      {
        label: "Pick-and-place success",
        value: "76%",
        context: "Validated across 25 trials per chili color.",
        source: aprilResume,
      },
    ],
    collaborators: ["Sevil Research Group"],
    institutions: ["University of West Florida"],
    repositoryLinks: [
      {
        label: "TODO: Add verified project repository",
        todo: "TODO: Add a repository URL only after it is confirmed for this project.",
      },
    ],
    videoIds: ["chili-harvesting-todo"],
    architecture:
      "An onboard camera feeds color and similarity checks; calibrated 2D image points are registered into 3D grasp coordinates for inverse-kinematics execution.",
    technicalApproach:
      "Combined camera calibration, SolvePnP registration, image filtering, and a two-step visual targeting workflow with repeatable arm control.",
    implementationDecisions: [
      "Use calibration and 3D registration instead of treating image coordinates as robot coordinates.",
      "Separate visual targeting into two steps to reduce mis-grasps under partial occlusion.",
      "Report detection and retrieval performance separately.",
    ],
    challenges: [
      "Clustered fruit",
      "Partial occlusion",
      "Camera-to-arm registration",
    ],
    currentStatus:
      "Selective harvesting performance was validated in repeated trials for red and silver peppers.",
    relatedProjects: [
      "domestic-object-retrieval-ugv",
      "multi-robot-autonomy-for-precision-agriculture",
    ],
    todo: [
      "TODO: Add a verified repository URL.",
      "TODO: Add the harvesting demonstration video, poster, and caption.",
      "TODO: Add an architecture figure for detection, registration, and grasp execution.",
      "TODO: Add approved calibration and trial media.",
    ],
  },
  {
    title: "Neuroanatomical Machine Learning for Alzheimer's Disease",
    slug: "neuroanatomical-machine-learning-for-alzheimers-disease",
    summary:
      "A demographic subgroup analysis that uses structural MRI features to distinguish cognitive states and identify stable neuroanatomical signals.",
    problem:
      "Aggregate models can hide sex- and age-related neuroanatomical patterns that may matter for Alzheimer's disease prediction.",
    whyItMatters:
      "Subgroup-aware analysis can expose patterns that disappear when heterogeneous patient populations are modeled together.",
    role: "Imaging ML Researcher and M.S. thesis author",
    dates: { start: "2023-08", end: "2024-07", label: "Aug 2023 - Jul 2024" },
    status: "published",
    featured: true,
    homepageOrder: 4,
    technologies: [
      "Python",
      "Random Forest",
      "SMOTE",
      "BIDS",
      "Clinica",
      "FastSurfer",
      "FreeSurfer",
    ],
    metrics: [
      {
        label: "Classification accuracy",
        value: "92.87%",
        context: "Distinguished CN, MCI, and AD using structural features.",
        source: aprilResume,
      },
      {
        label: "MRI preparation",
        value: "3,000+ scans",
        context:
          "Preprocessed and standardized from ADNI using BIDS and Clinica.",
        source: decemberCv,
      },
      {
        label: "Segmentation pipeline",
        value: "815+ scans / 95 regions",
        context: "Reduced processing time from 3 hours to 1 minute per scan.",
        source: aprilResume,
      },
      {
        label: "Subgroup analysis",
        value: "9 demographic groups",
        context:
          "Revealed age- and sex-related patterns hidden in aggregate data.",
        source: aprilResume,
      },
    ],
    collaborators: ["Senbao Lu", "Benjamin C. Nephew"],
    institutions: ["Worcester Polytechnic Institute"],
    publicationLinks: [
      {
        label: "Neuroscience journal article",
        href: "/publications#neuroanatomical-ml-alzheimers-neuroscience-2026",
      },
      {
        label: "WPI master's thesis",
        href: "/publications#neuroanatomical-ml-alzheimers-thesis-2024",
      },
    ],
    repositoryLinks: [
      {
        label: "TODO: Add verified analysis repository",
        todo: "TODO: Add a repository URL only if the analysis code is public.",
      },
    ],
    architecture:
      "MRI data are standardized, segmented into neuroanatomical regions, balanced for classification, and evaluated within demographic subgroups and cross-validation protocols.",
    technicalApproach:
      "Used regional structural features, Random Forest classification, SMOTE class balancing, and subgroup evaluation across K-fold, stratified, and leave-one-out validation.",
    implementationDecisions: [
      "Model nine demographic subgroups to reduce hidden heterogeneity.",
      "Validate feature stability across three cross-validation protocols.",
      "Keep preprocessing and regional feature extraction reproducible with BIDS-compatible tools.",
    ],
    challenges: [
      "Class imbalance",
      "Demographic heterogeneity",
      "Long neuroimaging processing times",
    ],
    currentStatus:
      "The findings were published in Neuroscience, volume 594, in 2026.",
    relatedProjects: [],
    todo: [
      "TODO: Add a verified public repository if the analysis code can be shared.",
      "TODO: Add an optional results walkthrough video only if one is available.",
      "TODO: Add a pipeline architecture figure and approved result visualizations.",
    ],
  },
  {
    title: "Domestic Object-Retrieval UGV",
    slug: "domestic-object-retrieval-ugv",
    summary:
      "A cost-effective mobile robot prototype that detects, approaches, and retrieves selected household objects for mobility-limited users.",
    problem:
      "Domestic retrieval robots must combine perception, navigation, and manipulation within the constraints of an affordable prototype.",
    whyItMatters:
      "Reliable retrieval of small household objects can support people with limited mobility in everyday environments.",
    role: "Researcher, prototype developer, and coauthor",
    dates: { start: "2024-08", end: "2024-12", label: "Aug 2024 - Dec 2024" },
    status: "published",
    featured: false,
    technologies: [
      "TensorFlow",
      "Convolutional neural networks",
      "6-DOF robotic arm",
      "FDM 3D printing",
      "Ultrasonic sensing",
      "1080p camera",
    ],
    metrics: [
      {
        label: "Detection accuracy",
        value: "85.3%",
        context: "Pet-toy CNN trained on 40 images.",
        source: decemberCv,
      },
      {
        label: "Retrieval success",
        value: "100%",
        context: "For select objects at 15 cm across 75 validated trials.",
        source: decemberCv,
      },
      {
        label: "Domestic test",
        value: "~6 rooms / 18 items",
        context: "Navigation and collection completed in approximately 1 hour.",
        source: decemberCv,
      },
    ],
    collaborators: ["Joshua Bohannon", "Hakki Erhan Sevil"],
    institutions: ["University of West Florida"],
    publicationLinks: [
      {
        label: "IEEE SoutheastCon 2025 paper",
        href: "/publications#domestic-object-retrieval-ugv-southeastcon-2025",
      },
    ],
    repositoryLinks: [
      {
        label: "UGVretrieve on GitHub",
        href: "https://github.com/sevilresearch/UGVretrieve",
        external: true,
      },
    ],
    videoIds: ["object-retrieval-ugv-todo"],
    architecture:
      "A camera-based classifier identifies target objects while ultrasonic sensing supports navigation and a 3D-printed arm executes open-loop grasps.",
    technicalApproach:
      "Integrated a TensorFlow detector, mobile base, ultrasonic sensors, camera, and a six-degree-of-freedom arm into one retrieval workflow.",
    implementationDecisions: [
      "Use an affordable 3D-printed arm and open-loop grasping for the prototype.",
      "Validate retrieval at the identified 15 cm grasp distance.",
      "Test the system in realistic domestic spaces in addition to component trials.",
    ],
    challenges: [
      "Small training set",
      "Open-loop grasping",
      "Domestic navigation",
    ],
    currentStatus: "Published and presented at IEEE SoutheastCon 2025.",
    relatedProjects: ["vision-guided-chili-pepper-harvesting"],
    todo: [
      "TODO: Add a verified retrieval demonstration video and poster.",
      "TODO: Add an architecture figure covering perception, navigation, and manipulation.",
      "TODO: Add approved prototype and domestic-test images.",
    ],
  },
  {
    title: "Multi-Agent 3D Mapping",
    slug: "multi-agent-3d-mapping",
    summary:
      "A distributed ROS/Gazebo system in which multiple UAVs share exploration and map data to reconstruct unknown indoor environments in 3D.",
    problem:
      "A single aerial robot can map an indoor environment slowly; multiple robots must exchange exploration and mapping data without duplicating work.",
    whyItMatters:
      "Distributed exploration can shorten mapping missions and extend coverage in environments that are not known in advance.",
    role: "Undergraduate researcher and lead author",
    dates: { start: "2022-01", end: "2022-06", label: "Jan 2022 - Jun 2022" },
    status: "published",
    featured: false,
    technologies: [
      "ROS",
      "Gazebo",
      "Frontier Exploration",
      "OctoMap",
      "Point Cloud Library",
    ],
    collaborators: [
      "Baisravan HomChaudhuri",
      "Sivayazi Kappagantula",
      "Autonomous Control Systems Lab at Illinois Institute of Technology",
    ],
    institutions: [
      "Manipal Institute of Technology",
      "Illinois Institute of Technology",
    ],
    publicationLinks: [
      {
        label: "Springer conference chapter",
        href: "/publications#multi-agent-3d-mapping-rcaai-2022",
      },
    ],
    repositoryLinks: [
      {
        label: "3d-mapping-using-MAS on GitHub",
        href: "https://github.com/Mighteeguy/3d-mapping-using-MAS",
        external: true,
      },
    ],
    architecture:
      "Multiple simulated UAVs use frontier exploration and share point-cloud mapping data that are assembled into an OctoMap representation.",
    technicalApproach:
      "Built a ROS/Gazebo simulation to study how UAV count relates to room count while coordinating exploration and 3D map exchange.",
    implementationDecisions: [
      "Use frontier exploration for distributed discovery of unknown space.",
      "Use OctoMap and point-cloud libraries for the shared 3D representation.",
      "Evaluate multi-agent behavior in indoor environments with different room counts.",
    ],
    challenges: [
      "Distributed exploration",
      "Shared map-data coordination",
      "Avoiding duplicated coverage",
    ],
    currentStatus: "Published at RCAAI 2022 as a Springer conference chapter.",
    relatedProjects: [
      "multi-robot-autonomy-for-precision-agriculture",
      "resilient-decentralized-agricultural-coordination",
    ],
    todo: [
      "TODO: Add a verified simulation video if one is available.",
      "TODO: Add an architecture figure for exploration and map sharing.",
      "TODO: Add approved mapping outputs or evaluation figures.",
    ],
  },
];

export default projects;
