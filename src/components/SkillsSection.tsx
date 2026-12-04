import { useState } from "react";
import { skillGroups, skillPoints } from "../data/skills";
import type { SkillName } from "../data/skills";
import SectionHeading from "./SectionHeading";
import SkillField from "./SkillField";
import WindowDots from "./WindowDots";

const SkillsSection = () => {
  const [selected, setSelected] = useState<SkillName>("React");
  const { group, icon: Icon } = skillPoints[selected];
  const { label, color } = skillGroups[group];

  return (
    <section className="skills" id="skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading id="skills-title" title="Skills" />
        <div className="skills-window">
          <div className="window-bar">
            <WindowDots />
          </div>
          <div className="skills-grid">
            <SkillField selected={selected} onSelect={setSelected} />
            <div className="skills-detail" id="skills-detail" style={{ color }}>
              <span className="skill-detail-icon" aria-hidden="true"><Icon /></span>
              <div aria-live="polite" aria-atomic="true">
                <p className="skill-group">{label}</p>
                <h3>{selected}</h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
