"use client";

import { motion } from "framer-motion";
import { Trophy, Workflow, BarChart3, Lock, Layers, Wifi, Leaf, Sparkles, BrainCircuit, Database, CheckCircle2, ShieldCheck, Network, Cpu, ExternalLink, Play, Code2, Globe, Link2, Users } from "lucide-react";

const AI_CERTIFICATIONS = [
  {
    title: "DAG Authoring for Apache Airflow 3",
    org: "Astronomer",
    date: "Dec 2025",
    category: "Data Engineering",
    description: "Designing and orchestrating data pipelines as DAGs with Airflow 3.",
    tags: ["Airflow", "Orchestration", "ETL"],
    credentialId: "",
    link: "",
    icon: <Network className="w-6 h-6 text-secondary" />
  },
  {
    title: "Apache Airflow 3 Fundamentals",
    org: "Astronomer",
    date: "Dec 2025",
    category: "Data Engineering",
    description: "Core concepts of Apache Airflow 3: scheduling, tasks, DAGs and workflow monitoring.",
    tags: ["Airflow", "Workflows", "Scheduling"],
    credentialId: "",
    link: "",
    icon: <Workflow className="w-6 h-6 text-primary" />
  },
  {
    title: "Introduction to Model Context Protocol",
    org: "Anthropic",
    date: "Dec 2025",
    category: "GenAI",
    description: "Building MCP servers and clients to connect LLMs to tools and data.",
    tags: ["MCP", "LLMs", "AI Agents"],
    credentialId: "quaszrhghsu8",
    link: "",
    icon: <BrainCircuit className="w-6 h-6 text-primary" />
  },
  {
    title: "AI Fluency for Students",
    org: "Anthropic",
    date: "Dec 2025",
    category: "GenAI",
    description: "Certificate of completion on working with AI effectively, critically and responsibly.",
    tags: ["AI Fluency", "Generative AI", "Responsible AI"],
    credentialId: "wpfg9gkbvxmc",
    link: "",
    icon: <Sparkles className="w-6 h-6 text-secondary" />
  },
  {
    title: "Analyzing and Visualizing Data with Microsoft Power BI",
    org: "Air France",
    date: "Feb 2025",
    category: "Data Analytics",
    description: "Data modeling, analysis and dashboards with Power BI.",
    tags: ["Power BI", "Data Visualization", "Analytics"],
    credentialId: "",
    link: "",
    icon: <BarChart3 className="w-6 h-6 text-primary" />
  },
  {
    title: "Offensive Hacking Unfolded - The Beginner's Edition",
    org: "ComproAvi School",
    date: "Aug 2024",
    category: "Cybersecurity",
    description: "Introduction to offensive security: reconnaissance, vulnerability assessment and ethical hacking tools.",
    tags: ["Vulnerability Assessment", "Kali Linux"],
    credentialId: "",
    link: "",
    icon: <Lock className="w-6 h-6 text-secondary" />
  },
  {
    title: "Databases and SQL for Data Science with Python",
    org: "IBM",
    date: "Aug 2024",
    category: "Databases",
    description: "Querying relational databases with SQL and Python.",
    tags: ["SQL", "Python", "NumPy", "SciPy"],
    credentialId: "V9OL3T6750LF",
    link: "",
    icon: <Database className="w-6 h-6 text-primary" />
  },
  {
    title: "Databases and SQL for Data Science",
    org: "Coursera",
    date: "Aug 2024",
    category: "Databases",
    description: "Relational database fundamentals and SQL for data analysis.",
    tags: ["SQL", "Databases"],
    credentialId: "",
    link: "",
    icon: <Layers className="w-6 h-6 text-secondary" />
  },
  {
    title: "Introduction to IoT",
    org: "Cisco",
    date: "Jul 2024",
    category: "IoT",
    description: "Fundamentals of the Internet of Things: connected devices, networks and data.",
    tags: ["IoT", "Networking"],
    credentialId: "",
    link: "",
    icon: <Wifi className="w-6 h-6 text-primary" />
  },
  {
    title: "Spring Boot",
    org: "Amigoscode",
    date: "Jan 2024",
    category: "Backend",
    description: "Building Java backend applications and REST APIs with Spring Boot.",
    tags: ["Spring Boot", "Java", "REST APIs"],
    credentialId: "",
    link: "",
    icon: <Leaf className="w-6 h-6 text-secondary" />
  },
  {
    title: "Mathematics for Machine Learning and Data Science",
    org: "Coursera",
    date: "",
    category: "Machine Learning",
    description: "Linear algebra, calculus, probability and statistics for ML.",
    tags: ["Linear Algebra", "Calculus", "Statistics"],
    credentialId: "",
    link: "",
    icon: <CheckCircle2 className="w-6 h-6 text-primary" />
  }
];

