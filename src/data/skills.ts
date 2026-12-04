import type { IconType } from "react-icons";
import { FaJava } from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiExpress,
  SiGit,
  SiHtml5,
  SiLinux,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTypescript,
} from "react-icons/si";

export const skillGroups = {
  frontend: {
    label: "Frontend",
    color: "#6546a7",
  },
  backend: {
    label: "Backend",
    color: "#356b9a",
  },
  systems: {
    label: "Systems & tools",
    color: "#98536b",
  },
};

export const skillPoints = {
  React: { group: "frontend", x: 14, y: 20, icon: SiReact },
  TypeScript: { group: "frontend", x: 43, y: 10, icon: SiTypescript },
  "HTML/CSS": { group: "frontend", x: 40, y: 31, icon: SiHtml5 },
  "Node.js": { group: "backend", x: 13, y: 43, icon: SiNodedotjs },
  Express: { group: "backend", x: 46, y: 46, icon: SiExpress },
  Python: { group: "backend", x: 24, y: 66, icon: SiPython },
  PostgreSQL: { group: "backend", x: 53, y: 59, icon: SiPostgresql },
  C: { group: "systems", x: 83, y: 18, icon: SiC },
  "C++": { group: "systems", x: 77, y: 36, icon: SiCplusplus },
  Java: { group: "systems", x: 84, y: 75, icon: FaJava },
  Linux: { group: "systems", x: 59, y: 87, icon: SiLinux },
  Git: { group: "systems", x: 23, y: 88, icon: SiGit },
} satisfies Record<string, { group: keyof typeof skillGroups; x: number; y: number; icon: IconType }>;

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
