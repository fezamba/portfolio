import type { EducationItem, ExperienceItem } from "../../types/portfolio";

type ExperienceEducationSectionProps = {
  experienceTitle: string;
  experience: ExperienceItem[];
  educationTitle: string;
  education: EducationItem[];
};

function ExperienceEducationSection({
  experienceTitle,
  experience,
  educationTitle,
  education,
}: ExperienceEducationSectionProps) {
  return (
    <section className="section-card split-section">
      <div>
        <h2>{experienceTitle}</h2>
        <div className="timeline">
          {experience.map((item) => (
            <article key={`${item.period}-${item.role}`}>
              <p className="period">{item.period}</p>
              <h3>{item.role}</h3>
              <p className="place">{item.place}</p>
              <p>{item.summary}</p>
            </article>
          ))}
        </div>
      </div>

      <div>
        <h2>{educationTitle}</h2>
        <div className="timeline">
          {education.map((item) => (
            <article key={`${item.period}-${item.title}`}>
              <p className="period">{item.period}</p>
              <h3>{item.title}</h3>
              <p className="place">{item.place}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ExperienceEducationSection;
