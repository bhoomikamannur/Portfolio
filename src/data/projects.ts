import type { ShotId } from "./images";

export type Project = {
  slug: "library-kiosk" | "queuezero" | "zomato" | "eventora";
  title: string;
  subtitle: string;
  status: string;
  tags: string;
  summary: string;
  team: string;
  accent: string;
  covers: ShotId[];
  meta: [label: string, value: string][];
};

/** Order here = order on the home page and in "next case study". */
export const projects: Project[] = [
  {
    slug: "library-kiosk",
    title: "Library Kiosk",
    subtitle: "Redesign of the IIIT Dharwad library kiosk",
    status: "Figma redesign",
    tags: "Usability · Interaction design",
    summary: "Redesign of a library kiosk, based on 45 survey responses.",
    team: "Team of 3 · Research, evaluation, UI design",
    accent: "#9A4A32",
    covers: ["kiosk-mockup"],
    meta: [
      ["Role", "Research, a major share of the analysis, then prototyping"],
      ["Team", "3"],
      ["Tools", "Figma, Google Forms"],
      ["Status", "Redesign complete in Figma. Usability testing is the next step."],
    ],
  },
  {
    slug: "queuezero",
    title: "QueueZero",
    subtitle: "Hospital queue management system",
    status: "Built & demoed",
    tags: "Field research · Desktop app",
    summary: "A queue and referral system for a hospital.",
    team: "Team of 2 · Research, flow design, Flutter",
    accent: "#2E4438",
    covers: ["queue-referral"],
    meta: [
      ["Role", "Research Intern: hospital research, referral flow design, Flutter app"],
      ["Team", "2"],
      ["Built with", "Flutter, Node.js, MongoDB Atlas"],
      ["Status", "Built and demoed to hospital staff."],
    ],
  },
  {
    slug: "zomato",
    title: "Zomato",
    subtitle: "Shortlist and compare for food ordering",
    status: "Prototype + validation plan",
    tags: "Research · Interaction models",
    summary: "A shortlist and compare step for choosing what to order.",
    team: "Team of 2 · Research and redesign",
    accent: "#6F2B3F",
    covers: ["zomato-select", "zomato-compare"],
    meta: [
      ["Type", "Academic UX research and redesign · IIIT Dharwad. Not affiliated with Zomato."],
      ["Team", "2"],
      ["Methods", "Survey · Interviews · Thematic analysis · Effort models · Walkthrough · Heuristics"],
      ["Status", "Prototype designed, with a validation plan."],
    ],
  },
  {
    slug: "eventora",
    title: "Eventora",
    subtitle: "Community-first campus events platform",
    status: "Built & deployed",
    tags: "Systems thinking · Full-stack",
    summary: "A campus events platform built around the clubs students follow.",
    team: "Team of 4 · Research, frontend, backend solo",
    accent: "#8A3F28",
    covers: ["eventora-feed", "eventora-calendar"],
    meta: [
      ["Role", "Problem framing and research; frontend, first with the team and then on my own; backend solo"],
      ["Team", "4"],
      ["Built with", "React, Node.js, MongoDB, Socket.IO"],
      ["Status", "Built and deployed"],
    ],
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

export function nextProject(slug: string) {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[i + 1];
}
