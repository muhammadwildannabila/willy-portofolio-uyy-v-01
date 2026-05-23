// =============================================================
// src/components/Metrics.tsx
// Key Metrics / Achievement Statistics Section
// Aurora Intelligence Theme
// =============================================================

import { profile } from "@/data/profile";

const metrics = [
  {
    label: "Projects Completed",
    value: profile.metrics.projects,
    description: "End-to-end portfolio projects across AI, Data Science, and BI.",
    gradient: "from-violet-500 to-fuchsia-500",
    icon: "🚀",
  },
  {
    label: "Certifications",
    value: profile.metrics.certifications,
    description: "Professional certifications in data, analytics, and technology.",
    gradient: "from-emerald-400 to-cyan-400",
    icon: "📜",
  },
  {
    label: "Competition Awards",
    value: profile.metrics.awards,
    description: "Achievements in data science and innovation competitions.",
    gradient: "from-amber-400 to-orange-400",
    icon: "🏆",
  },
  {
    label: "Nationally Funded Startup",
    value: profile.metrics.startup,
    description: "P2MW 2024 startup venture funded by the Indonesian government.",
    gradient: "from-pink-500 to-violet-500",
    icon: "💡",
  },
];

export default function Metrics() {
  return (
    <section id="metrics" className="section pt-0">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold tracking-wider uppercase mb-3">
          Key Metrics
        </p>

        <h2 className="section-title gradient-text">
          Portfolio at a Glance
        </h2>

        <p className="section-subtitle mt-4">
          Quantifiable achievements that reflect technical depth, innovation,
          and real-world impact across projects, competitions, and entrepreneurship.
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="glass p-8 text-center relative overflow-hidden group"
          >
            {/* Background Glow */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${metric.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
            />

            {/* Icon */}
            <div className="text-3xl mb-4 relative z-10">
              {metric.icon}
            </div>

            {/* Value */}
            <div className="relative z-10">
              <div
                className={`metric-value bg-gradient-to-r ${metric.gradient} bg-clip-text text-transparent`}
              >
                {metric.value}
              </div>

              <div className="metric-label font-semibold text-white mt-3">
                {metric.label}
              </div>

              <p className="text-slate-400 text-sm leading-7 mt-4">
                {metric.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}