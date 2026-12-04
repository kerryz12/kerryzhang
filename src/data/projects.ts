import guesstheword from "../assets/guesstheword.png";
import songoftheday from "../assets/songoftheday.png";
import healthmonitor from "../assets/healthmonitor.png";
import dbforum from "../assets/dbforum.png";
import dbmanager from "../assets/dbmanager.png";

export const projects = {
  guessTheWord: {
    id: "project-guess-the-word",
    title: "Guess the Word",
    description:
      "A full-stack web application where users attempt to guess a mystery word by asking an AI yes or no questions.",
    image: guesstheword,
    alt: "Guess the Word",
    tech: ["React", "TypeScript", "Node", "Express", "PostgreSQL"],
    link: "https://guesstheworddaily.onrender.com/",
  },
  songOfTheDay: {
    id: "project-song-of-the-day",
    title: "Song of the Day",
    description:
      "A social media app allowing users to share a song they enjoy with others, once every day.",
    image: songoftheday,
    alt: "Song of the Day",
    tech: ["React", "TypeScript", "Node", "Express", "PostgreSQL"],
    link: "https://songoftheday.app",
  },
  wearableHealthMonitor: {
    id: "project-wearable-health-monitor",
    title: "Wearable Health Monitor",
    description:
      "A wrist-wearable device for monitoring patient vital signs and transmitting them to a web dashboard.",
    image: healthmonitor,
    alt: "healthmonitor",
    tech: ["Vue", "Python", "Flask"],
    link: "https://github.com/kerryz12/capstone2023_JY92",
  },
  dbForum: {
    id: "project-db-forum",
    title: "DB Forum",
    description:
      "A web forum allowing students from various schools to share posts and comments with one another during COVID lockdown.",
    image: dbforum,
    alt: "dbforum",
    tech: ["Next", "Java", "Spring Boot", "MongoDB"],
    link: "https://github.com/kerryz12/nwHacks-2022",
  },
  dbManager: {
    id: "project-db-manager",
    title: "DB Manager",
    description:
      "An application enabling students to track, organize, and prioritize their school assignments.",
    image: dbmanager,
    alt: "dbmanager",
    tech: ["Java", "JavaFX"],
    link: "https://github.com/kerryz12/nwHacks-2021",
  },
};
