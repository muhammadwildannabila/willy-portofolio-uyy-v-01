// =============================================================
// src/app/projects/[slug]/page.tsx
// Dynamic Project Detail Page
// =============================================================

import { notFound } from "next/navigation";
import { ExternalLink, GitBranch } from "lucide-react";
import { projects } from "@/data/projects";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="section">
      {/* Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold mb-4">
          {project.categoryLabel}
        </p>

        <h1 className="section-title gradient-text">
          {project.title}
        </h1>

        <p className="section-subtitle mt-4">
          {project.longDescription}
        </p>

        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            <GitBranch size={18} />
            GitHub Repository
          </a>

          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <ExternalLink size={18} />
            Live Demo
          </a>
        </div>
      </div>

      {/* Tech Stack */}
      <section className="glass p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">
          Technology Stack
        </h2>

        <div className="flex flex-wrap gap-3">
          {project.tech.map((tech) => (
            <span key={tech} className="badge">
              {tech}
            </span>
          ))}
        </div>
      </section>

      {/* Objectives */}
      <section className="glass p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">
          Project Objectives
        </h2>

        <ul className="space-y-3">
          {project.objectives.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-slate-300"
            >
              <span className="text-emerald-400 mt-1">▹</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Methodology */}
      <section className="glass p-8 mb-8">
        <h2 className="text-2xl font-bold mb-6">
          Methodology
        </h2>

        <ul className="space-y-3">
          {project.methodology.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-slate-300"
            >
              <span className="text-violet-400 mt-1">▹</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Results */}
      <section className="glass p-8">
        <h2 className="text-2xl font-bold mb-6">
          Key Results
        </h2>

        <ul className="space-y-3">
          {project.results.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 text-slate-300"
            >
              <span className="text-amber-400 mt-1">▹</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}