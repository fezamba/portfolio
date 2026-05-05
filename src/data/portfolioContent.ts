import type { Lang, PortfolioCopy } from "../types/portfolio";

export const portfolioContent: Record<Lang, PortfolioCopy> = {
  pt: {
    navLabel: "Idioma",
    heroTag: "Portfolio/CV",
    heroTitle: "Fernando de Azambuja Petit",
    heroSubtitle:
      "Desenvolvedor fullstack com experiência em React, Spring Boot e SAP, atuando na criação de interfaces, APIs e integrações corporativas.",
    ctaProject: "Ver projeto destaque",
    ctaContact: "Entrar em contato",
    aboutTitle: "Sobre",
    aboutText:
      "Atuo com desenvolvimento de software em produtos corporativos, unindo frontend, backend e ecossistema SAP, com foco na criação de soluções escaláveis, integração entre sistemas, automação de processos e melhoria da experiência do usuário em ambientes empresariais.",
    skillsTitle: "Skills",
    skillGroups: [
      {
        label: "Frontend",
        items: [
          "React",
          "Fiori",
          "TypeScript",
          "JavaScript",
          "HTML",
          "CSS",
          "Tailwind CSS",
        ],
      },
      {
        label: "Backend",
        items: [
          "Spring Boot",
          "Java",
          "ABAP",
          "RabbitMQ",
          "Kafka",
          "MySQL",
          "PostgreSQL",
          "MongoDB",
        ],
      },
      {
        label: "Ferramentas e Práticas",
        items: [
          "Git",
          "GitHub",
          "GitLab",
          "SAP",
          "Jenkins",
          "Dynatrace",
          "Zabbix",
          "Scrum",
          "Kanban",
          "SOLID",
        ],
      },
    ],
    projectTitle: "Projeto em destaque",
    projectLabel: "Projeto principal",
    project: {
      title: "Mamba Wedding",
      context:
        "Projeto pessoal criado para atender às necessidades de um site de casamento, com foco em personalização, controle da experiência e aplicação prática do que venho aprendendo no dia a dia.",
      solution:
        "Estruturei a aplicação com React, TypeScript e Tailwind no frontend, além de Spring Boot e bancos relacionais e não relacionais no backend, priorizando organização de código, reutilização de componentes e uma base fácil de evoluir.",
      impact:
        "O resultado é uma solução sob medida, com identidade própria e alinhada aos requisitos do projeto, servindo também como exercício prático de arquitetura e implementação fullstack.",
      tech: [
        "React",
        "TypeScript",
        "Tailwind",
        "Spring Boot",
        "Java",
        "PostgreSQL",
        "MongoDB",
      ],
      demoLabel: "Demo",
      demoHref: "#",
      repoLabel: "Repositorio",
      repoHref: "https://github.com/fezamba/mamba-wedding",
    },
    experienceTitle: "Experiencia",
    experience: [
      {
        period: "ago/2025 - Atual",
        role: "Desenvolvedor de Software",
        place: "Banco Nacional de Desenvolvimento Econômico e Social (BNDES)",
        summary:
          "Atuo na entrega de soluções SAP para os módulos HCM e SRM em ambiente SAP ECC, com desenvolvimento backend em ABAP e Java, construção de APIs OData e integração com interfaces SAP Fiori, Web Dynpro e Angular. Conduzi a migração de 9 aplicações de Java 8 para Java 21, incluindo refatoração de código e reestruturação de pipelines no Jenkins para automatizar deploys, aumentar a estabilidade das aplicações e reduzir riscos operacionais. Também desenvolvi uma aplicação SAP Fiori para carrinho de pequenas compras com JavaScript, SAPUI5 e arquitetura MVC, implementando validações, padronização de fluxos e uma interface mais intuitiva, o que reduziu erros recorrentes e melhorou a experiência do usuário. Além disso, participei do treinamento e integração de dois estagiários por meio de trilhas de aprendizado, repasse de conhecimento e acompanhamento contínuo.",
      },
      {
        period: "mar/2025 - ago/2025",
        role: "Desenvolvedor de Software",
        place: "Secretaria de Estado de Fazenda do Rio de Janeiro (SEFAZ-RJ)",
        summary:
          "Reduzi o volume de chamados e melhorei a qualidade do Service Desk ao desenvolver um Catálogo de Serviços no GLPI com PHP e MySQL, incluindo sistema CRUD, fluxos de aprovação automatizados e integração com chatbot com IA. Também contribuí para a estabilidade da infraestrutura e a governança de TI ao centralizar o monitoramento de serviços com Zabbix, Grafana e Dynatrace dentro do GLPI, reduzindo a necessidade de war rooms e agilizando a resolução de incidentes. Apoiei a tomada de decisão da superintendência por meio da criação de dashboards executivos no Power BI, transformando dados brutos em análises gerenciais, além de automatizar relatórios com Python e Pandas e simplificar processos manuais com Power Automate, promovendo padronização e eficiência operacional.",
      },
    ],
    educationTitle: "Formação",
    education: [
      {
        period: "mar/2024 - dez/2027 (previsão)",
        title: "Bacharelado em Sistemas de Informação",
        place: "Universidade Federal do Estado do Rio de Janeiro (UNIRIO)",
      },
    ],
    contactTitle: "Contato",
    contactLead:
      "Disponível para oportunidades em desenvolvimento fullstack com React, Spring Boot e ecossistema SAP.",
    contactItems: [
      {
        label: "Email",
        value: "fepetitt@gmail.com",
        href: "mailto:fepetitt@gmail.com",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/feazambuja",
        href: "https://www.linkedin.com/in/feazambuja/",
      },
      {
        label: "GitHub",
        value: "github.com/fezamba",
        href: "https://github.com/fezamba",
      },
      { label: "Localização", value: "Rio de Janeiro, Brasil", href: "#" },
    ],
    footer: "Atualizado em Maio de 2026.",
  },
  en: {
    navLabel: "Language",
    heroTag: "Portfolio / Resume",
    heroTitle: "Fernando de Azambuja Petit",
    heroSubtitle:
      "Fullstack Developer with experience in React, Spring Boot and SAP, building interfaces, APIs and enterprise integrations.",
    ctaProject: "View featured project",
    ctaContact: "Get in touch",
    aboutTitle: "About",
    aboutText:
      "I work with software development for corporate products, combining frontend, backend, and the SAP ecosystem, with a focus on building scalable solutions, integrating systems, automating processes, and improving the user experience in enterprise environments.",
    skillsTitle: "Skills",
    skillGroups: [
      {
        label: "Frontend",
        items: [
          "React",
          "Fiori",
          "TypeScript",
          "JavaScript",
          "HTML",
          "CSS",
          "Tailwind CSS",
        ],
      },
      {
        label: "Backend",
        items: [
          "Spring Boot",
          "Java",
          "ABAP",
          "RabbitMQ",
          "Kafka",
          "MySQL",
          "PostgreSQL",
          "MongoDB",
        ],
      },
      {
        label: "Tools and Practices",
        items: [
          "Git",
          "GitHub",
          "GitLab",
          "SAP",
          "Jenkins",
          "Dynatrace",
          "Zabbix",
          "Scrum",
          "Kanban",
          "SOLID",
        ],
      },
    ],
    projectTitle: "Featured project",
    projectLabel: "Main project",
    project: {
      title: "Mamba Wedding",
      context:
        "A personal project created to meet the needs of a wedding website, with a strong focus on customization, full control of the experience and practical application of what I have been learning.",
      solution:
        "I structured the application with React, TypeScript and Tailwind on the frontend, plus Spring Boot and relational and non-relational databases on the backend, prioritizing clean code, reusable components and a foundation that is easy to evolve.",
      impact:
        "The result is a tailored solution with its own identity, aligned with the project requirements and also serving as a hands-on exercise in fullstack architecture and implementation.",
      tech: [
        "React",
        "TypeScript",
        "Tailwind",
        "Spring Boot",
        "Java",
        "PostgreSQL",
        "MongoDB",
      ],
      demoLabel: "Live demo",
      demoHref: "#",
      repoLabel: "Repository",
      repoHref: "https://github.com/fezamba/mamba-wedding",
    },
    experienceTitle: "Experience",
    experience: [
      {
        period: "Aug 2025 - Present",
        role: "Software Developer",
        place: "Brazilian Development Bank (BNDES)",
        summary:
          "I work on SAP solutions for the HCM and SRM modules in an SAP ECC environment, with backend development in ABAP and Java, OData API construction and integration with SAP Fiori, Web Dynpro and Angular interfaces. I led the migration of 9 Java 8 applications to Java 21, including code refactoring and Jenkins pipeline restructuring to automate deployments, improve application stability and reduce operational risk. I also developed a SAP Fiori application for a small purchases cart using JavaScript, SAPUI5 and MVC architecture, implementing validations, flow standardization and a more intuitive interface, which reduced recurring errors and improved the user experience. In addition, I supported the onboarding and training of two interns through learning tracks, knowledge transfer and ongoing guidance.",
      },
      {
        period: "Mar 2025 - Aug 2025",
        role: "Software Developer",
        place: "State Treasury Department of Rio de Janeiro (SEFAZ-RJ)",
        summary:
          "I reduced ticket volume and improved Service Desk quality by developing a Service Catalog in GLPI with PHP and MySQL, including CRUD flows, automated approvals and AI chatbot integration. I also contributed to infrastructure stability and IT governance by centralizing service monitoring with Zabbix, Grafana and Dynatrace inside GLPI, reducing the need for war rooms and speeding up incident resolution. I supported strategic decision-making by building executive dashboards in Power BI, turning raw data into management insights, and I automated reports with Python and Pandas while simplifying manual processes with Power Automate, improving standardization and operational efficiency.",
      },
    ],
    educationTitle: "Education",
    education: [
      {
        period: "Mar 2024 - Dec 2027 (expected)",
        title: "Bachelor's Degree in Information Systems",
        place: "Federal University of the State of Rio de Janeiro (UNIRIO)",
      },
    ],
    contactTitle: "Contact",
    contactLead:
      "Open to fullstack opportunities involving React, Spring Boot and the SAP ecosystem.",
    contactItems: [
      {
        label: "Email",
        value: "fepetitt@gmail.com",
        href: "mailto:fepetitt@gmail.com",
      },
      {
        label: "LinkedIn",
        value: "linkedin.com/in/feazambuja",
        href: "https://www.linkedin.com/in/feazambuja/",
      },
      {
        label: "GitHub",
        value: "github.com/fezamba",
        href: "https://github.com/fezamba",
      },
      { label: "Location", value: "Rio de Janeiro, Brazil", href: "#" },
    ],
    footer: "Last updated in May 2026.",
  },
};
