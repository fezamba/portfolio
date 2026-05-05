import type { SkillGroup } from "../../types/portfolio";

type SkillsSectionProps = {
  title: string;
  groups: SkillGroup[];
};

function SkillsSection({ title, groups }: SkillsSectionProps) {
  return (
    <section className="section-card">
      <h2>{title}</h2>
      <div className="skills-grid">
        {groups.map((group) => (
          <article key={group.label} className="sub-card">
            <h3>{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
