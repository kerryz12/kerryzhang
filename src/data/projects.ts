import dbForum from "../assets/dbforum.png";
import dbManager from "../assets/dbmanager.png";
import guessTheWord from "../assets/guesstheword.png";
import healthMonitor from "../assets/healthmonitor.png";
import songOfTheDay from "../assets/songoftheday.png";

export interface Project {
  id: string;
  title: string;
  description: string;
  link: string;
  linkLabel: string;
  image: string;
}

export const projects: Project[] = [
  {
    id: "project-guess-the-word",
    title: "Guess the Word",
    description: "Ask an AI yes-or-no questions to uncover the daily word.",
    link: "https://guesstheworddaily.onrender.com/",
    linkLabel: "Play",
    image: guessTheWord,
  },
  {
    id: "project-song-of-the-day",
    title: "Song of the Day",
    description: "Share one song a day with friends.",
    link: "https://songoftheday.app",
    linkLabel: "Visit",
    image: songOfTheDay,
  },
  {
    id: "project-wearable-health-monitor",
    title: "Wearable Health Monitor",
    description: "A capstone prototype that sent vital signs to a web dashboard.",
    link: "https://github.com/kerryz12/capstone2023_JY92",
    linkLabel: "Source",
    image: healthMonitor,
  },
  {
    id: "project-db-forum",
    title: "DB Forum",
    description: "A forum for students to share posts and comments.",
    link: "https://github.com/kerryz12/nwHacks-2022",
    linkLabel: "Source",
    image: dbForum,
  },
  {
    id: "project-db-manager",
    title: "DB Manager",
    description: "A desktop app for tracking and prioritizing school assignments.",
    link: "https://github.com/kerryz12/nwHacks-2021",
    linkLabel: "Source",
    image: dbManager,
  },
];
