import { useEffect, useRef } from "react";
import { skillConnections, skillGroups, skillPoints } from "../data/skills";
import type { SkillName } from "../data/skills";

const names = Object.keys(skillPoints) as SkillName[];
const backgroundStars = Array.from({ length: 58 }, (_, index) => ({
  x: ((index * 79 + 21) % 103) / 103,
  y: ((index * 139 + 61) % 151) / 151,
  radius: index % 9 === 0 ? 1.45 : 0.75,
}));

interface SkillFieldProps {
  selected: SkillName;
  onSelect: (name: SkillName) => void;
}

const SkillField = ({ selected, onSelect }: SkillFieldProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const size = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      context.setTransform(scale, 0, 0, scale, 0, 0);

      context.fillStyle = "#69568e";
      context.globalAlpha = 0.3;
      for (const { x, y, radius } of backgroundStars) {
        context.beginPath();
        context.arc(x * width, y * height, radius, 0, 2 * Math.PI);
        context.fill();
      }

      for (const [start, end] of skillConnections) {
        const first = skillPoints[start];
        const second = skillPoints[end];
        const sameGroup = first.group === second.group;
        const highlighted = start === selected || end === selected;
        context.strokeStyle = sameGroup ? skillGroups[first.group].color : "#69568e";
        context.globalAlpha = highlighted ? 0.83 : sameGroup ? 0.45 : 0.24;
        context.lineWidth = highlighted ? 1.6 : 1;
        context.setLineDash(sameGroup ? [] : [4, 5]);
        context.beginPath();
        context.moveTo(first.x * width / 100, first.y * height / 100);
        context.lineTo(second.x * width / 100, second.y * height / 100);
        context.stroke();
      }
    });

    size.observe(canvas);
    return () => size.disconnect();
  }, [selected]);

  return (
    <div className="skill-field graph-paper">
      <canvas className="skill-connections" ref={canvasRef} aria-hidden="true" />
      <div role="group" aria-label="Select a skill">
        {names.map((name) => {
          const { group, x, y, icon: Icon } = skillPoints[name];
          return (
            <button
              key={name}
              type="button"
              className="skill-star"
              style={{ left: `${x}%`, top: `${y}%`, color: skillGroups[group].color }}
              aria-pressed={selected === name}
              aria-controls="skills-detail"
              onClick={() => onSelect(name)}
            >
              <span className="skill-star-point" aria-hidden="true"><Icon /></span>
              <span className="skill-star-label">{name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SkillField;
