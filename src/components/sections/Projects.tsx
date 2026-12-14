"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import {
  BrainCircuit, Scale, Activity, Mountain, ShieldCheck, Bot, FolderGit2,
  ArrowUpRight, X, Trophy, Lock, CheckCircle2, Layers, Sparkles,
} from "lucide-react";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.1-.34 6.33-1.53 6.33-6.98 0-1.5-.5-2.8-1.4-3.8.1-.3.6-1.8-.1-3.8 0 0-1.1-.4-3.6 1.3a12.3 12.3 0 0 0-6.6 0C6.2 3.6 5.1 4 5.1 4c-.7 2-.2 3.5-.1 3.8-.9 1-1.4 2.3-1.4 3.8 0 5.4 3.2 6.6 6.3 7A4.8 4.8 0 0 0 9 18v4" />
  </svg>
);

type Category = "GenAI & Agents" | "RAG" | "Machine Learning" | "MLOps";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  context: string; // "Personal project", "Air France", ...
  badge?: string;
  categories: Category[];
  icon: React.ReactNode;
  gradient: string;
  description: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  confidential?: boolean;
}

// Edit this array to add, remove or reorder projects.
const PROJECTS: Project[] = [
  {
    id: "alpinia",
    title: "AlpinIA",
    subtitle: "AI marketing platform for tourism",
    year: "2026",
    context: "Hackathon",
    badge: "Generative AI Hackathon Finalist",
    categories: ["GenAI & Agents", "Machine Learning"],
    icon: <Mountain className="w-10 h-10" />,
    gradient: "from-sky-500/40 via-indigo-600/30 to-violet-700/40",
    description:
      "An AI marketing-advice platform for tourism: ETL pipeline with double validation by AI agents (LLM-as-a-Judge), ML models for market and customer segmentation, and a Gemini-powered conversational assistant.",
    highlights: [
      "ETL pipeline with double validation by AI agents (LLM-as-a-Judge)",
      "Behavioral segmentation of markets and customers with K-Means and XGBoost",
      "+45% budget uplift validated by backtest",
      "Conversational assistant built on the Gemini API",
    ],
    metrics: [
      { value: "+45%", label: "Budget uplift" },
      { value: "Finalist", label: "GenAI Hackathon" },
    ],
    tech: ["Python", "Gemini API", "LLM-as-a-Judge", "K-Means", "XGBoost", "ETL"],
    githubUrl: "https://github.com/abdelaziz-lounes",
  },
  {
    id: "legal-rag",
    title: "FR AI Legal Assistant",
    subtitle: "End-to-end legal RAG system",
    year: "2025",
    context: "Personal project",
    badge: "MLOps",
    categories: ["RAG", "MLOps", "GenAI & Agents"],
    icon: <Scale className="w-10 h-10" />,
    gradient: "from-emerald-500/40 via-teal-600/30 to-cyan-700/40",
    description:
      "A complete RAG pipeline over the French Labour Code: Legifrance data, Snowflake Cortex embeddings and GPU generation with Ollama, industrialized with a full MLOps stack.",
    highlights: [
      "Ingestion from the Legifrance API (PISTE)",
      "Vectorized 4,377 Labour Code articles with Snowflake Cortex AI (e5-base-v2)",
      "Answer generation with Ollama on GPU",
      "FastAPI, Redis, MLflow, Streamlit, Docker Compose and JWT auth",
      "CI/CD with GitHub Actions: 47 tests, 83% coverage",
    ],
    metrics: [
      { value: "87.5%", label: "Precision" },
      { value: "4 377", label: "Articles indexed" },
      { value: "83%", label: "Test coverage" },
    ],
    tech: ["FastAPI", "Snowflake Cortex", "Ollama", "Redis", "MLflow", "Streamlit", "Docker", "GitHub Actions"],
    githubUrl: "https://github.com/abdelaziz-lounes",
  },
  {
    id: "af-assistant",
    title: "Multi-Agent AI Assistant",
    subtitle: "Internal assistant deployed on GCP",
    year: "2025 – 2026",
    context: "Air France",
    badge: "In production",
    categories: ["GenAI & Agents", "RAG", "MLOps"],
    icon: <Bot className="w-10 h-10" />,
    gradient: "from-blue-600/40 via-blue-800/30 to-slate-800/40",
    description:
      "Multi-agent orchestration of an assistant that answers employee questions from 3 internal document bases. Built in a team of six and deployed on GCP.",
    highlights: [
      "Agents orchestrated over 3 internal document bases (5,000 documents)",
      "Deployed on GCP (Cloud Run, Vertex AI, Vector Search) for 500+ employees",
      "Sources cited in every answer",
      "Access limited by each user's permissions",
    ],
    metrics: [
      { value: "97%", label: "Precision" },
      { value: "500+", label: "Users" },
      { value: "5 000", label: "Documents" },
    ],
    tech: ["Python", "Vertex AI", "Cloud Run", "Vector Search", "MCP", "Docker", "GitHub Actions"],
    confidential: true,
  },
  {
    id: "compliance-rag",
    title: "Regulatory Compliance RAG",
    subtitle: "IATA · EASA · ICAO non-compliance detection",
    year: "2026",
    context: "Air France",
    categories: ["RAG", "GenAI & Agents"],
    icon: <ShieldCheck className="w-10 h-10" />,
    gradient: "from-rose-500/40 via-red-700/30 to-orange-700/40",
    description:
      "RAG pipeline for a platform that detects non-compliance with aviation rules: document import, indexing and search over regulatory texts.",
    highlights: [
      "Helped design the RAG pipeline: import, indexing and retrieval",
      "Covers IATA, EASA and ICAO regulations",
      "Helped put automated document processing into production",
    ],
    metrics: [
      { value: "3", label: "Regulators covered" },
    ],
    tech: ["Python", "RAG", "Vertex AI", "Vector Search", "GCP"],
    confidential: true,
  },
  {
    id: "cnc-monitoring",
    title: "Smart Electrical Signal Monitoring",
    subtitle: "IoT & Deep Learning",
    year: "2025",
    context: "Academic project",
    categories: ["Machine Learning"],
    icon: <Activity className="w-10 h-10" />,
    gradient: "from-amber-500/40 via-orange-600/30 to-yellow-700/40",
    description:
      "An IoT and deep learning system for real-time monitoring of CNC machines from their electrical signals.",
    highlights: [
      "Real-time acquisition of electrical signals from CNC machines",
      "Signal processing and feature extraction",
      "Compared DNN and LSTM architectures",
    ],
    metrics: [
      { value: "DNN vs LSTM", label: "Benchmark" },
    ],
    tech: ["Python", "TensorFlow", "Keras", "LSTM", "IoT", "Signal Processing"],
    githubUrl: "https://github.com/abdelaziz-lounes",
  },
  {
    id: "dok-assistant",
    title: "DOK Conversational Assistant",
    subtitle: "Search over the internal document base",
    year: "2025",
    context: "Air France",
    categories: ["GenAI & Agents", "RAG"],
    icon: <BrainCircuit className="w-10 h-10" />,
    gradient: "from-fuchsia-500/40 via-purple-700/30 to-indigo-800/40",
    description:
      "Prototype conversational assistant to make search easier in DOK, Air France's internal document base, with a documentation restructuring effort to improve answer quality.",
    highlights: [
      "Built and tested the conversational assistant prototype",
      "Reorganized hundreds of pages: classification, metadata and chunking",
      "Better answers and source traceability",
    ],
    metrics: [
      { value: "100s", label: "Pages restructured" },
    ],
    tech: ["Python", "LLM", "NLP", "Chunking", "Metadata"],
    confidential: true,
  },
];

