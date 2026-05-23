// =============================================================
// src/components/About.tsx
// Professional About Me Section
// Aurora Intelligence Theme
// =============================================================

import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="about" className="section">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold tracking-wider uppercase mb-3">
          About Me
        </p>

        <h2 className="section-title gradient-text">
          Transforming Data into Intelligent Solutions
        </h2>

        <p className="section-subtitle mt-4">
          Combining analytical thinking, machine learning, and product design
          to build impactful solutions for real-world problems.
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid lg:grid-cols-2 gap-8 items-start">
        {/* Main Bio Card */}
        <div className="glass p-8 md:p-10">
          <h3 className="text-2xl font-bold mb-6 text-white">
            Professional Summary
          </h3>

          <p className="text-slate-300 leading-8 text-lg whitespace-pre-line">
            {profile.bio}
          </p>

          {/* Branding Statement */}
          <div className="mt-8 p-6 rounded-2xl bg-white/5 border border-white/5">
            <p className="text-violet-300 font-semibold italic leading-8">
              "{profile.branding}"
            </p>
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Specializations */}
          <div className="glass p-8">
            <h3 className="text-xl font-bold mb-6">
              Core Specializations
            </h3>

            <div className="flex flex-wrap gap-3">
              {profile.specializations.map((skill) => (
                <span
                  key={skill}
                  className="badge hover:border-violet-500/40"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Target Roles */}
          <div className="glass p-8">
            <h3 className="text-xl font-bold mb-6">
              Target Roles
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {profile.targetRoles.map((role) => (
                <div
                  key={role}
                  className="px-4 py-3 rounded-xl bg-white/5 border border-white/5 text-slate-300"
                >
                  {role}
                </div>
              ))}
            </div>
          </div>

          {/* Career Objective */}
          <div className="glass p-8">
            <h3 className="text-xl font-bold mb-4">
              Career Objective
            </h3>

            <p className="text-slate-400 leading-8">
              {profile.objective}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
