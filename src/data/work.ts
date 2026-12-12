import type { SkillKey } from "@data/skills";

export type WorkItem = {
  id: string;
  title: string;
  company: string;
  companyURL?: string;
  /** Name of an icon in src/icons/ (rendered via astro-icon's local set) */
  companyLogo?: string;
  location?: string;
  employmentType?: string;
  startDate: string;
  endDate?: string;
  description?: string;
  skills?: SkillKey[];
  /** Link to a certificate, recommendation letter, or other verification */
  proofURL?: string;
  /** Path to a screenshot of the proof, e.g. /images/work/... */
  proofImage?: string;
  relatedPosts?: string[];
  relatedCaseStudies?: string[];
};

export const work: WorkItem[] = [
  {
    id: "upvdassoc",
    title: "Research and Development Officer",
    company: "UPV Data Science Society",
    companyLogo: "upvdassoc-logo",
    employmentType: "Volunteer",
    location: "Iloilo, Philippines",
    startDate: "2026-09",
    description:
      "Founding officer leading research and development for 100+ members. Designed and led DataLeaks, a 6-session workshop series from NumPy and Pandas through data cleaning, EDA, Git, statistical learning, and machine learning, capped by an independent mini-project.",
    skills: ["python", "numpy", "pandas", "sklearn", "git"],
  },
  {
    id: "sentimo",
    title: "Co-founder",
    company: "sentimo",
    companyURL: "https://sentimo.site",
    companyLogo: "sentimo-logo",
    employmentType: "Self-employed",
    location: "Iloilo, Philippines",
    startDate: "2026-08",
    description:
      "Co-founded an accounting startup for Filipino micro businesses, Region 6 champion at the Philippine Startup Challenge XI. Built a Taglish accounting assistant that works offline through an on-device model we fine-tuned.",
    skills: [
      "typescript",
      "nextjs",
      "reactNative",
      "expo",
      "supabase",
      "postgresql",
      "python",
      "pytorch",
      "huggingface",
      "llms",
      "system1Models",
    ],
    relatedPosts: ["psc11-reflections"],
  },
  {
    id: "morphelabs",
    title: "AI Automation Engineer",
    company: "MorpheLabs",
    companyURL: "https://morphelabs.org",
    companyLogo: "morphelabs-logo",
    employmentType: "Internship",
    location: "Remote",
    startDate: "2026-06",
    endDate: "2026-08",
    description:
      "Built an AI voice booking agent and a face clustering pipeline for photo search.",
    skills: [
      "n8n",
      "langchain",
      "langgraph",
      "python",
      "fastapi",
      "nextjs",
      "postgresql",
      "pgvector",
      "redis",
      "llms",
    ],
    proofImage: "/images/work/morphelabs/certificate-of-completion.png",
    relatedCaseStudies: ["morphevents", "morphestate"],
  },
  {
    id: "flyrank-ai",
    title: "Backend AI Engineer",
    company: "FlyRank AI",
    companyURL: "https://flyrank.ai",
    companyLogo: "flyrank-logo",
    employmentType: "Internship",
    location: "Remote",
    startDate: "2026-06",
    endDate: "2026-08",
    description:
      "Built an LLM metering and billing engine and a hybrid retrieval answer pipeline.",
    skills: [
      "python",
      "fastapi",
      "javascript",
      "express",
      "postgresql",
      "stripe",
      "llms",
    ],
    proofURL:
      "https://internship.flyrank.ai/verify/FR-D11-7EAB6-543B4?first_name=Andrian",
    proofImage: "/images/work/flyrank/certificate-of-completion.png",
    relatedCaseStudies: ["llm-metering-billing-engine"],
  },
  {
    id: "updssoc",
    title: "Web Developer (Branding & Creative)",
    company: "UP Data Science Society",
    companyURL: "https://updssoc.pages.dev",
    companyLogo: "updssoc-logo",
    employmentType: "Volunteer",
    location: "Remote",
    startDate: "2026-01",
    description:
      "Contributed to the organization's website and built a data visualization site featured by the organization, reaching 1,000+ viewers.",
    skills: [
      "python",
      "pandas",
      "sklearn",
      "react",
      "nextjs",
      "javascript",
      "typescript",
      "tailwind",
    ],
  },
  {
    id: "pagbutlak",
    title: "Lead Web Developer",
    company: "Pagbutlak",
    companyURL: "https://pagbutlak.org",
    companyLogo: "pagbutlak-logo",
    employmentType: "Volunteer",
    location: "Remote",
    startDate: "2025-09",
    description:
      "Designed system architecture and implemented a CMS, authentication, RBAC, and media uploads for 50+ editorial users; built a content migration pipeline for 300+ legacy articles.",
    skills: [
      "react",
      "nextjs",
      "postgresql",
      "javascript",
      "typescript",
      "tailwind",
    ],
  },
  {
    id: "komsai-org",
    title: "Web Developer",
    company: "Komsai.Org",
    companyURL: "https://komsai.org",
    companyLogo: "komsai-logo",
    employmentType: "Volunteer",
    location: "Remote",
    startDate: "2024-09",
    endDate: "2025-09",
    description:
      "Redesigned and rebuilt the organization website from a legacy implementation to a modern web stack, reducing update overhead for 10+ maintainers.",
    skills: ["react", "javascript", "typescript", "tailwind"],
  },
];
