import guessTheWordPreview from "../assets/guesstheword.png";

export interface Project {
  id: string;
  title: string;
  description: string;
  link: string;
  linkLabel: string;
  preview?: string;
}

export const selectedProjects: Project[] = [
  {
    id: "project-guess-the-word",
    title: "Guess the Word",
    description: "Ask an AI yes-or-no questions to uncover the daily word.",
    link: "https://guesstheworddaily.onrender.com/",
    linkLabel: "Play",
    preview: guessTheWordPreview,
  },
  {
    id: "project-song-of-the-day",
    title: "Song of the Day",
    description: "Share one song a day with friends.",
    link: "https://songoftheday.app",
    linkLabel: "Visit",
  },
  {
    id: "project-wearable-health-monitor",
    title: "Wearable Health Monitor",
    description: "A capstone prototype that sent vital signs to a web dashboard.",
    link: "https://github.com/kerryz12/capstone2023_JY92",
    linkLabel: "Source",
  },
];

export const otherProjects = [
  {
    id: "project-db-forum",
    title: "DB Forum",
    link: "https://github.com/kerryz12/nwHacks-2022",
  },
  {
    id: "project-db-manager",
    title: "DB Manager",
    link: "https://github.com/kerryz12/nwHacks-2021",
  },
];
