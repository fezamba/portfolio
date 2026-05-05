export type Lang = "pt" | "en";

export type ExperienceItem = {
  period: string;
  role: string;
  place: string;
  summary: string;
};

export type EducationItem = {
  period: string;
  title: string;
  place: string;
};

export type HighlightProject = {
  title: string;
  context: string;
  solution: string;
  impact: string;
  tech: string[];
  demoLabel: string;
  demoHref: string;
  repoLabel: string;
  repoHref: string;
};

export type SkillGroup = {
  label: string;
  items: string[];
};

export type ContactItem = {
  label: string;
  value: string;
  href: string;
};

export type PortfolioCopy = {
  navLabel: string;
  heroTag: string;
  heroTitle: string;
  heroSubtitle: string;
  ctaProject: string;
  ctaContact: string;
  aboutTitle: string;
  aboutText: string;
  skillsTitle: string;
  skillGroups: SkillGroup[];
  projectTitle: string;
  projectLabel: string;
  project: HighlightProject;
  experienceTitle: string;
  experience: ExperienceItem[];
  educationTitle: string;
  education: EducationItem[];
  contactTitle: string;
  contactLead: string;
  contactItems: ContactItem[];
  footer: string;
};
