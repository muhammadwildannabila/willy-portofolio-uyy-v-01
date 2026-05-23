// =============================================================
// src/components/Certifications.tsx
// Certifications Section
// Aurora Intelligence Theme
// =============================================================

import { ExternalLink } from "lucide-react";

const certifications = [
  {
    title: "Data Science and Machine Learning",
    issuer: "Professional Certification",
    year: "2025",
    image: "/images/certificates/data-science-cert.jpg",
    credentialUrl: "#",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    title: "Python for Data Analysis",
    issuer: "Online Learning Platform",
    year: "2025",
    image: "/images/certificates/python-data-analysis.jpg",
    credentialUrl: "#",
    gradient: "from-emerald-400 to-cyan-400",
  },
  {
    title: "Natural Language Processing",
    issuer: "Professional Certification",
    year: "2025",
    image: "/images/certificates/nlp-cert.jpg",
    credentialUrl: "#",
    gradient: "from-pink-500 to-violet-500",
  },
  {
    title: "Deep Learning Specialization",
    issuer: "Online Learning Platform",
    year: "2024",
    image: "/images/certificates/deep-learning.jpg",
    credentialUrl: "#",
    gradient: "from-amber-400 to-orange-400",
  },
  {
    title: "Business Intelligence & Dashboard",
    issuer: "Professional Certification",
    year: "2024",
    image: "/images/certificates/business-intelligence.jpg",
    credentialUrl: "#",
    gradient: "from-cyan-400 to-blue-500",
  },
  {
    title: "UI/UX Design with Figma",
    issuer: "Design Certification",
    year: "2024",
    image: "/images/certificates/uiux-figma.jpg",
    credentialUrl: "#",
    gradient: "from-purple-500 to-indigo-500",
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="section">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold tracking-wider uppercase mb-3">
          Certifications
        </p>

        <h2 className="section-title gradient-text">
          Continuous Learning & Professional Development
        </h2>

        <p className="section-subtitle mt-4">
          Selected certifications that strengthen my expertise in Data Science,
          Machine Learning, Artificial Intelligence, and Product Design.
        </p>
      </div>

      {/* Certifications Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {certifications.map((certification) => (
          <div
            key={certification.title}
            className="glass overflow-hidden group"
          >
            {/* Certificate Preview */}
            <div className="relative h-48 bg-slate-800 overflow-hidden">
              {/* Hover Glow */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${certification.gradient} opacity-10`}
              />

              {/* Placeholder Icon */}
              <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-40">
                📜
              </div>

              {/* Year Badge */}
              <div className="absolute top-4 right-4 badge bg-black/40">
                {certification.year}
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Title */}
              <h3 className="text-xl font-bold leading-snug mb-3">
                {certification.title}
              </h3>

              {/* Issuer */}
              <p className="text-emerald-400 font-medium mb-4">
                {certification.issuer}
              </p>

              {/* View Credential */}
              <a
                href={certification.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary !px-4 !py-2 !text-sm"
              >
                <ExternalLink size={16} />
                View Credential
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}