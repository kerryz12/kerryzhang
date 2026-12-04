import { useId, useState } from "react";
import { Braces, Cpu, GitBranch, PanelsTopLeft } from "lucide-react";
import { projects } from "../data/projects";
import SectionHeading from "./SectionHeading";

const skillAreas = [
  {
    title: "Interfaces",
    icon: PanelsTopLeft,
    description:
      "I build browser interfaces for games, social apps, and dashboards.",
    skills: [
      "React",
      "TypeScript",
      "Next.js",
      "Vue.js",
      "HTML/CSS",
      "Tailwind CSS",
    ],
    project: projects.songOfTheDay,
    example: "A React interface for sharing one song each day.",
  },
  {
    title: "Back end",
    icon: Braces,
    description:
      "I build APIs and work with the databases that power web apps.",
    skills: [
      "Node.js",
      "Express.js",
      "Python",
      "Flask",
      "REST APIs",
      "SQL",
      "PostgreSQL",
    ],
    project: projects.guessTheWord,
    example: "An Express API and PostgreSQL database for a daily word game.",
  },
  {
    title: "Systems",
    icon: Cpu,
    description:
      "I work with C and C++ for embedded code and Java for desktop apps.",
    skills: ["C/C++", "Java", "JavaFX"],
    project: projects.dbManager,
    example: "A JavaFX desktop app for organizing school assignments.",
  },
  {
    title: "Workflow",
    icon: GitBranch,
    description:
      "I use version control, containers, and continuous integration to organize and build software.",
    skills: ["Git", "Linux", "Docker", "CI/CD (Travis)", "Agile/Scrum"],
    project: projects.wearableHealthMonitor,
    example: "Source code and Git history for my wearable capstone project.",
  },
];

const SkillsSection = () => {
  const [activeArea, setActiveArea] = useState(skillAreas[0]);
  const areaGroupId = useId();
  const detailsId = useId();

  return (
    <section id="skills" className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <SectionHeading
          title="My Skills"
          description="Pick an area to see which tools I use and how they show up in my projects."
        />

        <div className="grid rounded-xl border border-gray-200 bg-white md:grid-cols-[13rem_minmax(0,1fr)] lg:grid-cols-[16rem_minmax(0,1fr)]">
          <fieldset className="min-w-0 rounded-t-xl border-b border-gray-200 bg-gray-50 p-3 sm:p-4 md:rounded-l-xl md:rounded-tr-none md:border-b-0 md:border-r">
            <legend className="sr-only">Skill area</legend>
            <div className="grid grid-cols-2 gap-2 md:grid-cols-1">
              {skillAreas.map((area) => {
                const Icon = area.icon;

                return (
                  <label key={area.title} className="relative cursor-pointer">
                    <input
                      type="radio"
                      name={areaGroupId}
                      value={area.title}
                      checked={activeArea === area}
                      onChange={() => setActiveArea(area)}
                      aria-controls={detailsId}
                      className="peer sr-only"
                    />
                    <span className="flex h-full min-h-12 flex-col items-start justify-center gap-1 rounded-lg border border-gray-200 bg-white px-2 py-2 text-sm font-medium text-gray-700 transition-colors hover:border-indigo-300 peer-checked:border-indigo-300 peer-checked:bg-indigo-50 peer-checked:text-indigo-900 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-indigo-500 sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:px-3">
                      <Icon size={18} aria-hidden="true" className="shrink-0" />
                      {area.title}
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          <div
            id={detailsId}
            className="min-w-0 rounded-b-xl bg-gradient-to-br from-white via-white to-indigo-50/80 p-4 sm:p-7 md:rounded-bl-none md:rounded-r-xl lg:p-9"
          >
            <h3 className="text-2xl font-bold text-gray-900">
              {activeArea.title}
            </h3>
            <p className="mt-2 max-w-2xl leading-relaxed text-gray-700">
              {activeArea.description}
            </p>

            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {activeArea.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-md border border-gray-200 bg-white px-2.5 py-1 text-sm text-gray-700"
                >
                  {skill}
                </li>
              ))}
            </ul>

            <h4 className="mb-3 mt-7 text-sm font-medium text-gray-700">
              In practice
            </h4>
            <a
              href={`#${activeArea.project.id}`}
              className="group grid overflow-hidden rounded-lg border border-gray-200 bg-white transition-colors hover:border-indigo-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 min-[480px]:grid-cols-[9rem_minmax(0,1fr)]"
            >
              <div className="relative aspect-[5/2] bg-gray-100 min-[480px]:aspect-auto min-[480px]:min-h-24">
                <img
                  src={activeArea.project.image}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex flex-col justify-center p-3.5 sm:px-5">
                <p className="font-bold text-indigo-800 underline-offset-4 group-hover:underline group-focus-visible:underline">
                  {activeArea.project.title}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-gray-700">
                  {activeArea.example}
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
