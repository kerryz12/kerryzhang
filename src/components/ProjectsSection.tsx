import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

const ProjectsSection = () => (
  <section className="work graph-paper" id="projects" aria-labelledby="work-title">
    <div className="container">
      <SectionHeading id="work-title" title="My projects" />
      <ul className="project-grid" role="list">
        {projects.map((project) => (
          <ProjectCard key={project.id} {...project} />
        ))}
      </ul>
    </div>
  </section>
);

export default ProjectsSection;
