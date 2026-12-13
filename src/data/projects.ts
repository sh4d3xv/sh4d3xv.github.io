import { Project } from '../types';

export const projectsData: Project[] = [
  {
    id: "zenora",
    title: "ZENORA Remote Architecture",
    category: "systems",
    featured: true,
    status: "active",
    description: "Lightweight high-performance system control and remote administration platform designed for low-latency command execution.",
    longDescription: "ZENORA is an architecture built for system monitoring and remote node interaction. It combines lightweight node socket protocols with a clean web dashboard for real-time telemetry, command execution, and state management.",
    technologies: ["TypeScript", "Node.js", "React", "Express", "Tailwind CSS", "REST API"],
    highlights: [
      "Real-time node telemetry & command dispatching",
      "Minimalist dark command dashboard UI",
      "Low latency payload delivery and connection management"
    ],
    githubUrl: "https://github.com/sh4d3x/ZENORA-REMOTE"
  },
  {
    id: "android-kernel",
    title: "Android Kernel Optimization & Tuning",
    category: "kernel",
    featured: true,
    status: "active",
    description: "Custom ARM64 Linux kernel tuning focusing on CPU scheduling algorithms, zRAM compression, and Governor response rates.",
    longDescription: "Customized kernel source builds for ARM64 Android hardware aimed at maximizing sustained CPU efficiency, reducing frame jitter during intensive tasks, and optimizing swap memory compression routines.",
    technologies: ["C", "C++", "Linux Kernel", "ARM64 Architecture", "Bash", "Makefile", "Git"],
    highlights: [
      "Custom CPU governor profiles for low latency and balanced thermal management",
      "zRAM algorithm tuning (ZSTD / LZ4) for improved multitasking memory retention",
      "Backported upstream kernel scheduler fixes and I/O efficiency patches"
    ],
    githubUrl: "https://github.com/sh4d3x"
  },
  {
    id: "sh4d3x-portfolio-builder",
    title: "SH4D3X Portfolio Builder",
    category: "web",
    featured: true,
    status: "active",
    description: "A web-based portfolio builder for creating and customizing personal portfolio websites.",
    longDescription: "SH4D3X Portfolio Builder provides customizable templates and tools to build a personal portfolio website without starting from scratch.",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Supabase"],
    highlights: [
      "Multiple portfolio templates",
      "Customizable portfolio content",
      "Responsive portfolio websites"
    ],
    liveUrl: "https://builder.sh4d3x.my.id"
  },
  {
    id: "sh4d3x-web",
    title: "sh4d3x Modern Web Showcase",
    category: "web",
    featured: true,
    status: "completed",
    description: "Modern dark minimal personal identity website and digital project showcase built with React, TypeScript, and Tailwind CSS.",
    longDescription: "A custom personal web platform engineered without generic templates, featuring interactive project filters, live GitHub API synchronization with error state fallback, responsive navigation, and performance optimization.",
    technologies: ["React 19", "TypeScript", "Vite", "Tailwind CSS", "GitHub API"],
    highlights: [
      "Dark minimal aesthetic with bespoke color tokens and clean typography",
      "Live GitHub repository search and filter using GitHub API",
      "Responsive accessibility-focused design with smooth animations"
    ],
    githubUrl: "https://github.com/sh4d3x"
  }
];