const HACKATHONS = [
  {
    title: "BridgeFinder — Relate by Neo4j Hackathon",
    result: "Submitted project",
    date: "Dec 2026",
    org: "Neo4j · Team GenIA",
    description:
      "Multi-agent system (planner, researcher, graph analyst, critic, answer) that finds hidden bridges between scientific fields. Real papers from OpenAlex are loaded into a Relate graph, then a Cypher shortestPath query looks for paths with no direct citation. Every bridge is shown with its sources.",
    tags: ["Neo4j", "Cypher", "AI Agents", "OpenAlex", "Knowledge Graph"],
    links: [
      { label: "Demo", href: "https://youtu.be/VspOE-fSA-Q", icon: <Play className="w-3.5 h-3.5" /> },
      { label: "Code", href: "https://github.com/abdelaziz-lounes/AI-Tinkerers-Neo4j_Hackathon", icon: <Code2 className="w-3.5 h-3.5" /> },
      { label: "Devpost", href: "https://devpost.com/software/bridgefinder", icon: <Globe className="w-3.5 h-3.5" /> },
    ],
    icon: <Network className="w-6 h-6 text-primary" />,
  },
  {
    title: "Hackathon Mobilités 2026 — Spécial Dataviz",
    result: "Special Jury Prize",
    date: "Nov 2026",
    org: "Île-de-France Mobilités · Team Les Isochrones",
    description:
      "Interactive visualization of spatial accessibility across Île-de-France, crossing open data on commuting flows, public transit supply and cycling infrastructure.",
    tags: ["Dataviz", "Open Data", "Data Science", "Mobility"],
    links: [
      { label: "Project", href: "https://hackathons-mobilites.github.io/hackaviz_2026/?preview=true&projet=5&vue=dataviz", icon: <Globe className="w-3.5 h-3.5" /> },
      { label: "Post", href: "https://www.linkedin.com/posts/veasna-ra_hackathon-dataviz-datascience-ugcPost-7531893570337681408-l2mL", icon: <Link2 className="w-3.5 h-3.5" /> },
    ],
    icon: <Trophy className="w-6 h-6 text-secondary" />,
  },
  {
    title: "Generative AI Hackathon",
    result: "Finalist",
    date: "Mar 2026",
    org: "Hosted at Cisco · Team 23",
    description:
      "Finalist among 35 teams and about 200 students. Challenge from Mastercard, G2A Consulting and Auvergne-Rhône-Alpes Tourisme: optimizing tourism marketing campaigns with generative AI, from business need to a working technical proposal in a few days.",
    tags: ["Generative AI", "Data", "Marketing", "Teamwork"],
    links: [
      { label: "Post", href: "https://www.linkedin.com/posts/lounes-abdelaziz_hackathon-generativeai-ai-ugcPost-7443610375238955008-nSc4", icon: <Link2 className="w-3.5 h-3.5" /> },
    ],
    icon: <BrainCircuit className="w-6 h-6 text-primary" />,
  },
  {
    title: "Créativ'Week Altern'Up 2026",
    result: "Participant",
    date: "Jun 2026",
    org: "FIPA · SODESI · Air France · Brussels",
    description:
      "A week in Brussels dedicated to entrepreneurship and innovation for work-study students, with talks, coaching, a visit of BeCentral and feedback from a jury.",
    tags: ["Entrepreneurship", "Innovation", "Networking"],
    links: [
      { label: "Post", href: "https://www.linkedin.com/posts/lounes-abdelaziz_alternup-creativweek-bruxelles-ugcPost-7471494054690762752-q3cK", icon: <Link2 className="w-3.5 h-3.5" /> },
    ],
    icon: <Users className="w-6 h-6 text-secondary" />,
  },
];

