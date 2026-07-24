import type { PortfolioData } from "@/types/portfolio";

export const portfolio: PortfolioData = {
  name: "Anish Kumar",
  title: "Full Stack Developer",
  tagline:
    "I build fast, accessible web experiences with clean code and thoughtful design.",
  email: "ankushanish@gmail.com",
  location: "Pune, India",

  about: [
    "I'm a developer passionate about crafting digital products that are both beautiful and functional. I enjoy turning complex problems into simple, elegant solutions.",
    "When I'm not coding, you'll find me exploring new technologies, contributing to open source, or enjoying a good cup of coffee.",
  ],

  navLinks: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],

  socialLinks: [
    { label: "GitHub", href: "https://github.com/yourusername" },
    { label: "LinkedIn", href: "https://linkedin.com/in/yourusername" },
    { label: "Twitter", href: "https://twitter.com/yourusername" },
  ],

  skills: [
    { name: "TypeScript", category: "Languages" },
    { name: "JavaScript", category: "Languages" },
    { name: "Python", category: "Languages" },
    { name: "React", category: "Frontend" },
    { name: "Next.js", category: "Frontend" },
    { name: "Tailwind CSS", category: "Frontend" },
    { name: "Node.js", category: "Backend" },
    { name: "PostgreSQL", category: "Backend" },
    { name: "Docker", category: "Tools" },
    { name: "Git", category: "Tools" },
  ],

  projects: [
    {
      title: "Project One",
      description:
        "A full-stack web application with authentication, real-time updates, and a responsive dashboard.",
      tags: ["Next.js", "TypeScript", "PostgreSQL"],
      liveUrl: "https://example.com",
      repoUrl: "https://github.com/yourusername/project-one",
    },
    {
      title: "Project Two",
      description:
        "An open-source CLI tool that automates repetitive development workflows and boosts productivity.",
      tags: ["Node.js", "TypeScript", "CLI"],
      repoUrl: "https://github.com/yourusername/project-two",
    },
    {
      title: "Project Three",
      description:
        "A mobile-first landing page with smooth animations and optimized performance scores.",
      tags: ["React", "Tailwind CSS", "Framer Motion"],
      liveUrl: "https://example.com",
    },
  ],

  experience: [
    {
      role: "Software Engineer",
      company: "Company Name",
      period: "2023 — Present",
      description:
        "Built and maintained customer-facing web applications, improved performance by 40%, and mentored junior developers.",
    },
    {
      role: "Junior Developer",
      company: "Previous Company",
      period: "2021 — 2023",
      description:
        "Developed REST APIs, collaborated on agile teams, and contributed to the migration of a legacy codebase to React.",
    },
  ],

  stats: [
    { label: "Years Experience", value: 5, suffix: "+" },
    { label: "Projects Delivered", value: 24, suffix: "+" },
    { label: "Technologies", value: 15, suffix: "+" },
    { label: "Client Satisfaction", value: 99, suffix: "%" },
  ],
};
