import { SkillCategory } from '../types';

export const skillsData: SkillCategory[] = [
  {
    title: "Programming Languages",
    description: "Core languages for low-level systems engineering and full-stack software development.",
    skills: [
      { name: "C / C++", level: "Proficient" },
      { name: "TypeScript", level: "Advanced" },
      { name: "JavaScript (ESNext)", level: "Advanced" },
      { name: "Shell / Bash", level: "Advanced" },
      { name: "HTML5 & CSS3", level: "Advanced" },
      { name: "Rust", level: "Intermediate" }
    ]
  },
  {
    title: "Systems & Kernel",
    description: "Low-level system architecture, kernel parameters, compilation, and performance profiling.",
    skills: [
      { name: "Linux Kernel Architecture", level: "Proficient" },
      { name: "ARM64 Toolchains", level: "Proficient" },
      { name: "zRAM & Swap Tuning", level: "Advanced" },
      { name: "CPU Schedulers & Governors", level: "Proficient" },
      { name: "Git Patch Management", level: "Advanced" },
      { name: "System Telemetry", level: "Proficient" }
    ]
  },
  {
    title: "Web Engineering",
    description: "Frameworks, tooling, and styling libraries for modern fast-loading interfaces.",
    skills: [
      { name: "React 19", level: "Advanced" },
      { name: "Vite Bundler", level: "Advanced" },
      { name: "Tailwind CSS", level: "Advanced" },
      { name: "Node.js & Express", level: "Proficient" },
      { name: "RESTful APIs", level: "Advanced" },
      { name: "PostCSS & Web Performance", level: "Proficient" }
    ]
  },
  {
    title: "Tools & Ecosystem",
    description: "Development environment, version control, build tools, and terminal workflows.",
    skills: [
      { name: "Git & GitHub", level: "Advanced" },
      { name: "GitHub Actions (CI/CD)", level: "Proficient" },
      { name: "VS Code & Terminal", level: "Advanced" },
      { name: "Linux Administration", level: "Proficient" },
      { name: "Docker Containerization", level: "Intermediate" },
      { name: "ADB & Android Tooling", level: "Advanced" }
    ]
  }
];
