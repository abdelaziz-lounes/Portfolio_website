"use client";

import { motion } from "framer-motion";
import { ChevronDown, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { asset } from "@/lib/asset";

export default function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasVideo, setHasVideo] = useState(true);

  useEffect(() => {
    // Fired by the loading screen's "Enter" button: a user gesture, so unmuted playback is allowed
    const handlePlayVideo = () => {
      const v = videoRef.current;
      if (!v) return;
      v.muted = false;
      setIsMuted(false);
      v.currentTime = 0;
      v.play().catch(() => {
        // Autoplay with sound refused: fall back to muted playback
        v.muted = true;
        setIsMuted(true);
        v.play().catch(() => {});
      });
    };
    window.addEventListener("play-hero-video", handlePlayVideo);

    const v = videoRef.current;
    if (v && (v.error || v.networkState === HTMLMediaElement.NETWORK_NO_SOURCE)) {
      setHasVideo(false);
    }

    return () => window.removeEventListener("play-hero-video", handlePlayVideo);
  }, []);

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !isMuted;
    setIsMuted(!isMuted);
    if (isMuted && v.paused) v.play().catch(() => {});
  };

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden pt-28 pb-20 md:pt-32">
      {/* Ambient backdrop: blurred still of the video + soft glows */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("/video-poster.jpg")}
          alt=""
          aria-hidden
          className="absolute inset-0 w-full h-full object-cover opacity-20 blur-3xl scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/70 via-midnight/80 to-midnight" />
        <div className="absolute -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-secondary/25 blur-[140px]" />
        <div className="absolute -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-primary/10 blur-[140px]" />
        <div className="absolute inset-0 hero-grid opacity-[0.35]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 md:px-8 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-14 items-center">
        {/* Text column */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-primary/20 bg-primary/5 text-[11px] font-mono uppercase tracking-[0.2em] text-primary/90 mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            Open to opportunities
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 1.1, delay: 0.8, ease: "easeOut" }}
            className="text-5xl sm:text-6xl xl:text-7xl font-extrabold tracking-tighter leading-[0.95] mb-5 text-white"
          >
            ABDELAZIZ <br className="hidden lg:block" />
            <span className="text-gradient">LOUNES</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.1 }}
            className="text-lg md:text-xl font-light text-gray-300 mb-4 tracking-wide"
          >
            AI & Data Engineer <span className="text-primary px-2">|</span> GenAI · RAG · Multi-Agent Systems
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.3 }}
            className="text-sm md:text-base text-gray-400 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed"
          >
            Master&apos;s in AI · Multi-agent assistant deployed on GCP for 500+ Air France employees · Paris, open to relocation across France
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3"
          >
            <a href="#projects" className="px-6 py-3 rounded-full bg-primary text-midnight hover:bg-white transition-all duration-300 shadow-[0_0_30px_rgba(245,230,211,0.25)] font-semibold tracking-wide text-sm text-center">
              View Projects
            </a>
            <a href="#contact" className="px-6 py-3 rounded-full glass border border-white/15 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 text-white font-medium tracking-wide text-sm text-center">
              Contact Me
            </a>
            <a href={asset("/resume.pdf")} target="_blank" rel="noopener noreferrer" className="px-6 py-3 rounded-full glass border border-white/15 hover:border-white/50 hover:bg-white/10 transition-all duration-300 text-white font-medium tracking-wide text-sm text-center">
              Download CV
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.8 }}
            className="flex items-center justify-center lg:justify-start gap-3 mt-7"
          >
            <a
              href="https://www.linkedin.com/in/lounes-abdelaziz"
              target="_blank" rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-11 h-11 rounded-full glass border border-white/10 flex items-center justify-center hover:border-[#0A66C2] hover:bg-[#0A66C2]/15 transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-[#0A66C2]">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
            <a
              href="https://github.com/abdelaziz-lounes"
              target="_blank" rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-11 h-11 rounded-full glass border border-white/10 flex items-center justify-center hover:border-white/50 hover:bg-white/10 transition-all"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-white">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
              </svg>
            </a>
          </motion.div>
        </div>

        {/* Video column: whole frame visible, no cropping */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.5, ease: "easeOut" }}
          className="order-1 lg:order-2 relative"
        >
          <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-primary/25 via-secondary/20 to-transparent blur-2xl opacity-70" />
          <div className="relative rounded-3xl p-[1px] bg-gradient-to-br from-primary/50 via-white/10 to-secondary/50 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <div className="relative rounded-[calc(1.5rem-1px)] overflow-hidden bg-black aspect-video">
              {hasVideo ? (
                <video
                  ref={videoRef}
                  className="absolute inset-0 w-full h-full object-contain"
                  src={asset("/video.mp4")}
                  poster={asset("/video-poster.jpg")}
                  muted={isMuted}
                  playsInline
                  preload="auto"
                  disablePictureInPicture
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={() => setIsPlaying(false)}
                  onClick={togglePlay}
                  onError={() => setHasVideo(false)}
                />
              ) : (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img src={asset("/profile.jpg")} alt="Abdelaziz Lounes" className="absolute inset-0 w-full h-full object-cover object-top" />
              )}

              {/* Window chrome */}
              <div className="absolute top-0 inset-x-0 flex items-center gap-1.5 px-4 py-3 bg-gradient-to-b from-black/60 to-transparent pointer-events-none">
                <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/90" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/90" />
                <span className="ml-3 text-[10px] font-mono uppercase tracking-[0.2em] text-white/70">intro.mp4</span>
              </div>

              {hasVideo && (
                <div className="absolute bottom-3 right-3 flex gap-2">
                  <button
                    onClick={togglePlay}
                    className="p-2.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white hover:border-primary/60 hover:text-primary transition-colors"
                    aria-label={isPlaying ? "Pause video" : "Play video"}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={toggleMute}
                    className="p-2.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-white hover:border-primary/60 hover:text-primary transition-colors"
                    aria-label="Toggle sound"
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-primary" />}
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.2 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-gray-500 mb-2 font-mono">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}>
          <ChevronDown className="text-primary opacity-70 w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
