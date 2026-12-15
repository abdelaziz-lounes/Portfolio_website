"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";
import { Fingerprint, Target, BrainCircuit, Activity, Cpu, Network, Zap, Lightbulb } from "lucide-react";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacityFade = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section ref={containerRef} className="py-20 md:py-32 px-4 md:px-6 w-full min-h-screen relative overflow-hidden bg-midnight">
      
      {/* Immersive Holographic Environment */}
      <motion.div 
        style={{ y: backgroundY, opacity: opacityFade }} 
        className="absolute inset-0 pointer-events-none z-0"
      >
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-primary/10 blur-[150px] rounded-full mix-blend-screen" />
        <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-secondary/10 blur-[120px] rounded-full mix-blend-screen" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHBhdGggZD0iTTAgMGg0MHY0MEgweiIgZmlsbD0ibm9uZSIvPjxwYXRoIGQ9Ik0wIDEwaDQwTTEwIDB2NDAiIHN0cm9rZT0icmdiYSgyNDUsMjMwLDIxMSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIiBmaWxsPSJub25lIi8+PC9zdmc+')] opacity-40" />
      </motion.div>

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="mb-20 md:mb-32 text-center">
          <motion.div
            initial={{ opacity: 0, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <span className="text-secondary font-mono text-sm tracking-widest uppercase mb-6 block flex items-center justify-center gap-2">
              <Fingerprint className="w-4 h-4" /> Digital Identity
            </span>
          
          </motion.div>
        </div>

        {/* HUD Identity Interface (Introduction) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass p-6 md:p-10 lg:p-16 rounded-[3rem] border border-white/10 relative overflow-hidden mb-20 md:mb-32 group"
        >
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-50" />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start relative z-10">
            {/* Identity Column */}
            <div className="flex-1 text-center lg:text-left">
              <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4 inline-block px-3 py-1 bg-primary/10 border border-primary/20 rounded-full">
                About Me
              </div>
              
              <div className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 space-y-5">
                <p>
                  I&apos;m an <span className="text-white">AI & Machine Learning engineer</span> based in Paris, with a Master&apos;s degree in Artificial Intelligence Engineering from Université Paris 8.
                </p>
                <p>
                  At <span className="text-white">Air France</span> (internship, then work-study), I worked in a team of six on the multi-agent orchestration of an internal AI assistant. It answers employee questions from 3 document bases (5,000 documents) and runs on GCP for 500+ users, with 97% precision and cited sources in every answer. I also helped design the RAG pipeline of a platform that detects non-compliance with IATA, EASA and ICAO rules.
                </p>
                <p>
                  My work covers generative AI (agents, RAG, MCP), Machine Learning and Deep Learning, MLOps and data. I&apos;m used to Agile teams and to working closely with business teams.
                </p>
                <p>
                  I speak French, English (C1), Arabic (C1), Kabyle (native), Turkish (B1) and some Italian. Outside work: travel, weight training and design.
                </p>
              </div>
            </div>
            
            {/* HUD Stats/Focus Column */}
            <div className="w-full lg:w-72 glass p-6 rounded-2xl border border-white/5 relative overflow-hidden shrink-0">
              <div className="absolute inset-0 bg-gradient-to-b from-midnight/80 to-transparent pointer-events-none" />
              <Stagger className="relative z-10 space-y-4" stagger={0.07} delay={0.2}>
                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block mb-6">Core Focus</span>
                {[
                  "Multi-Agent Orchestration",
                  "Retrieval-Augmented Gen",
                  "LLM Engineering & MCP",
                  "MLOps & CI/CD",
                  "Machine Learning",
                  "Deep Learning",
                  "Cloud AI (GCP / Vertex AI)",
                  "Data Engineering & ETL"
                ].map((item, i) => (
                  <StaggerItem key={item} className="flex items-center gap-3 text-sm font-mono text-gray-300">
                    <Activity className="w-3 h-3 text-secondary" /> {item}
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </motion.div>

  

        {/* Section 3: Multidimensional Mindset (Strategy & Art) */}
        <div className="mb-20 md:mb-32 relative">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PHJlY3Qgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBmaWxsPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIi8+PHJlY3QgeD0iMjAiIHk9IjIwIiB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-50 z-0 mask-image:radial-gradient(circle,black,transparent)" />
          
          
        </div>

        {/* Bottom Section: Cinematic Quote */}
      

      </div>
    </section>
  );
}
