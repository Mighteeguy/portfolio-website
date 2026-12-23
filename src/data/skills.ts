/**
 * `src/content/types.ts` does not define a Skill interface, so this editable
 * data file derives its exported item type directly from the readonly array.
 */
export const skills = [
  {
    id: "programming",
    label: "Programming",
    items: ["Python", "C++", "ROS2", "ROS", "MATLAB", "LaTeX"],
  },
  {
    id: "robotics-simulation",
    label: "Robotics & Simulation",
    items: [
      "Ignition Gazebo",
      "RViz",
      "NVIDIA Isaac Sim",
      "NVIDIA Isaac Lab",
      "URDF/SDF",
      "SLAM",
      "A* pathfinding",
      "Unity",
    ],
  },
  {
    id: "machine-learning-vision",
    label: "Machine Learning & Vision",
    items: [
      "TensorFlow",
      "Open3D",
      "Random Forest",
      "Structural Similarity Index",
      "Camera calibration",
      "Camera localization",
    ],
  },
  {
    id: "cad-prototyping",
    label: "CAD & Prototyping",
    items: [
      "Fusion 360",
      "CATIA",
      "FDM 3D printing (PLA)",
      "Rapid prototyping",
    ],
  },
  {
    id: "hardware-neuroimaging-tools",
    label: "Hardware & Research Tools",
    items: ["Arduino", "Raspberry Pi", "Clinica", "FreeSurfer", "FastSurfer"],
  },
  {
    id: "communication-leadership",
    label: "Communication & Leadership",
    items: [
      "Team leadership",
      "Technical presentation",
      "Multidisciplinary collaboration",
    ],
  },
  {
    id: "languages",
    label: "Languages",
    items: ["English (fluent)", "Hindi (native)"],
  },
] as const;

export type SkillGroup = (typeof skills)[number];

export default skills;
