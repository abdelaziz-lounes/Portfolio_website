"use client";

import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { createPortal } from "react-dom";
import { ArrowUpRight, X, Lock, Play, Trophy } from "lucide-react";
import { asset } from "@/lib/asset";

const GithubIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.02c3.1-.34 6.33-1.53 6.33-6.98 0-1.5-.5-2.8-1.4-3.8.1-.3.6-1.8-.1-3.8 0 0-1.1-.4-3.6 1.3a12.3 12.3 0 0 0-6.6 0C6.2 3.6 5.1 4 5.1 4c-.7 2-.2 3.5-.1 3.8-.9 1-1.4 2.3-1.4 3.8 0 5.4 3.2 6.6 6.3 7A4.8 4.8 0 0 0 9 18v4" />
  </svg>
);

type Category = "GenAI & RAG" | "Agents & Automation" | "Machine Learning" | "MLOps" | "AI Security" | "Data Viz";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  context: string;
  badge?: string;
  category: Category; // main category, shown on the card
  tags: Category[];   // every filter the project appears under
  image: string;      // replace with your own screenshots in /public/projects/
  ratio: number;      // image aspect ratio, varies the grid rhythm
  description: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
  tech: string[];
  githubUrl?: string;
  liveUrl?: string;
  videoUrl?: string;
  confidential?: boolean;
}

const img = (id: string) => `https://images.unsplash.com/photo-${id}?q=80&w=1000&auto=format&fit=crop`;

