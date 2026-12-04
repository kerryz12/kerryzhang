import { otherProjects, selectedProjects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import RippleField from "./RippleField";
import SectionHeading from "./SectionHeading";

const ProjectsSection = () => (
  <section className="work" id="projects" aria-labelledby="work-title">
    <div className="container">
      <SectionHeading id="work-title" title="Selected work" />
      <div className="work-grid">
        <RippleField />
        <div className="work-index">
          <ul className="project-list" role="list">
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
        </div>
      </div>
    </div>
  </section>
);

export default ProjectsSection;
