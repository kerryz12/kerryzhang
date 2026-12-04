import { useState } from "react";
import { Orbit } from "lucide-react";
import { skillGroups, skillPoints } from "../data/skills";
import type { SkillName } from "../data/skills";
import SectionHeading from "./SectionHeading";
import SkillField from "./SkillField";

const SkillsSection = () => {
  const [selected, setSelected] = useState<SkillName>("React");
  const { label, color, project } = skillGroups[skillPoints[selected].group];

  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" title="Skills" />
        <div className="skills-window">
          <div className="window-bar skills-bar">
            <Orbit size={17} aria-hidden="true" />
            <span>Skill constellation</span>
            <span className="skills-hint">Select a star</span>
          </div>
          <div className="skills-grid">
            <SkillField selected={selected} onSelect={setSelected} />
            <div className="skills-detail" id="skills-detail">
              <div aria-live="polite" aria-atomic="true">
                <p className="skill-group" style={{ color }}>{label}</p>
                <h3>{selected}</h3>
              </div>
              {project && (
                <div className="skill-project">
                  <p>Related project</p>
                  <a href={`#${project.id}`}>{project.title}</a>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