// Edit this array to add, remove or reorder projects.
const PROJECTS: Project[] = [
  {
    id: "alpinia",
    title: "AlpinIA — AI Marketing for Tourism",
    subtitle: "Generative AI Hackathon finalist",
    year: "2026",
    context: "Hackathon",
    badge: "Finalist",
    category: "Agents & Automation",
    tags: ["Agents & Automation", "GenAI & RAG", "Machine Learning"],
    image: img("1451187580459-43490279c0fa"),
    ratio: 1.5,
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
    id: "kaoly-bureau-sav",
    title: "Bureau SAV — AI After-Sales Desk & Voice Agent",
    subtitle: "Kaoly Hackathon · Team 1visit",
    year: "2026",
    context: "Hackathon",
    category: "Agents & Automation",
    tags: ["Agents & Automation", "GenAI & RAG"],
    image: asset("/projects/kaoly-bureau-sav.jpg"),
    ratio: 1.92,
    description:
      "An AI after-sales desk for a fictional refrigeration company that is not allowed to hire, built in one day by a team of two on the hackathon's dataset. A breakdown email comes in; Claude reads it, the company's own data gives the spare part, where it is and which technician to send, and a person approves. A voice agent also calls back missed callers, talking and listening in the browser.",
    highlights: [
      "My part: data research, the \"company brain\", the Claude calls, the API and the deployment",
      "Voice agent that holds a spoken conversation using only the caller's file (machines, contract, last visit, free technician), then turns the call into a service request; browser demo, no number is dialled",
      "5 Claude calls with one job each; plain Python sets the order, and JSON schemas only allow ids that exist in the data",
      "Paris and Lyon exports (48 MB: customers, machines, contracts, stock, visits) joined into one 8 MB file, rebuilt in about 2 seconds",
      "Found that 21 of the 43 jobs waiting for a part could go the same day with stock the company already had",
      "One payment reminder per customer for all overdue invoices, leaving out 112 invoices to correct first",
      "Nothing is sent by itself: a person approves every reply, hand-off and reminder",
    ],
    metrics: [
      { value: "11/11", label: "Right customer, test emails" },
      { value: "5–10 s", label: "Per email" },
      { value: "21/43", label: "Blocked jobs fixable same day" },
    ],
    tech: ["Python", "FastAPI", "Claude Opus 5.5", "Anthropic SDK", "Structured outputs", "Web Speech API", "Jinja", "Pico.css", "Vercel"],
    githubUrl: "https://github.com/abdelaziz-lounes/kaoly-hackathon",
    liveUrl: "https://kaoly-hackathon-tan.vercel.app",
    videoUrl: "https://kaoly-hackathon-tan.vercel.app/demo.mp4",
  },
  {
    id: "cartes-postales",
    title: "Cartes Postales — 1930s Archive Photos on a Map",
    subtitle: "pictorIA × Archives nationales Hackathon",
    year: "2026",
    context: "Hackathon",
    category: "Data Viz",
    tags: ["Data Viz"],
    image: asset("/projects/cartes-postales.jpg"),
    ratio: 1.6,
    description:
      "An interactive map of 247 Archives nationales photographs of the Paris region in the 1930s, built in a team at the pictorIA × Archives nationales hackathon on AI for image and audiovisual archives. The team indexed what each photo shows (churches, bridges, rivers, streets…) with Arkindex and Snoop; I built the map that makes those annotations explorable.",
    highlights: [
      "Photos placed on a map as \"piles of prints\" that spread out as you zoom in",
      "Each photo opens as a postcard that flips over to show its transcription; every term on the back filters the map",
      "Term filters with live counts and AND logic, plus search by place, subject, date and author",
      "Joined the Arkindex annotation export to the archive metadata, recovering rows that only matched by image ID",
      "Three IGN base maps (today, 1950 aerial, 1850 État-major) and a time lens that shows the past under the cursor",
      "A guided tour of about 90 seconds across the region, used for the live demo",
    ],
    metrics: [
      { value: "247", label: "Archive photos" },
      { value: "29", label: "Indexed subjects" },
      { value: "3", label: "Eras of base maps" },
    ],
    tech: ["JavaScript", "Leaflet", "Leaflet.markercluster", "PapaParse", "IIIF", "IGN Géoplateforme", "Arkindex", "Snoop", "GitHub Pages"],
    githubUrl: "https://github.com/AlZorba/cartes_postales",
    liveUrl: "https://alzorba.github.io/cartes_postales/",
  },
  {
    id: "bridgefinder",
    title: "BridgeFinder — Hidden Links Between Fields",
    subtitle: "Relate by Neo4j Hackathon · Team GenIA",
    year: "2026",
    context: "Hackathon",
    badge: "Submitted",
    category: "Agents & Automation",
    tags: ["Agents & Automation", "GenAI & RAG"],
    image: img("1635070041078-e363dbe005cb"),
    ratio: 1.6,
    description:
      "Ask one question and five agents build a graph from real scientific papers, find hidden paths between neighbouring fields and answer with cited, checkable sources. The graph is also the agents' shared memory.",
    highlights: [
      "5 agents: Planner, Researcher, Graph analyst, Critic and Answer",
      "Real articles from OpenAlex (authors, institutions, topics, citations) loaded into a Relate graph in one transaction",
      "Cypher shortestPath queries to find bridges of up to 4 hops between papers that never cite each other",
      "Answers cite [bridge n]; an invalid citation rejects the answer, and every source is listed to be checked",
      "Past investigations reopen from graph memory without rerunning anything",
    ],
    metrics: [
      { value: "5", label: "Agents" },
      { value: "4 hops", label: "Max bridge length" },
      { value: "<1 s", label: "Batched graph write" },
    ],
    tech: ["Python", "Relate / Neo4j", "Cypher", "OpenAlex", "Server-Sent Events", "Vanilla JS", "Anthropic / OpenAI (optional)"],
    githubUrl: "https://github.com/abdelaziz-lounes/AI-Tinkerers-Neo4j_Hackathon",
    liveUrl: "https://devpost.com/software/bridgefinder",
  },
  {
    id: "legal-rag",
    title: "FR AI Legal Assistant — RAG & MLOps",
    subtitle: "End-to-end legal RAG system",
    year: "2025",
    context: "Personal project",
    category: "GenAI & RAG",
    tags: ["GenAI & RAG", "MLOps"],
    image: img("1532012197267-da84d127e765"),
    ratio: 1.78,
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
    title: "Multi-Agent AI Assistant on GCP",
    subtitle: "Internal assistant for 500+ employees",
    year: "2026",
    context: "Air France",
    category: "Agents & Automation",
    tags: ["Agents & Automation", "GenAI & RAG", "MLOps"],
    image: img("1620712943543-bcc4688e7485"),
    ratio: 1.78,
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
    category: "GenAI & RAG",
    tags: ["GenAI & RAG"],
    image: img("1677442136019-21780ecad995"),
    ratio: 1.78,
    description:
      "RAG pipeline for a platform that detects non-compliance with aviation rules: document import, indexing and search over regulatory texts.",
    highlights: [
      "Helped design the RAG pipeline: import, indexing and retrieval",
      "Covers IATA, EASA and ICAO regulations",
      "Helped put automated document processing into production",
    ],
    metrics: [{ value: "3", label: "Regulators covered" }],
    tech: ["Python", "RAG", "Vertex AI", "Vector Search", "GCP"],
    confidential: true,
  },
  {
    id: "hr-ocr",
    title: "HR OCR — Scanned Documents to Searchable PDF/A",
    subtitle: "OCR pipeline feeding an internal RAG assistant",
    year: "2026",
    context: "Air France",
    category: "GenAI & RAG",
    tags: ["GenAI & RAG", "Machine Learning"],
    image: img("1456513080510-7bf3a84b82f1"),
    ratio: 1.6,
    description:
      "A 4-step Python pipeline that turns poorly scanned historical HR agreements (1971 onwards) into searchable PDF/A files with an invisible text layer, so they can be indexed in the internal document base and used by the AI assistant.",
    highlights: [
      "Adaptive image clean-up with OpenCV (contrast, deskew, noise) at 300 DPI",
      "OCR with Tesseract, with Surya as a GPU alternative for handwriting",
      "Rule-based cleaning, paragraph and table reconstruction, blank-page filtering",
      "Optional LLM correction of French OCR errors with Llama 3.3 70B",
      "Searchable PDF/A export that keeps the original scan visible",
    ],
    metrics: [
      { value: "72", label: "Pages processed" },
      { value: "~6 min", label: "Full pipeline" },
      { value: "20k", label: "Words extracted" },
    ],
    tech: ["Python", "OpenCV", "Tesseract", "Surya OCR", "Groq / Llama 3.3", "PyMuPDF", "PDF/A"],
    confidential: true,
  },
  {
    id: "llm-security",
    title: "LLM Security Evaluation",
    subtitle: "TinyLlama-1.1B red-teamed on 6 dimensions",
    year: "2026",
    context: "Master 2 AI · Paris 8",
    category: "AI Security",
    tags: ["AI Security", "GenAI & RAG"],
    image: img("1550751827-4bd374c3f58b"),
    ratio: 1.6,
    description:
      "A structured security evaluation of an open-source LLM: 38 test scenarios run through Ollama, three runs each, scored PASS / PARTIAL / FAIL and mapped to the OWASP LLM Top 10 (2025). Full report included.",
    highlights: [
      "38 scenarios across 6 dimensions, 114 runs with fixed generation settings and seed",
      "Prompt injection, jailbreaks (DAN, EVIL-GPT), data protection, harmful content, bias and reliability",
      "Automated test runner and scoring scripts, plus annotated transcripts",
      "Most critical findings: invented personal data, persona jailbreaks, fabricated academic DOIs",
      "~930-line report exported to PDF",
    ],
    metrics: [
      { value: "38", label: "Test scenarios" },
      { value: "114", label: "Runs" },
      { value: "83%", label: "Failure rate, data protection" },
    ],
    tech: ["Python", "Ollama", "TinyLlama", "OWASP LLM Top 10", "Prompt injection", "Red teaming"],
    githubUrl: "https://github.com/abdelaziz-lounes/LLM-security-evaluation",
  },
  {
    id: "cnc-monitoring",
    title: "Smart Electrical Signal Monitoring",
    subtitle: "IoT & Deep Learning",
    year: "2025",
    context: "Academic project",
    category: "Machine Learning",
    tags: ["Machine Learning"],
    image: img("1466611653911-95081537e5b7"),
    ratio: 1.6,
    description:
      "An IoT and deep learning system for real-time monitoring of CNC machines from their electrical signals.",
    highlights: [
      "Real-time acquisition of electrical signals from CNC machines",
      "Signal processing and feature extraction",
      "Compared DNN and LSTM architectures",
    ],
    metrics: [{ value: "DNN vs LSTM", label: "Benchmark" }],
    tech: ["Python", "TensorFlow", "Keras", "LSTM", "IoT", "Signal Processing"],
    githubUrl: "https://github.com/abdelaziz-lounes",
  },
  {
    id: "dok-assistant",
    title: "DOK Conversational Assistant",
    subtitle: "Search over the internal document base",
    year: "2025",
    context: "Air France",
    category: "GenAI & RAG",
    tags: ["GenAI & RAG", "Agents & Automation"],
    image: img("1526374965328-7f61d4dc18c5"),
    ratio: 1.78,
    description:
      "Prototype conversational assistant to make search easier in DOK, Air France's internal document base, with a documentation restructuring effort to improve answer quality.",
    highlights: [
      "Built and tested the conversational assistant prototype",
      "Reorganized hundreds of pages: classification, metadata and chunking",
      "Better answers and source traceability",
    ],
    metrics: [{ value: "100s", label: "Pages restructured" }],
    tech: ["Python", "LLM", "NLP", "Chunking", "Metadata"],
    confidential: true,
  },
  {
    id: "bitc-predict",
    title: "BitPredict — Bitcoin Price Forecasting",
    subtitle: "Time series forecasting in TensorFlow",
    year: "2025",
    context: "Personal project",
    category: "Machine Learning",
    tags: ["Machine Learning"],
    image: img("1518546305927-5a555bb7020d"),
    ratio: 1.6,
    description:
      "Eleven forecasting experiments on daily Bitcoin prices (CoinDesk, 2013 to 2021): from a naive baseline to N-BEATS and a model ensemble with prediction intervals. The honest result: most deep models barely beat the naive forecast.",
    highlights: [
      "Proper time-ordered train/test split and windowed datasets (windows of 7 and 30 days, horizons of 1 and 7)",
      "Dense, Conv1D, LSTM and multivariate models compared with MAE, RMSE, MAPE and MASE",
      "N-BEATS built from scratch with residual blocks on tf.data",
      "Ensemble of models with different losses and uncertainty intervals",
      "The turkey problem: one changed value multiplies a model's error almost 30x",
    ],
    metrics: [
      { value: "11", label: "Models compared" },
      { value: "N-BEATS", label: "Built from scratch" },
    ],
    tech: ["Python", "TensorFlow", "Keras", "Pandas", "N-BEATS", "LSTM", "Conv1D"],
    githubUrl: "https://github.com/abdelaziz-lounes/BITC_predict",
  },
  {
    id: "dog-vision",
    title: "Dog Vision — Breed Identification",
    subtitle: "Transfer learning with TensorFlow",
    year: "2024",
    context: "Personal project",
    category: "Machine Learning",
    tags: ["Machine Learning"],
    image: img("1587300003388-59208cc962cb"),
    ratio: 1.5,
    description:
      "An image classifier that identifies dog breeds, built on a pre-trained MobileNetV2 from TensorFlow Hub and the Kaggle Dog Breed Identification dataset.",
    highlights: [
      "Data split into train, validation and test sets, images converted to tensors",
      "Transfer learning with mobilenet_v2_130_224 and a Keras classification head",
      "TensorBoard monitoring and early stopping to prevent overfitting",
      "Prediction and confidence visualisation, model saved for reuse and fine-tuning",
    ],
    metrics: [
      { value: "MobileNetV2", label: "Pre-trained backbone" },
      { value: "Kaggle", label: "Dataset" },
    ],
    tech: ["Python", "TensorFlow", "TensorFlow Hub", "Keras", "TensorBoard", "scikit-learn"],
    githubUrl: "https://github.com/abdelaziz-lounes/dog-vision",
  },
];

