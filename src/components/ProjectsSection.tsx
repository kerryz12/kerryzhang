import { otherProjects, selectedProjects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

const ProjectsSection = () => (
  <section className="work" id="projects" aria-labelledby="work-title">
    <SectionHeading id="work-title" title="Selected work" />
    <ul className="project-list">
      {selectedProjects.map((project) => (
        <ProjectCard key={project.id} {...project} />
      ))}
    </ul>
    <div className="other-projects">
      <h3>More projects</h3>
      <ul>
        {otherProjects.map(({ id, title, link }) => (
          <li key={id} id={id}>
            <a href={link} target="_blank" rel="noopener noreferrer">{title}</a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export default ProjectsSection;
