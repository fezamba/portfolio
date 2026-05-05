import type { ContactItem } from "../../types/portfolio";

type ContactSectionProps = {
  title: string;
  lead: string;
  items: ContactItem[];
};

function ContactSection({ title, lead, items }: ContactSectionProps) {
  return (
    <section id="contact" className="section-card contact-section">
      <h2>{title}</h2>
      <p>{lead}</p>
      <ul className="contact-list">
        {items.map((item) => (
          <li key={item.label}>
            <span>{item.label}</span>
            <a href={item.href}>{item.value}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ContactSection;