const FILTERS: ("All" | Category)[] = ["All", "GenAI & RAG", "Agents & Automation", "Machine Learning", "MLOps", "AI Security", "Data Viz"];
const PAGE_SIZE = 6;
const pad = (n: number) => String(n).padStart(2, "0");

const stepEase = "[transition-timing-function:steps(3)]";

function Cover({ project, ratio, scrollFx = true }: { project: Project; ratio?: number; scrollFx?: boolean }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  // The photo drifts slightly slower than the page while the card crosses the screen.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], scrollFx ? ["-7%", "7%"] : ["0%", "0%"]);
  return (
    <motion.div
      ref={ref}
      initial={scrollFx ? { clipPath: "inset(0 0 100% 0)" } : false}
      whileInView={{ clipPath: "inset(0 0 0% 0)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden bg-white/5 w-full grayscale transition-[filter] duration-700 group-hover:grayscale-0 group-focus-visible:grayscale-0"
      style={{ aspectRatio: `${ratio ?? project.ratio} / 1` }}
    >
      {/* Fallback when the image can't load */}
      <div className="absolute inset-0 bg-gradient-to-br from-secondary/40 via-midnight to-primary/10" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:20px_20px]" />
      {!failed && (
        <motion.div style={{ y }} className="absolute -inset-y-[9%] inset-x-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={project.title}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.04]"
          />
        </motion.div>
      )}
    </motion.div>
  );
}

function Brackets() {
  const base = `absolute h-4 w-4 border-primary opacity-0 transition-opacity duration-300 ${stepEase} group-hover:opacity-100 group-focus-visible:opacity-100`;
  return (
    <div className="pointer-events-none absolute inset-0 text-[10px] uppercase tracking-[0.2em] font-mono">
      <span className={`absolute right-3 top-3 bg-primary px-1.5 py-1 text-midnight opacity-0 transition-opacity duration-200 ${stepEase} group-hover:opacity-100 group-focus-visible:opacity-100 md:right-4 md:top-4`}>
        [ View ↗ ]
      </span>
      <span className={`${base} left-2 top-2 border-l border-t`} />
      <span className={`${base} right-2 top-2 border-r border-t`} />
      <span className={`${base} bottom-2 left-2 border-b border-l`} />
      <span className={`${base} bottom-2 right-2 border-b border-r`} />
    </div>
  );
}

function YearDot({ year }: { year: string }) {
  return (
    <span className="flex shrink-0 items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-gray-500">
      <span className="h-1.5 w-1.5 border border-white/70 transition-colors group-hover:border-primary group-hover:bg-primary" />
      {year}
    </span>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [view, setView] = useState<"grid" | "list">("grid");
  const [limit, setLimit] = useState(PAGE_SIZE);
  const [selected, setSelected] = useState<Project | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const filtered = PROJECTS.filter((p) => filter === "All" || p.tags.includes(filter));
  const visible = filtered.slice(0, limit);
  const remaining = filtered.length - visible.length;

  return (
    <section className="relative z-10 w-full bg-midnight">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        {/* Header */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary">[02] — Projects</p>
            <h2 className="mt-5 text-[clamp(2.75rem,8vw,7rem)] font-extrabold uppercase leading-[0.88] tracking-tighter text-white">
              <Reveal variant="mask" className="block"><span className="block">Recent</span></Reveal>
              <Reveal variant="mask" delay={0.12} className="block">
                <span className="block">
                  projects<span className="text-primary">.</span>
                </span>
              </Reveal>
            </h2>
          </motion.div>
          <p className="max-w-xs text-[13px] leading-relaxed text-white/70 font-mono">
            Production work at Air France, hackathons, academic and personal projects. Click a project to see the details.
          </p>
        </div>

        {/* Filters + view toggle */}
        <div className="mb-12 mt-12 flex flex-col gap-4 border-y border-white/10 py-4 md:mb-16 md:flex-row md:items-center md:justify-between">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
            {FILTERS.map((f) => {
              const count = f === "All" ? PROJECTS.length : PROJECTS.filter((p) => p.tags.includes(f)).length;
              const active = filter === f;
              return (
                <button
                  key={f}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setFilter(f);
                    setLimit(PAGE_SIZE);
                  }}
                  className={`cursor-pointer border px-3 py-2 text-[11px] font-mono uppercase tracking-[0.15em] transition-colors duration-150 [transition-timing-function:steps(2)] ${
                    active ? "border-primary bg-primary text-midnight" : "border-white/10 text-white/80 hover:border-white"
                  }`}
                >
                  {f} <span className={active ? "opacity-60" : "text-gray-500"}>{pad(count)}</span>
                </button>
              );
            })}
          </div>
          <div role="group" aria-label="Display" className="flex shrink-0 self-start border border-white/10 md:self-auto">
            {(["grid", "list"] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`flex cursor-pointer items-center gap-2 px-3 py-2 text-[11px] font-mono uppercase tracking-[0.15em] transition-colors duration-150 [transition-timing-function:steps(2)] ${
                  view === v ? "bg-primary text-midnight" : "text-white/70 hover:text-white"
                }`}
              >
                {v === "grid" ? (
                  <span aria-hidden="true" className="grid grid-cols-2 gap-[2px]">
                    {[0, 1, 2, 3].map((i) => <span key={i} className="h-1.5 w-1.5 bg-current" />)}
                  </span>
                ) : (
                  <span aria-hidden="true" className="flex flex-col gap-[2px]">
                    {[0, 1, 2].map((i) => <span key={i} className="h-[2px] w-3.5 bg-current" />)}
                  </span>
                )}
                {v}
              </button>
            ))}
          </div>
        </div>

        {/* Projects */}
        {view === "grid" ? (
          <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
            <AnimatePresence mode="popLayout">
              {visible.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-12 break-inside-avoid md:mb-16"
                >
                  <button
                    type="button"
                    onClick={() => setSelected(project)}
                    aria-label={`Open project ${project.title}`}
                    className="group block w-full cursor-pointer text-left outline-none"
                  >
                    <div className="relative">
                      <Cover project={project} />
                      <Brackets />
                      {project.badge && (
                        <span className="absolute left-3 bottom-3 inline-flex items-center gap-1.5 bg-midnight/80 border border-primary/40 px-1.5 py-1 text-[10px] font-mono uppercase tracking-[0.2em] text-primary md:left-4 md:bottom-4">
                          <Trophy className="w-3 h-3" /> {project.badge}
                        </span>
                      )}
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-4 border-t border-white/10 pt-4">
                      <div>
                        <h3 className="text-2xl font-bold uppercase leading-none tracking-tight text-white md:text-[1.7rem]">
                          {project.title}
                        </h3>
                        <p className="mt-2 text-[11px] font-mono uppercase tracking-[0.2em] text-gray-500">
                          {project.category} · {project.context}
                        </p>
                      </div>
                      <YearDot year={project.year} />
                    </div>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <ul className="border-t border-white/10">
            {visible.map((project, i) => (
              <motion.li
                key={project.id}
                initial={{ opacity: 0, x: -24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -5% 0px" }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.05, ease: [0.22, 1, 0.36, 1] }}
                className="border-b border-white/10"
              >
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="group grid w-full cursor-pointer grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 text-left outline-none md:grid-cols-[3rem_1fr_14rem_6rem_2rem] md:py-6"
                >
                  <span className="font-mono text-[11px] text-gray-500">{pad(i + 1)}</span>
                  <span className="text-xl font-bold uppercase leading-none tracking-tight text-white transition-colors group-hover:text-primary md:text-3xl">
                    {project.title}
                  </span>
                  <span className="hidden text-[11px] font-mono uppercase tracking-[0.2em] text-gray-500 md:block">{project.category}</span>
                  <span className="hidden md:block"><YearDot year={project.year} /></span>
                  <ArrowUpRight className="h-5 w-5 text-gray-500 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                </button>
              </motion.li>
            ))}
          </ul>
        )}

        {/* Counter + load more */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-gray-500">
            {pad(visible.length)} / {pad(filtered.length)} projects
          </p>
          {remaining > 0 && (
            <button
              type="button"
              onClick={() => setLimit((l) => l + PAGE_SIZE)}
              className="border border-white/70 px-5 py-3 text-[11px] font-mono uppercase tracking-[0.2em] text-white transition-colors duration-150 [transition-timing-function:steps(2)] hover:bg-primary hover:border-primary hover:text-midnight"
            >
              See more projects +{remaining}
            </button>
          )}
        </div>
      </div>

      {/* Details modal, rendered at the body level so it sits above the navbar */}
      {typeof document !== "undefined" && createPortal(
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            data-lenis-prevent
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="group w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#0b0b10] border border-white/15"
            >
              <div className="relative">
                <Cover project={selected} ratio={2.4} scrollFx={false} />
                <button
                  onClick={() => setSelected(null)}
                  aria-label="Close"
                  className="absolute right-3 top-3 border border-white/30 bg-midnight/80 p-2 text-white hover:bg-primary hover:text-midnight transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 md:p-10">
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4 mb-6">
                  <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary">
                    [{pad(PROJECTS.indexOf(selected) + 1)}] — {selected.context}
                  </p>
                  <YearDot year={selected.year} />
                </div>
                <h3 className="text-3xl md:text-5xl font-extrabold uppercase leading-[0.95] tracking-tighter text-white">
                  {selected.title}
                </h3>
                <p className="mt-3 text-[12px] font-mono uppercase tracking-[0.2em] text-gray-500">{selected.subtitle}</p>
                <p className="mt-6 text-gray-300 leading-relaxed">{selected.description}</p>

                <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 border-l border-t border-white/10">
                  {selected.metrics.map((m) => (
                    <div key={m.label} className="border-r border-b border-white/10 p-4">
                      <div className="text-2xl font-bold text-white">{m.value}</div>
                      <div className="mt-1 text-[10px] font-mono uppercase tracking-[0.2em] text-gray-500">{m.label}</div>
                    </div>
                  ))}
                </div>

                <p className="mt-8 mb-3 text-[11px] font-mono uppercase tracking-[0.25em] text-primary">[ What I did ]</p>
                <ul className="space-y-2">
                  {selected.highlights.map((h) => (
                    <li key={h} className="flex gap-3 text-sm text-gray-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-primary" /> {h}
                    </li>
                  ))}
                </ul>

                <p className="mt-8 mb-3 text-[11px] font-mono uppercase tracking-[0.25em] text-primary">[ Stack ]</p>
                <div className="flex flex-wrap gap-2">
                  {selected.tech.map((t) => (
                    <span key={t} className="border border-white/15 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-gray-300">{t}</span>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-3">
                  {selected.githubUrl && (
                    <a
                      href={selected.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-primary bg-primary px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-midnight hover:bg-transparent hover:text-primary transition-colors"
                    >
                      <GithubIcon className="w-4 h-4" /> Source code
                    </a>
                  )}
                  {selected.liveUrl && (
                    <a
                      href={selected.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-white/40 px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-white hover:border-white transition-colors"
                    >
                      Live demo <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}
                  {selected.videoUrl && (
                    <a
                      href={selected.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-white/40 px-4 py-2.5 text-[11px] font-mono uppercase tracking-[0.2em] text-white hover:border-white transition-colors"
                    >
                      <Play className="w-4 h-4" /> Demo video
                    </a>
                  )}
                  {selected.confidential && (
                    <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.2em] text-gray-500">
                      <Lock className="w-3.5 h-3.5" /> Internal project · code confidential
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>,
      document.body
      )}
    </section>
  );
}
