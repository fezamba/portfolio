type HeroSectionProps = {
  title: string;
  subtitle: string;
  projectCta: string;
  contactCta: string;
};

function HeroSection({ title, subtitle, projectCta, contactCta }: HeroSectionProps) {
  return (
    <section className="hero section-card">
      <h1>{title}</h1>
      <p>{subtitle}</p>
      <div className="hero-actions">
        <a href="#project">{projectCta}</a>
        <a href="#contact" className="ghost">
          {contactCta}
        </a>
      </div>
    </section>
  );
}

export default HeroSection;
