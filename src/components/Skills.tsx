// =============================================================
// src/components/Skills.tsx
// Skills & Technology Stack Section
// Aurora Intelligence Theme
// =============================================================

const skillCategories = [
  {
    title: "Programming Languages",
    icon: "💻",
    color: "from-violet-500 to-fuchsia-500",
    skills: [
      "Python",
      "SQL",
      "JavaScript",
      "TypeScript",
      "PHP",
      "R",
    ],
  },
  {
    title: "Data Science & AI",
    icon: "🤖",
    color: "from-emerald-400 to-cyan-400",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "TensorFlow",
      "PyTorch",
      "NLTK",
      "OpenCV",
      "XGBoost",
    ],
  },
  {
    title: "Visualization & BI",
    icon: "📊",
    color: "from-amber-400 to-orange-400",
    skills: [
      "Plotly",
      "Matplotlib",
      "Seaborn",
      "Power BI",
      "Tableau",
      "Streamlit",
      "Looker Studio",
    ],
  },
  {
    title: "Web Development",
    icon: "🌐",
    color: "from-pink-500 to-violet-500",
    skills: [
      "Next.js",
      "React",
      "Laravel",
      "Tailwind CSS",
      "MySQL",
      "Vercel",
    ],
  },
  {
    title: "Design & Productivity",
    icon: "🎨",
    color: "from-cyan-400 to-blue-500",
    skills: [
      "Figma",
      "Canva",
      "Adobe Photoshop",
      "Git",
      "GitHub",
      "VS Code",
    ],
  },
  {
    title: "Core Competencies",
    icon: "🧠",
    color: "from-purple-500 to-indigo-500",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "NLP",
      "Computer Vision",
      "Business Intelligence",
      "Product Development",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold tracking-wider uppercase mb-3">
          Skills & Tech Stack
        </p>

        <h2 className="section-title gradient-text">
          Technologies I Work With
        </h2>

        <p className="section-subtitle mt-4">
          A multidisciplinary toolkit spanning Data Science, Artificial
          Intelligence, Web Development, Business Intelligence, and Product Design.
        </p>
      </div>

      {/* Skills Grid */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="glass p-8 relative overflow-hidden group"
          >
            {/* Hover Glow */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
            />

            {/* Header */}
            <div className="relative z-10">
              <div className="text-3xl mb-4">{category.icon}</div>

              <h3 className="text-xl font-bold mb-6">
                {category.title}
              </h3>

              {/* Skills */}
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="badge hover:border-violet-500/40 transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}