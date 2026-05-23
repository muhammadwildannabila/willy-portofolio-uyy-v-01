// =============================================================
// src/components/Achievements.tsx
// Achievements & Awards Section
// Aurora Intelligence Theme
// =============================================================

const achievements = [
  {
    title: "P2MW 2024 National Funding Recipient",
    organization: "Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi",
    description:
      "Secured Rp15,000,000 in national startup funding through the Program Pembinaan Mahasiswa Wirausaha (P2MW) 2024 for the SewMe digital tailoring marketplace.",
    year: "2024",
    icon: "🚀",
    gradient: "from-violet-500 to-fuchsia-500",
  },
  {
    title: "Top 10 National P2MW Funding Recipient Universities",
    organization: "Universitas Muhammadiyah Malang",
    description:
      "Contributed to Universitas Muhammadiyah Malang being recognized as one of the Top 10 universities receiving national P2MW funding in 2024.",
    year: "2024",
    icon: "🏆",
    gradient: "from-amber-400 to-orange-400",
  },
  {
    title: "3rd Place Winner — DATA Slayer 2025",
    organization: "Data Science Competition",
    description:
      "Achieved third place in a competitive data science competition by developing analytical and predictive solutions.",
    year: "2025",
    icon: "🥉",
    gradient: "from-emerald-400 to-cyan-400",
  },
  {
    title: "Internship at DISKOMINFO Kota Batu",
    organization: "Dinas Komunikasi dan Informatika Kota Batu",
    description:
      "Developed end-to-end analytics and machine learning projects to support data-driven government decision making.",
    year: "2025",
    icon: "🏛️",
    gradient: "from-pink-500 to-violet-500",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="section">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold tracking-wider uppercase mb-3">
          Achievements & Awards
        </p>

        <h2 className="section-title gradient-text">
          Milestones That Define My Journey
        </h2>

        <p className="section-subtitle mt-4">
          Key accomplishments across entrepreneurship, competitions, and
          professional experience that demonstrate innovation, leadership,
          and technical excellence.
        </p>
      </div>

      {/* Timeline Grid */}
      <div className="grid lg:grid-cols-2 gap-6">
        {achievements.map((achievement) => (
          <div
            key={achievement.title}
            className="glass p-8 relative overflow-hidden group"
          >
            {/* Hover Glow */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${achievement.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
            />

            <div className="relative z-10">
              {/* Top Row */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="text-4xl">{achievement.icon}</div>

                <span className="badge">
                  {achievement.year}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold leading-snug mb-3">
                {achievement.title}
              </h3>

              {/* Organization */}
              <p className="text-emerald-400 font-medium mb-4">
                {achievement.organization}
              </p>

              {/* Description */}
              <p className="text-slate-400 leading-7 text-sm">
                {achievement.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}