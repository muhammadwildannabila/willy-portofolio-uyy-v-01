// =============================================================
// src/components/Footer.tsx
// Premium Footer Section
// Aurora Intelligence Theme
// =============================================================

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="section pt-0">
      <div className="glass p-8 md:p-10 text-center">
        <h3 className="text-2xl md:text-3xl font-bold gradient-text mb-4">
          Muhammad Wildan Nabila
        </h3>

        <p className="text-slate-400 leading-8 max-w-3xl mx-auto">
          Aspiring Data Scientist & AI Engineer passionate about building
          intelligent solutions through Data Science, Machine Learning,
          Natural Language Processing, and Artificial Intelligence.
        </p>

        <div className="w-24 h-px bg-gradient-to-r from-violet-500 to-emerald-400 mx-auto my-8"></div>

        <p className="text-slate-500 text-sm">
          © {currentYear} Muhammad Wildan Nabila. All rights reserved.
        </p>

        <p className="text-slate-600 text-sm mt-2">
          Built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.
        </p>
      </div>
    </footer>
  );
}