// =============================================================
// src/components/Projects.tsx
// Featured Projects Showcase Section
// Aurora Intelligence Theme
// =============================================================

import { ExternalLink, GitBranch } from "lucide-react";

interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  github: string;
  demo: string;
  metric: string;
}

const projects: Project[] = [
  {
    slug: "government-program-impact-intelligence",
    title: "Government Program Impact Intelligence",
    category: "🟢 Core Project",
    description:
      "AI-powered executive dashboard for evaluating government program effectiveness, budget efficiency, and strategic policy recommendations.",
    tech: ["Python", "Scikit-learn", "Plotly", "Streamlit"],
    image: "/images/projects/government-program-impact.png",
    github:
      "https://github.com/mwildannabila/core-government-program-impact-analysis",
    demo:
      "https://mwildannabila-core-government-program-impact-analysis.streamlit.app/",
    metric: "10,000 Programs Analyzed",
  },
  {
    slug: "smart-complaint-analytics-system",
    title: "Smart Complaint Analytics System",
    category: "🟢 Core Project",
    description:
      "NLP-based system for complaint classification, sentiment analysis, and public service insights.",
    tech: ["Python", "NLP", "Machine Learning", "Streamlit"],
    image: "/images/projects/complaint-analytics.png",
    github: "#",
    demo: "#",
    metric: "NLP Intelligence",
  },
  {
    slug: "ai-customer-churn-intelligence",
    title: "AI Customer Churn Intelligence",
    category: "🟢 Core Project",
    description:
      "Predictive analytics platform to identify customer churn and generate retention strategies.",
    tech: ["Python", "XGBoost", "Business Intelligence"],
    image: "/images/projects/customer-churn.png",
    github: "#",
    demo: "#",
    metric: "Retention Analytics",
  },
  {
    slug: "oil-palm-ripeness-classification",
    title: "Oil Palm Ripeness Classification",
    category: "🔵 Academic Project",
    description:
      "Deep learning and transfer learning models for oil palm fruit ripeness classification.",
    tech: ["TensorFlow", "CNN", "Vision Transformer"],
    image: "/images/projects/oil-palm.png",
    github: "#",
    demo: "#",
    metric: "Computer Vision",
  },
  {
    slug: "sewme-online-tailoring-marketplace",
    title: "SewMe Online Tailoring Marketplace",
    category: "🟢 Core Project",
    description:
      "Nationally funded startup marketplace connecting customers with local tailors. SewMe secured Rp15,000,000 in national funding through P2MW 2024 and helped Universitas Muhammadiyah Malang become one of the Top 10 universities receiving national P2MW funding in 2024, based on the project proposal and traction data. :contentReference[oaicite:0]{index=0} :contentReference[oaicite:1]{index=1}",
    tech: ["Laravel", "PHP", "Tailwind CSS", "MySQL"],
    image: "/images/projects/sewme.png",
    github:
      "https://github.com/mwildannabila/sewme-online-tailoring-marketplace",
    demo:
      "https://www.figma.com/proto/cMmNkQqkHFaikbPd6onpUN/sewme",
    metric: "P2MW 2024 Funded",
  },
  {
    slug: "digital-inequality-dashboard",
    title: "Digital Inequality Dashboard",
    category: "🟡 Competition Project",
    description:
      "Competition finalist dashboard analyzing digital inequality across regions.",
    tech: ["Python", "Tableau", "Machine Learning"],
    image: "/images/projects/digital-inequality.png",
    github: "#",
    demo: "#",
    metric: "Competition Finalist",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold tracking-wider uppercase mb-3">
          Featured Projects
        </p>

        <h2 className="section-title gradient-text">
          Selected Work & Technical Portfolio
        </h2>

        <p className="section-subtitle mt-4">
          A curated collection of end-to-end projects spanning Data Science,
          Machine Learning, Artificial Intelligence, Business Intelligence,
          and Product Development.
        </p>
      </div>

      {/* Projects Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {projects.map((project) => (
          <div
            key={project.slug}
            className="glass overflow-hidden group"
          >
            {/* Project Image Placeholder */}
            <div className="relative h-52 bg-slate-800 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600/20 via-transparent to-emerald-400/10" />

              {/* Placeholder if image not available */}
              <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-30">
                🚀
              </div>

              {/* Metric Badge */}
              <div className="absolute top-4 right-4 badge bg-black/40">
                {project.metric}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Category */}
              <p className="text-emerald-400 text-sm font-semibold mb-3">
                {project.category}
              </p>

              {/* Title */}
              <h3 className="text-xl font-bold mb-3 leading-snug">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-slate-400 text-sm leading-7 mb-5">
                {project.description}
              </p>

              {/* Tech Stack */}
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

              {/* Links */}
              <div className="flex items-center gap-3">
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
                  href={`/projects/${project.slug}`}
                  className="btn-primary !px-4 !py-2 !text-sm"
                >
                  <ExternalLink size={16} />
                  View Details
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}