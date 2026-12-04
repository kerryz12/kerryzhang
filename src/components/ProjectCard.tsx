import type { Project } from "../data/projects";

const ProjectCard = ({ id, title, description, link, linkLabel, image }: Project) => (
  <li id={id} className="project-item">
    <a
      className="project-window"
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-labelledby={`${id}-title ${id}-action`}
      aria-describedby={`${id}-description`}
    >
      <div className="window-bar" aria-hidden="true">
        <span className="window-dots"><i /><i /><i /></span>
        <span>{new URL(link).hostname}</span>
      </div>
      <div className="window-preview">
        <img src={image} alt="" loading="lazy" />
      </div>
      <div className="project-copy">
        <div className="project-title">
          <h3 id={`${id}-title`}>{title}</h3>
          <span className="project-action" id={`${id}-action`}>{linkLabel}</span>
        </div>
        <p id={`${id}-description`}>{description}</p>
      </div>
    </a>
  </li>
);

export default ProjectCard;
