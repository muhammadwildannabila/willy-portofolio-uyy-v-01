// =============================================================
// src/components/ProjectFilter.tsx
// Interactive Project Category Filter
// Aurora Intelligence Theme
// =============================================================

"use client";

import { useMemo, useState } from "react";
import { ExternalLink, GitBranch } from "lucide-react";

type Category = "All" | "Core" | "Competition" | "Academic";

interface Project {
  title: string;
  category: Category;
  categoryLabel: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  metric: string;
}

const projects: Project[] = [
  {
    title: "Government Program Impact Intelligence",
    category: "Core",
    categoryLabel: "🟢 Core Project",
    description:
      "AI-powered executive dashboard for evaluating government program effectiveness and budget efficiency.",
    tech: ["Python", "Scikit-learn", "Plotly", "Streamlit"],
    github:
      "https://github.com/mwildannabila/core-government-program-impact-analysis",
    demo:
      "https://mwildannabila-core-government-program-impact-analysis.streamlit.app/",
    metric: "10,000 Programs Analyzed",
  },
  {
    title: "SewMe Online Tailoring Marketplace",
    category: "Core",
    categoryLabel: "🟢 Core Project",
    description:
      "Nationally funded startup marketplace connecting customers with local tailors.",
    tech: ["Laravel", "PHP", "Tailwind CSS", "MySQL"],
    github:
      "https://github.com/mwildannabila/sewme-online-tailoring-marketplace",
    demo: "https://www.figma.com/proto/cMmNkQqkHFaikbPd6onpUN/sewme",
    metric: "P2MW 2024 Funded",
  },
  {
    title: "Digital Inequality Dashboard",
    category: "Competition",
    categoryLabel: "🟡 Competition Project",
    description:
      "Competition project analyzing digital inequality across regions.",
    tech: ["Python", "Tableau", "Machine Learning"],
    github: "#",
    demo: "#",
    metric: "Competition Finalist",
  },
  {
    title: "Oil Palm Ripeness Classification",
    category: "Academic",
    categoryLabel: "🔵 Academic Project",
    description:
      "Deep learning and transfer learning models for fruit ripeness classification.",
    tech: ["TensorFlow", "CNN", "Vision Transformer"],
    github: "#",
    demo: "#",
    metric: "Computer Vision",
  },
];

const categories: Category[] = [
  "All",
  "Core",
  "Competition",
  "Academic",
];

export default function ProjectFilter() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All") {
      return projects;
    }

    return projects.filter(
      (project) => project.category === activeCategory
    );
  }, [activeCategory]);

  return (
    <section id="project-filter" className="section">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold tracking-wider uppercase mb-3">
          Interactive Portfolio
        </p>

        <h2 className="section-title gradient-text">
          Explore Projects by Category
        </h2>

        <p className="section-subtitle mt-4">
          Filter projects based on Core, Competition, and Academic categories.
        </p>
      </div>

      {/* Filter Buttons */}
      <div className="flex flex-wrap gap-3 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-3 rounded-full font-semibold transition-all ${
              activeCategory === category
                ? "bg-gradient-to-r from-violet-600 to-emerald-400 text-black shadow-lg"
                : "glass text-slate-300 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.title}
            className="glass p-6 flex flex-col"
          >
            <span className="text-emerald-400 text-sm font-semibold mb-3">
              {project.categoryLabel}
            </span>

            <h3 className="text-xl font-bold mb-3">
              {project.title}
            </h3>

            <p className="text-slate-400 text-sm leading-7 mb-4">
              {project.description}
            </p>

            <div className="badge mb-4 w-fit">
              {project.metric}
            </div>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tech) => (
                <span
                  key={tech}
                  className="badge text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="flex gap-3 mt-auto">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !px-4 !py-2 !text-sm"
              >
                <GitBranch size={16} />
                GitHub
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary !px-4 !py-2 !text-sm"
              >
                <ExternalLink size={16} />
                Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}