const FILTERS: ("All" | Category)[] = ["All", "GenAI & Agents", "RAG", "Machine Learning", "MLOps"];

function ProjectVisual({ project, index, large }: { project: Project; index: number; large?: boolean }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${project.gradient} ${large ? "h-full min-h-[260px]" : "h-44"}`}>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_80%)]" />
      <div className="absolute -right-10 -bottom-10 w-48 h-48 rounded-full bg-white/10 blur-3xl" />
      <span className="absolute top-4 left-5 font-mono text-xs text-white/60 tracking-widest">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="p-5 rounded-3xl bg-midnight/40 backdrop-blur-md border border-white/15 text-white shadow-2xl group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
          {project.icon}
        </div>
      </div>
      {project.badge && (
        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-midnight/70 backdrop-blur border border-white/15 text-[10px] font-mono uppercase tracking-wider text-primary">
          {/finalist/i.test(project.badge) ? <Trophy className="w-3 h-3" /> : <Sparkles className="w-3 h-3" />} {project.badge}
        </span>
      )}
    </div>
  );
}

function ProjectLinks({ project, onDetails }: { project: Project; onDetails?: () => void }) {
  return (
    <div className="flex items-center gap-2">
      {onDetails && (
      <button
        onClick={onDetails}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/10 border border-primary/40 text-primary text-xs font-medium hover:bg-primary hover:text-midnight transition-colors"
      >
        Details <ArrowUpRight className="w-3.5 h-3.5" />
      </button>
      )}
      {project.githubUrl && (
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass border border-white/10 text-white text-xs hover:border-white/40 transition-colors"
        >
          <GithubIcon className="w-3.5 h-3.5" /> Code
        </a>
      )}
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass border border-white/10 text-white text-xs hover:border-white/40 transition-colors"
        >
          Live <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      )}
      {project.confidential && (
        <span className="inline-flex items-center gap-1.5 px-3 py-2 text-[11px] font-mono text-gray-500">
          <Lock className="w-3 h-3" /> Confidential
        </span>
      )}
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const visible = PROJECTS.filter((p) => filter === "All" || p.categories.includes(filter));
  const [featured, ...rest] = visible;
  const indexOf = (p: Project) => PROJECTS.indexOf(p);

  return (
    <section className="py-20 md:py-32 px-4 md:px-6 w-full min-h-screen relative overflow-hidden bg-midnight">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-1/3 -left-40 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary/10 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="text-secondary font-mono text-sm tracking-widest uppercase mb-6 block">
            <FolderGit2 className="inline-block w-4 h-4 mr-2 mb-1" />
            Selected Work
          </span>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white drop-shadow-2xl">
            Projects
          </h2>
          <p className="text-gray-400 font-light text-lg max-w-2xl mx-auto leading-relaxed">
            AI systems I built or helped ship, from production assistants at Air France to personal RAG and ML projects.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {FILTERS.map((f) => {
            const count = f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.categories.includes(f)).length;
            const active = filter === f;
            return (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`relative px-5 py-2 rounded-full text-xs font-mono uppercase tracking-widest border transition-colors ${
                  active ? "text-midnight border-primary" : "text-gray-400 border-white/10 hover:text-white hover:border-white/30 glass"
                }`}
              >
                {active && (
                  <motion.span layoutId="project-filter" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", bounce: 0.2, duration: 0.5 }} />
                )}
                <span className="relative z-10">
                  {f} <span className={active ? "text-midnight/60" : "text-gray-600"}>({count})</span>
                </span>
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="popLayout">
          {/* Featured (first visible) project */}
          {featured && (
            <motion.article
              key={`featured-${featured.id}`}
              layout
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.5 }}
              className="group glass rounded-[2rem] border border-white/10 hover:border-primary/30 overflow-hidden grid grid-cols-1 lg:grid-cols-2 mb-8 transition-colors"
            >
              <ProjectVisual project={featured} index={indexOf(featured)} large />
              <div className="p-6 md:p-10 flex flex-col">
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-gray-500 mb-3">
                  <span className="text-secondary">{featured.context}</span>
                  <span>·</span>
                  <span>{featured.year}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-1">{featured.title}</h3>
                <p className="text-primary/80 mb-5">{featured.subtitle}</p>
                <p className="text-gray-400 leading-relaxed mb-6">{featured.description}</p>
                <div className="flex flex-wrap gap-6 mb-6">
                  {featured.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="text-2xl font-bold text-white">{m.value}</div>
                      <div className="text-[11px] font-mono uppercase tracking-wider text-gray-500">{m.label}</div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-2 mb-8">
                  {featured.tech.map((t) => (
                    <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300">{t}</span>
                  ))}
                </div>
                <div className="mt-auto">
                  <ProjectLinks project={featured} onDetails={() => setSelected(featured)} />
                </div>
              </div>
            </motion.article>
          )}
        </AnimatePresence>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {rest.map((project, i) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                whileHover={{ y: -6 }}
                className="group glass rounded-3xl border border-white/10 hover:border-primary/30 overflow-hidden flex flex-col transition-colors"
              >
                <ProjectVisual project={project} index={indexOf(project)} />
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-gray-500 mb-2">
                    <span className="text-secondary">{project.context}</span>
                    <span>·</span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                  <p className="text-sm text-primary/70 mb-3">{project.subtitle}</p>
                  <p className="text-sm text-gray-400 leading-relaxed mb-5 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {project.tech.slice(0, 5).map((t) => (
                      <span key={t} className="text-[10px] font-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">{t}</span>
                    ))}
                    {project.tech.length > 5 && (
                      <span className="text-[10px] font-mono px-2 py-1 text-gray-500">+{project.tech.length - 5}</span>
                    )}
                  </div>
                  <div className="mt-auto">
                    <ProjectLinks project={project} onDetails={() => setSelected(project)} />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Details modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
            data-lenis-prevent
          >
            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0b0b12] border border-white/10 rounded-3xl shadow-2xl"
            >
              <div className="relative">
                <ProjectVisual project={selected} index={indexOf(selected)} />
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="absolute bottom-3 right-3 p-2 rounded-full bg-midnight/70 border border-white/15 text-white hover:bg-white/20"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="p-6 md:p-8">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-500 mb-2">
                  <span className="text-secondary">{selected.context}</span>
                  <span>·</span>
                  <span>{selected.year}</span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-1">{selected.title}</h3>
                <p className="text-primary/80 mb-5">{selected.subtitle}</p>
                <p className="text-gray-400 leading-relaxed mb-6">{selected.description}</p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                  {selected.metrics.map((m) => (
                    <div key={m.label} className="rounded-2xl bg-white/5 border border-white/10 p-4">
                      <div className="text-xl font-bold text-white">{m.value}</div>
                      <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500">{m.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-gray-400 mb-3">
                  <Layers className="w-4 h-4 text-primary" /> What I did
                </div>
                <ul className="space-y-2 mb-6">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-secondary shrink-0 mt-0.5" /> {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2 mb-8">
                  {selected.tech.map((t) => (
                    <span key={t} className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-gray-300">{t}</span>
                  ))}
                </div>

                <ProjectLinks project={selected} />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
