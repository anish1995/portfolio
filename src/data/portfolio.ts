import type { PortfolioData } from "@/types/portfolio";

export const portfolio: PortfolioData = {
  name: "Anish Kumar",
  title: "Software Engineer",
  tagline:
    "I build production-ready AI SaaS applications that help businesses automate workflows, manage operations, and leverage AI for better decision-making. From product planning and architecture to deployment and ongoing support, I deliver complete, scalable software solutions.",
  email: "ankushanish@gmail.com",
  phone: "+91 8210413339",
  location: "Pune, India",

  about: [
    "Software Engineer with 7+ years of experience building scalable full-stack applications using Java, Spring Boot, React.js, microservices, and REST APIs. I specialize in high-performance backend systems, responsive user interfaces, and leveraging AI-assisted development tools such as GitHub Copilot and Cursor AI to accelerate delivery while maintaining code quality.",
    "I can take a project from initial requirements and system design through development, cloud deployment, and long-term maintenance. My focus is on building secure, scalable, and production-ready software that delivers measurable business value.",
  ],

  valueProposition: {
    title: "Why Work With Me",
    description:
      "I don't just write code—I help transform ideas into production-ready software. Every project is designed with scalability, security, maintainability, and future growth in mind. Whether you're building an MVP or a complete business platform, I focus on delivering solutions that are reliable, user-friendly, and ready for real-world use.",
  },

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Services", href: "#services" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  socialLinks: [
    { label: "Email", href: "mailto:ankushanish@gmail.com" },
    { label: "Phone", href: "tel:+918210413339" },
  ],

  socialMedia: [
    {
      platform: "whatsapp",
      label: "WhatsApp",
      href: "https://wa.me/918210413339",
    },
    {
      platform: "instagram",
      label: "Instagram",
      href: "https://instagram.com/ankushanish_",
    },
    {
      platform: "x",
      label: "X",
      href: "https://x.com/",
    },
    {
      platform: "facebook",
      label: "Facebook",
      href: "https://facebook.com/",
    },
  ],

  skills: [
    { name: "Java", category: "Languages" },
    { name: "JavaScript", category: "Languages" },
    { name: "Python", category: "Languages" },
    { name: "React.js", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Redux", category: "Frontend" },
    { name: "Spring Boot", category: "Backend" },
    { name: "REST APIs", category: "Backend" },
    { name: "Microservices", category: "Backend" },
    { name: "JPA / Hibernate", category: "Backend" },
    { name: "SQL", category: "Databases" },
    { name: "PostgreSQL", category: "Databases" },
    { name: "Couchbase", category: "Databases" },
    { name: "Docker", category: "DevOps & Cloud" },
    { name: "OpenShift", category: "DevOps & Cloud" },
    { name: "Jenkins", category: "DevOps & Cloud" },
    { name: "Git", category: "DevOps & Cloud" },
    { name: "JUnit 5", category: "Testing" },
    { name: "Postman", category: "Testing" },
    { name: "GitHub Copilot", category: "AI Tools" },
    { name: "Cursor AI", category: "AI Tools" },
    { name: "LLMs / RAG", category: "AI Tools" },
  ],

  services: [
    {
      title: "AI SaaS Development",
      description:
        "Build scalable multi-tenant SaaS platforms with secure authentication, role-based access control, subscription management, dashboards, and AI-powered features designed for modern businesses.",
    },
    {
      title: "AI Business Automation",
      description:
        "Develop intelligent applications that automate repetitive business processes, generate documents, summarize meetings, answer questions from company knowledge bases, and streamline daily operations using modern AI technologies.",
    },
    {
      title: "Full Stack Development",
      description:
        "End-to-end application development using Spring Boot, React, Next.js, PostgreSQL, and REST APIs, following clean architecture and enterprise development practices.",
    },
    {
      title: "Cloud Deployment & DevOps",
      description:
        "Deploy secure, production-ready applications using Docker and cloud platforms with automated deployment pipelines, monitoring, and scalable infrastructure.",
    },
  ],

  process: {
    intro:
      "My development process is designed to ensure predictable delivery and high-quality outcomes:",
    steps: [
      {
        title: "Requirement Discovery",
        description:
          "Understand business goals and define the project scope.",
      },
      {
        title: "System Architecture",
        description:
          "Design a scalable and maintainable solution.",
      },
      {
        title: "UI & Backend Development",
        description:
          "Build secure, responsive, and production-ready applications.",
      },
      {
        title: "AI Integration",
        description:
          "Add intelligent automation using modern LLMs where appropriate.",
      },
      {
        title: "Testing & Quality Assurance",
        description:
          "Validate functionality, performance, and security.",
      },
      {
        title: "Deployment",
        description:
          "Launch the application on cloud infrastructure.",
      },
      {
        title: "Ongoing Support",
        description:
          "Provide maintenance, enhancements, and technical assistance after delivery.",
      },
    ],
  },

  projects: [
    {
      title: "OpsSuite — AI Business Operations Assistant",
      description:
        "Multi-tenant AI-powered SaaS platform with CRM, task management, document management, JWT-based RBAC, and AI features including document summarization, Q&A, meeting summarization, and email generation using LLMs.",
      tags: ["Java", "Spring Boot", "Next.js", "PostgreSQL", "AI"],
      liveUrl:
        "https://ai-business-operations-assistant-frontend.onrender.com/",
    },
    {
      title: "Multi-Agent AI Business Assistant",
      description:
        "Enterprise web app to monitor leads, tickets, invoices, and tasks, with natural-language AI workflows routed by a Manager agent to Sales, Support, Finance, and Knowledge agents for collections, triage, and RAG-based policy lookup.",
      tags: ["React", "Spring Boot", "Python", "LLMs", "RAG"],
      liveUrl: "https://multiagentbusinessassistant.onrender.com",
    },
    {
      title: "Careerline — Study Abroad Event",
      description:
        "Landing page for a study-abroad counseling coffee event with session booking, mentor highlights, and social proof. Built with React.js for a mobile-first, conversion-focused experience.",
      tags: ["React", "Vercel", "Landing Page"],
      liveUrl: "https://careerline.vercel.app/",
    },
    {
      title: "Developer Portfolio Template",
      description:
        "Responsive portfolio website for a web developer and UI designer with services, project showcases, and contact form. Built as a React.js single-page application with reusable components.",
      tags: ["React", "SPA", "UI Design"],
      liveUrl: "https://portfolio-template-iota-gules.vercel.app/",
    },
    {
      title: "Yavin — Office Space Design",
      description:
        "Corporate website for an office interior design studio featuring services, project gallery, client testimonials, and quote requests. Clean, professional layout built with React.js.",
      tags: ["React", "Landing Page", "Responsive UI"],
      liveUrl: "https://yavin-office-drab.vercel.app/",
    },
    {
      title: "Corso — Training & Seminars",
      description:
        "Educational platform landing page for training and seminar videos with registration flows, course summaries, key takeaways, and email subscription.",
      tags: ["React", "Landing Page", "SPA"],
      liveUrl: "https://corso-indol.vercel.app/",
    },
  ],

  experience: [
    {
      role: "Software Engineer",
      company: "Netcracker Technology",
      period: "May 2025 — Sept 2026",
      description:
        "Improved reliability of Java and Go microservices for enterprise telecom workflows, reducing recurring production incidents. Optimized 3+ microservices cutting API response time by 25%. Leveraged Cursor AI for debugging, refactoring, and feature delivery while maintaining production quality.",
    },
    {
      role: "Software Developer",
      company: "Bell Canada (Amdocs)",
      period: "May 2020 — May 2025",
      description:
        "Designed SCIT and EPP platforms with React.js and Spring Boot, reducing processing times by 25–30%. Built 5+ microservices, bridged Tuxedo legacy services to REST APIs, and delivered 30+ production features. Used GitHub Copilot to accelerate Spring Boot development and automated RBA workflows.",
    },
    {
      role: "Software Developer Associate",
      company: "XLCOM (CRM)",
      period: "Nov 2019 — Apr 2020",
      description:
        "Contributed to CRM application development and maintenance, building backend components and improving system functionality within an Agile team.",
    },
    {
      role: "Software Developer Associate",
      company: "OPTUS (CRM)",
      period: "Jul 2019 — Oct 2019",
      description:
        "Assisted in CRM application development, supporting backend components and enhancing system functionality for enterprise customer management workflows.",
    },
  ],

  stats: [
    { label: "Years Experience", value: 7, suffix: "+" },
    { label: "Production Features", value: 30, suffix: "+" },
    { label: "Microservices Built", value: 5, suffix: "+" },
    { label: "API Performance Gain", value: 25, suffix: "%" },
  ],

  contact: {
    timezone: "IST (UTC+5:30)",
    responseTime: "Typically replies within 48 hours",
    highlights: [
      "Full-stack product development",
      "Microservices & REST API design",
      "React / Next.js frontends",
      "AI tooling & LLM-powered features",
    ],
  },
};
