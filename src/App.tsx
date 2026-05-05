import { useMemo, useState } from "react";
import LanguageSwitch from "./components/LanguageSwitch";
import AboutSection from "./components/sections/AboutSection";
import ContactSection from "./components/sections/ContactSection";
import ExperienceEducationSection from "./components/sections/ExperienceEducationSection";
import FeaturedProjectSection from "./components/sections/FeaturedProjectSection";
import HeroSection from "./components/sections/HeroSection";
import SkillsSection from "./components/sections/SkillsSection";
import { portfolioContent } from "./data/portfolioContent";
import type { Lang } from "./types/portfolio";

function App() {
  const [language, setLanguage] = useState<Lang>("en");
  const copy = useMemo(() => portfolioContent[language], [language]);

  return (
    <div className="page-shell">
      <main className="resume-page">
        <header className="topbar">
          <span className="tag">{copy.heroTag}</span>
          <LanguageSwitch label={copy.navLabel} value={language} onChange={setLanguage} />
        </header>

        <HeroSection
          title={copy.heroTitle}
          subtitle={copy.heroSubtitle}
          projectCta={copy.ctaProject}
          contactCta={copy.ctaContact}
        />

        <AboutSection title={copy.aboutTitle} text={copy.aboutText} />

        <SkillsSection title={copy.skillsTitle} groups={copy.skillGroups} />

        <FeaturedProjectSection
          title={copy.projectTitle}
          label={copy.projectLabel}
          project={copy.project}
        />

        <ExperienceEducationSection
          experienceTitle={copy.experienceTitle}
          experience={copy.experience}
          educationTitle={copy.educationTitle}
          education={copy.education}
        />

        <ContactSection title={copy.contactTitle} lead={copy.contactLead} items={copy.contactItems} />

        <footer>
          <small>{copy.footer}</small>
        </footer>
      </main>
    </div>
  );
}

export default App;