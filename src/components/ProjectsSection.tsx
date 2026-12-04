import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeading from "./SectionHeading";

const ProjectsSection = () => (
  <section id="projects" className="bg-white py-20 md:py-28">
    <div className="mx-auto max-w-6xl px-6 lg:px-8">
      <SectionHeading
        title="My Projects"
        description="A daily word game, a music-sharing app, and a wearable health monitor."
      />

      <div className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {Object.values(projects).map((project, index) => (
          <ProjectCard key={project.id} {...project} featured={index === 0} />
        ))}
      </div>
    </div>
  </section>
);

export default ProjectsSection;
