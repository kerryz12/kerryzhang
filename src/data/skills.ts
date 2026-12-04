import { projects } from "./projects";

export const skillGroups = {
  frontend: {
    label: "Frontend",
    color: "#6546a7",
    project: projects.find(({ id }) => id === "project-song-of-the-day"),
  },
  backend: {
    label: "Backend",
    color: "#356b9a",
    project: projects.find(({ id }) => id === "project-guess-the-word"),
  },
  systems: {
    label: "Systems & tools",
    color: "#98536b",
    project: projects.find(({ id }) => id === "project-wearable-health-monitor"),
  },
};

export const skillPoints = {
  React: { group: "frontend", x: 14, y: 20 },
  TypeScript: { group: "frontend", x: 43, y: 10 },
  "HTML/CSS": { group: "frontend", x: 40, y: 31 },
  "Node.js": { group: "backend", x: 13, y: 43 },
  Express: { group: "backend", x: 46, y: 46 },
  Python: { group: "backend", x: 24, y: 66 },
  PostgreSQL: { group: "backend", x: 53, y: 59 },
  C: { group: "systems", x: 83, y: 18 },
  "C++": { group: "systems", x: 77, y: 36 },
  Java: { group: "systems", x: 84, y: 75 },
  Linux: { group: "systems", x: 59, y: 87 },
  Git: { group: "systems", x: 23, y: 88 },
} satisfies Record<string, { group: keyof typeof skillGroups; x: number; y: number }>;

export type SkillName = keyof typeof skillPoints;

export const skillConnections: [SkillName, SkillName][] = [
  ["React", "TypeScript"],
  ["TypeScript", "HTML/CSS"],
  ["HTML/CSS", "React"],
  ["HTML/CSS", "Node.js"],
  ["Node.js", "Express"],
  ["Express", "PostgreSQL"],
  ["PostgreSQL", "Python"],
  ["Python", "Node.js"],
  ["Python", "Git"],
  ["Express", "C++"],
  ["C", "C++"],
  ["C++", "Java"],
  ["Java", "Linux"],
  ["Linux", "Git"],
];
