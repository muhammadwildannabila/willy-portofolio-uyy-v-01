// =============================================================
// src/components/Hero.tsx
// Premium Hero Section
// Aurora Intelligence Theme
// =============================================================

import Image from "next/image";
import {
  ArrowRight,
  Download,
  GitBranch,
  Link,
  Mail,
  MapPin,
} from "lucide-react";
import { profile } from "@/data/profile";

export default function Hero() {
  return (
    <section className="section min-h-screen flex items-center relative">
      <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
        {/* =====================================================
            LEFT CONTENT
        ===================================================== */}
        <div>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 badge mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            Open to Internship & Full-Time Opportunities
          </div>

          {/* Academic Background */}
          <p className="text-emerald-400 font-semibold mb-4 tracking-wide">
            {profile.major} Student at {profile.university}
          </p>

          {/* Name */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight tracking-tight">
            <span className="gradient-text">{profile.name}</span>
          </h1>

          {/* Professional Title */}
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-200 mt-6 leading-snug">
            {profile.title}
          </h2>

          {/* Tagline */}
          <p className="text-slate-400 text-lg md:text-xl leading-9 mt-8 max-w-2xl">
            {profile.tagline}
          </p>

          {/* Location */}
          <div className="flex items-center gap-2 mt-6 text-slate-500">
            <MapPin size={18} className="text-violet-400" />
            <span>{profile.location}</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mt-10">
            <a href="#projects" className="btn-primary">
              View Projects
              <ArrowRight size={18} />
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              <Download size={18} />
              Download Resume
            </a>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-10">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 glass flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="GitHub"
            >
              <GitBranch size={20} />
            </a>

            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 glass flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="LinkedIn"
            >
              <Link size={20} />
            </a>

            <a
              href={profile.social.email}
              className="w-12 h-12 glass flex items-center justify-center hover:scale-110 transition-transform"
              aria-label="Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* =====================================================
            RIGHT CONTENT - PROFILE IMAGE
        ===================================================== */}
        <div className="flex justify-center lg:justify-end">
          <div className="relative animate-float">
            {/* Glow Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-violet-600/30 via-emerald-400/10 to-cyan-400/20 blur-3xl rounded-full scale-110"></div>

            {/* Profile Card */}
            <div className="relative glass p-6 rounded-[2rem] image-glow">
              <Image
                src="/images/profile/wildan-profile.png"
                alt="Muhammad Wildan Nabila"
                width={1000}
                height={1000}
                priority
                className="rounded-[1.5rem] object-cover w-full max-w-[420px]"
              />

              {/* Decorative Corner Badge */}
              <div className="absolute -top-4 -right-4 px-4 py-2 rounded-full bg-gradient-to-r from-violet-600 to-emerald-400 text-black font-bold text-sm shadow-xl">
                AI • DS • ML
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}