export default function Certifications() {
  return (
    <section className="py-20 md:py-32 px-4 md:px-6 max-w-7xl mx-auto min-h-screen relative z-10 overflow-hidden">
      
      {/* Background Neural Network Mesh */}
      <div className="absolute inset-0 pointer-events-none z-0 opacity-20">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/20 via-midnight to-midnight" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(87,189,218,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(87,189,218,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="text-center mb-12 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-secondary font-mono text-sm tracking-widest uppercase mb-4 block">
              <ShieldCheck className="inline-block w-4 h-4 mr-2 mb-1" />
              Digital Archive
            </span>
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6 text-white">
              Certifications & <span className="text-gradient">Hackathons</span>
            </h2>
            <p className="text-gray-400 font-light text-lg max-w-3xl mx-auto leading-relaxed">
              Courses and competitions that back my work in generative AI, data engineering and machine learning.
            </p>
          </motion.div>
        </div>

        {/* AI Vault Section */}
        <div className="mb-12 md:mb-24">
          <motion.h3 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-white mb-10 flex items-center gap-3 border-b border-white/10 pb-4 inline-flex pr-12"
          >
            <BrainCircuit className="text-primary w-6 h-6" /> Certifications
          </motion.h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {AI_CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass p-6 md:p-8 rounded-3xl border border-white/10 hover:border-primary/40 transition-all duration-300 group relative overflow-hidden flex flex-col h-full"
              >
                {/* Holographic Glow */}
                <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-white/5 to-transparent rotate-45 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                  {cert.icon}
                </div>

                <div className="mb-6 relative z-10">
                  <div className="text-xs font-mono text-primary mb-3 uppercase tracking-wider">{cert.category}{cert.date && <span className="text-gray-500"> · {cert.date}</span>}</div>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h4 className="text-xl font-bold text-white leading-snug group-hover:text-primary transition-colors">{cert.title}</h4>
                    {cert.link && (
                      <a href={cert.link} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary transition-colors shrink-0 p-1">
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                  <div className="text-sm font-medium text-gray-400">{cert.org}</div>
                  {cert.credentialId && (
                    <div className="text-[11px] font-mono text-gray-600 mt-1">ID: {cert.credentialId}</div>
                  )}
                </div>
                
                <p className="text-gray-500 text-sm leading-relaxed mb-8 flex-1 relative z-10">
                  {cert.description}
                </p>
                
                <div className="flex flex-wrap gap-2 relative z-10">
                  {cert.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>


        {/* Hackathons */}
        <div className="mb-12 md:mb-24">
          <motion.h3
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-2xl font-bold text-white mb-10 flex items-center gap-3 border-b border-white/10 pb-4 inline-flex pr-12"
          >
            <Trophy className="text-secondary w-6 h-6" /> Hackathons & Events
          </motion.h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {HACKATHONS.map((h, idx) => (
              <motion.div
                key={h.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: (idx % 3) * 0.1 }}
                whileHover={{ y: -5 }}
                className="glass p-6 md:p-8 rounded-3xl border border-white/10 hover:border-secondary/40 transition-all duration-300 group relative overflow-hidden flex flex-col h-full"
              >
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">{h.icon}</div>

                <div className="mb-5 relative z-10">
                  <div className="flex items-center gap-3 mb-3 flex-wrap">
                    <span className="text-xs font-mono text-secondary uppercase tracking-wider">{h.date}</span>
                    <span className="text-[10px] font-mono px-2 py-1 rounded-full bg-secondary/15 border border-secondary/40 text-secondary uppercase tracking-wider">
                      {h.result}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-white leading-snug group-hover:text-secondary transition-colors mb-2">{h.title}</h4>
                  <div className="text-sm font-medium text-gray-400">{h.org}</div>
                </div>

                <p className="text-gray-500 text-sm leading-relaxed mb-6 flex-1 relative z-10">{h.description}</p>

                <div className="flex flex-wrap gap-2 mb-5 relative z-10">
                  {h.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-1 rounded bg-white/5 border border-white/10 text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3 relative z-10">
                  {h.links.map(l => (
                    <a
                      key={l.label}
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full border border-white/15 bg-white/5 text-gray-300 hover:text-white hover:border-secondary/50 transition-colors"
                    >
                      {l.icon}
                      {l.label}
                      <ExternalLink className="w-3 h-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
