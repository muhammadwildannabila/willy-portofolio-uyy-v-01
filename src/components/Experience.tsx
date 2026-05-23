// =============================================================
// src/components/Experience.tsx
// Experience Section
// Aurora Intelligence Theme
// =============================================================

const experiences = [
  {
    role: "Data Science & Machine Learning Intern",
    organization: "Dinas Komunikasi dan Informatika (DISKOMINFO) Kota Batu",
    period: "2025",
    location: "Batu, East Java, Indonesia",
    type: "Internship",
    icon: "🏛️",
    gradient: "from-violet-500 to-fuchsia-500",
    achievements: [
      "Developed end-to-end Data Science and Machine Learning projects for government analytics.",
      "Built interactive executive dashboards using Python, Plotly, and Streamlit.",
      "Performed data preprocessing, feature engineering, and predictive modeling.",
      "Generated AI-powered strategic recommendations to support evidence-based policymaking.",
    ],
  },
  {
    role: "Chief Design Officer (CDO)",
    organization: "SewMe — Online Tailoring Marketplace",
    period: "2024",
    location: "Malang, East Java, Indonesia",
    type: "Startup",
    icon: "🧵",
    gradient: "from-emerald-400 to-cyan-400",
    achievements: [
      "Designed the UI/UX prototype using Figma.",
      "Developed the brand identity and visual communication materials.",
      "Collaborated with cross-functional team members to define product features.",
      "Contributed to securing Rp15,000,000 in national P2MW 2024 funding.",
    ],
  },
  {
    role: "Informatics Student",
    organization: "Universitas Muhammadiyah Malang",
    period: "2022 – Present",
    location: "Malang, East Java, Indonesia",
    type: "Education",
    icon: "🎓",
    gradient: "from-amber-400 to-orange-400",
    achievements: [
      "Focused on Data Science, Machine Learning, NLP, and Artificial Intelligence.",
      "Developed multiple portfolio projects and research-based applications.",
      "Participated in national competitions and entrepreneurial programs.",
      "Built strong foundations in algorithms, statistics, and software engineering.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold tracking-wider uppercase mb-3">
          Experience
        </p>

        <h2 className="section-title gradient-text">
          Professional Journey & Leadership
        </h2>

        <p className="section-subtitle mt-4">
          Experiences that shaped my technical expertise, entrepreneurial
          mindset, and leadership capabilities.
        </p>
      </div>

      {/* Timeline */}
      <div className="space-y-6">
        {experiences.map((experience) => (
          <div
            key={`${experience.role}-${experience.organization}`}
            className="glass p-8 relative overflow-hidden group"
          >
            {/* Hover Glow */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${experience.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
            />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-6">
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className="text-4xl">
                    {experience.icon}
                  </div>

                  {/* Main Info */}
                  <div>
                    <h3 className="text-2xl font-bold leading-snug">
                      {experience.role}
                    </h3>

                    <p className="text-emerald-400 font-semibold mt-2">
                      {experience.organization}
                    </p>

                    <p className="text-slate-500 text-sm mt-2">
                      {experience.location}
                    </p>
                  </div>
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-3">
                  <span className="badge">
                    {experience.type}
                  </span>
                  <span className="badge">
                    {experience.period}
                  </span>
                </div>
              </div>

              {/* Achievements */}
              <ul className="space-y-3">
                {experience.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex items-start gap-3 text-slate-300 leading-7"
                  >
                    <span className="text-emerald-400 mt-1">▹</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}