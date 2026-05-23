// =============================================================
// src/components/Contact.tsx
// Contact & Resume Section
// Aurora Intelligence Theme
// =============================================================

import {
  Download,
  GitBranch,
  Link,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="contact" className="section">
      {/* Section Header */}
      <div className="mb-12">
        <p className="text-emerald-400 font-semibold tracking-wider uppercase mb-3">
          Contact
        </p>

        <h2 className="section-title gradient-text">
          Let&apos;s Build Something Intelligent Together
        </h2>

        <p className="section-subtitle mt-4">
          I am open to internship opportunities, research collaborations,
          freelance projects, and full-time roles in Data Science,
          Machine Learning, and Artificial Intelligence.
        </p>
      </div>

      {/* Contact Grid */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left Card - Contact Info */}
        <div className="glass p-8 md:p-10">
          <h3 className="text-2xl font-bold mb-8">
            Get in Touch
          </h3>

          <div className="space-y-5">
            {/* Email */}
            <a
              href={profile.social.email}
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-violet-600 to-emerald-400 flex items-center justify-center text-black">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Email</p>
                <p className="text-slate-200">{profile.email}</p>
              </div>
            </a>

            {/* GitHub */}
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center">
                <GitBranch size={20} />
              </div>
              <div>
                <p className="text-sm text-slate-500">GitHub</p>
                <p className="text-slate-200">github.com/mwildannabila</p>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-violet-500/30 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <Link size={20} />
              </div>
              <div>
                <p className="text-sm text-slate-500">LinkedIn</p>
                <p className="text-slate-200">Connect with me professionally</p>
              </div>
            </a>

            {/* Location */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-black">
                <MapPin size={20} />
              </div>
              <div>
                <p className="text-sm text-slate-500">Location</p>
                <p className="text-slate-200">{profile.location}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Card - Resume CTA */}
        <div className="glass p-8 md:p-10 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 badge mb-6">
              <span className="text-emerald-400">●</span>
              Available for Opportunities
            </div>

            <h3 className="text-3xl font-bold leading-tight mb-6">
              Download My Resume
            </h3>

            <p className="text-slate-400 leading-8 text-lg">
              Explore my academic background, technical skills, project
              portfolio, achievements, and professional experience in a
              concise ATS-friendly resume.
            </p>
          </div>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href={profile.social.email}
              className="btn-secondary"
            >
              <Send size={18} />
              Contact Me
            </a>
          </div>

          {/* Closing Quote */}
          <div className="mt-10 p-5 rounded-2xl bg-white/5 border border-white/5">
            <p className="text-violet-300 italic leading-8">
              "Transforming data into intelligent solutions and strategic
              insights."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}