import type { HighlightProject } from "../../types/portfolio";

type FeaturedProjectSectionProps = {
  title: string;
  label: string;
  project: HighlightProject;
};

function FeaturedProjectSection({
  title,
  label,
  project,
}: FeaturedProjectSectionProps) {
  return (
    <section id="project" className="section-card">
      <h2>{title}</h2>
      <article className="project-card">
        <p className="project-label">{label}</p>
        <h3>{project.title}</h3>
        <p>{project.context}</p>
        <p>{project.solution}</p>
        <p>{project.impact}</p>

        <div className="chip-row">
          {project.tech.map((stack) => (
            <span key={stack}>{stack}</span>
          ))}
        </div>

        <div className="hero-actions">
          <a href={project.demoHref}>{project.demoLabel}</a>
          <a href={project.repoHref} className="ghost">
            {project.repoLabel}
          </a>
        </div>
      </article>
    </section>
  );
}

export default FeaturedProjectSection;
