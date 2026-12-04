import { useState } from "react";
import { Braces, Cpu, PanelsTopLeft, Pause, Play } from "lucide-react";
import SectionHeading from "./SectionHeading";
import SkillField from "./SkillField";

const skillAreas = [
  {
    title: "Frontend",
    icon: PanelsTopLeft,
    skills: ["React", "TypeScript", "Next.js", "Vue.js", "HTML/CSS", "Tailwind CSS"],
    project: { name: "Song of the Day", id: "project-song-of-the-day" },
  },
  {
    title: "Backend",
    icon: Braces,
    skills: ["Node.js", "Express", "Python", "Flask", "PostgreSQL", "REST APIs"],
    project: { name: "Guess the Word", id: "project-guess-the-word" },
  },
  {
    title: "Systems",
    icon: Cpu,
    skills: ["C", "C++", "Java", "Embedded systems", "Linux", "Git"],
    project: { name: "Wearable Health Monitor", id: "project-wearable-health-monitor" },
  },
];

const SkillsSection = () => {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const area = skillAreas[active];

  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" title="Skills" />
        <div className="skills-grid">
          <div className="skills-visual">
            <SkillField formation={active} paused={paused} />
            <button
              className="motion-control skill-motion"
              type="button"
              aria-label={paused ? "Play constellation motion" : "Pause constellation motion"}
              onClick={() => setPaused(!paused)}
            >
              {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
            </button>
            <div className="skill-switch" role="group" aria-label="Skill area">
              {skillAreas.map(({ title, icon: Icon }, index) => (
                <button
                  type="button"
                  key={title}
                  aria-pressed={index === active}
                  aria-controls="skills-detail"
                  onClick={() => setActive(index)}
                >
                  <Icon size={16} aria-hidden="true" />
                  {title}
                </button>
              ))}
            </div>
          </div>
          <div className="skills-detail" id="skills-detail" aria-live="polite">
            <div className="skill-content" key={area.title}>
              <h3>{area.title}</h3>
              <ul role="list">{area.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>
              <a href={`#${area.project.id}`}>{area.project.name}</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
