// =============================================================
// src/data/projects.ts
// Centralized Project Data for Dynamic Project Detail Pages
// =============================================================

export interface Project {
  slug: string;
  title: string;
  category: "Core" | "Competition" | "Academic";
  categoryLabel: string;
  description: string;
  longDescription: string;
  tech: string[];
  github: string;
  demo: string;
  metric: string;
  heroImage: string;
  screenshots: string[];
  objectives: string[];
  methodology: string[];
  results: string[];
}

export const projects: Project[] = [
  {
    slug: "government-program-impact-intelligence",
    title: "Government Program Impact Intelligence",
    category: "Core",
    categoryLabel: "🟢 Core Project",
    description:
      "AI-powered executive dashboard for evaluating government program effectiveness and budget efficiency.",
    longDescription:
      "An end-to-end Data Science and Machine Learning platform developed during my internship at DISKOMINFO Kota Batu. The system evaluates government program effectiveness, predicts impact, and generates strategic recommendations for evidence-based policymaking.",
    tech: [
      "Python",
      "Pandas",
      "Scikit-learn",
      "Plotly",
      "Streamlit",
      "Machine Learning",
    ],
    github:
      "https://github.com/mwildannabila/core-government-program-impact-analysis",
    demo:
      "https://mwildannabila-core-government-program-impact-analysis.streamlit.app/",
    metric: "10,000 Programs Analyzed",
    heroImage: "/images/projects/government-program-impact.png",
    screenshots: [
      "/images/projects/government-program-impact-1.png",
      "/images/projects/government-program-impact-2.png",
      "/images/projects/government-program-impact-3.png",
    ],
    objectives: [
      "Evaluate government program effectiveness.",
      "Measure budget efficiency and ROI.",
      "Predict impact categories using machine learning.",
      "Generate strategic recommendations.",
    ],
    methodology: [
      "Synthetic data generation.",
      "Data preprocessing and feature engineering.",
      "Exploratory data analysis.",
      "Random Forest classification.",
      "Interactive Streamlit dashboard development.",
    ],
    results: [
      "F1 Score: 0.993",
      "Interactive executive dashboard deployed online.",
      "AI-powered policy recommendations.",
    ],
  },

  {
    slug: "sewme-online-tailoring-marketplace",
    title: "SewMe Online Tailoring Marketplace",
    category: "Core",
    categoryLabel: "🟢 Core Project",
    description:
      "Nationally funded startup marketplace connecting customers with local tailors.",
    longDescription:
      "A startup project funded through P2MW 2024 with Rp15,000,000 in national funding. SewMe digitizes traditional tailoring services by connecting customers with trusted local tailors.",
    tech: [
      "Laravel",
      "PHP",
      "Tailwind CSS",
      "MySQL",
      "Midtrans",
      "Figma",
    ],
    github:
      "https://github.com/mwildannabila/sewme-online-tailoring-marketplace",
    demo:
      "https://www.figma.com/proto/cMmNkQqkHFaikbPd6onpUN/sewme",
    metric: "P2MW 2024 Funded",
    heroImage: "/images/projects/sewme.png",
    screenshots: [
      "/images/projects/sewme-1.png",
      "/images/projects/sewme-2.png",
      "/images/projects/sewme-3.png",
    ],
    objectives: [
      "Digitize tailoring services.",
      "Connect customers and local tailors.",
      "Enable secure online transactions.",
      "Empower UMKM tailors.",
    ],
    methodology: [
      "Market validation.",
      "UI/UX design in Figma.",
      "Laravel full-stack development.",
      "Payment gateway integration.",
    ],
    results: [
      "124 active users.",
      "21 verified tailor partners.",
      "National startup funding recipient.",
    ],
  },
];