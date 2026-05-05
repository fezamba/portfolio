type AboutSectionProps = {
  title: string;
  text: string;
};

function AboutSection({ title, text }: AboutSectionProps) {
  return (
    <section className="section-card about-section">
      <h2>{title}</h2>
      <p>{text}</p>
    </section>
  );
}

export default AboutSection;
