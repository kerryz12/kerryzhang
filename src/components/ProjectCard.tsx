import type { Project } from "../data/projects";

const ProjectCard = ({ id, title, description, link, linkLabel, preview }: Project) => (
  <li id={id} className="project-item">
    <a
      className="project-row"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-labelledby={`${id}-title ${id}-action`}
      aria-describedby={`${id}-description`}
    >
      <div className="project-copy">
        <h3 id={`${id}-title`}>{title}</h3>
        <p id={`${id}-description`}>{description}</p>
      </div>
      {preview && (
        <div className="project-preview">
          <img src={preview} alt="" width="108" height="56" loading="lazy" />
        </div>
      )}
      <span className="project-action" id={`${id}-action`}>{linkLabel}</span>
    </a>
  </li>
);

export default ProjectCard;
