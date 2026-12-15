"use client";

import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import LoadingScreen from "./LoadingScreen";
import ParticleBackground from "./ParticleBackground";
import ScrollProgress from "@/components/ui/ScrollProgress";

export default function ClientWrapper({ children }: { children: React.ReactNode }) {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <MotionConfig reducedMotion="user">
      {!isLoading && <ScrollProgress />}
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loading" onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>
      
      <ParticleBackground />
      <div className="relative z-10 w-full h-full flex flex-col">
        {children}
      </div>
    </MotionConfig>
  );
}
