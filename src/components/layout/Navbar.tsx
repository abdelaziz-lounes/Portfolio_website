"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import clsx from "clsx";

const NAV_ITEMS = [
  "Home", "About", "Experience", "Projects", "Skills",
  "Education", "Certifications", "Contact"
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sections = NAV_ITEMS.map(item => item.toLowerCase()).reverse();
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && window.scrollY >= element.offsetTop - 200) {
          setActiveSection(section.charAt(0).toUpperCase() + section.slice(1));
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({ top: element.offsetTop - 90, behavior: "smooth" });
    }
    if (mobileMenuOpen) setMobileMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.4 }}
        className="fixed top-0 inset-x-0 z-50 flex justify-center px-3 md:px-6 pt-3 md:pt-4 pointer-events-none"
      >
        <div
          className={clsx(
            "pointer-events-auto w-full max-w-6xl flex items-center justify-between gap-4 rounded-full border pl-2 pr-2 py-2 backdrop-blur-xl transition-all duration-300",
            isScrolled
              ? "bg-[#0a0e20]/90 border-primary/25 shadow-[0_10px_40px_rgba(0,0,0,0.65),0_0_0_1px_rgba(87,189,218,0.05)]"
              : "bg-[#0a0e20]/70 border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.45)]"
          )}
        >
          {/* Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, "home")}
            className="flex items-center gap-2.5 shrink-0"
            aria-label="Back to top"
          >
            <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-secondary text-midnight font-mono font-bold text-sm flex items-center justify-center shadow-[0_0_18px_rgba(87,189,218,0.35)]">
              AL
            </span>
            <span className="hidden sm:block text-sm font-semibold tracking-tight text-white">
              Abdelaziz Lounes
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.filter(i => i !== "Home" && i !== "Contact").map((item) => {
              const active = activeSection === item;
              return (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => handleNavClick(e, item.toLowerCase())}
                  className={clsx(
                    "relative flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[13px] font-mono lowercase transition-colors duration-200",
                    active ? "text-primary" : "text-gray-400 hover:text-white hover:bg-white/5"
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="navbar-indicator"
                      className="absolute inset-0 rounded-full bg-primary/10 border border-primary/30 shadow-[0_0_20px_rgba(87,189,218,0.2)]"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                    />
                  )}
                  {active && <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-primary" />}
                  <span className="relative z-10">{item}</span>
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            {/* CTA */}
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "contact")}
              className={clsx(
                "hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] font-semibold transition-all duration-300 border",
                activeSection === "Contact"
                  ? "bg-primary text-midnight border-primary"
                  : "bg-gradient-to-r from-primary to-secondary text-midnight border-transparent hover:brightness-110 shadow-[0_0_20px_rgba(139,124,246,0.35)]"
              )}
            >
              Let&apos;s talk <ArrowUpRight className="w-4 h-4" />
            </a>

            {/* Mobile toggle */}
            <button
              className="lg:hidden w-9 h-9 rounded-full border border-white/15 bg-white/5 text-white flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-midnight/95 backdrop-blur-xl flex flex-col items-center justify-center pt-20"
          >
            {NAV_ITEMS.map((item, i) => (
              <motion.a
                key={item}
                href={`#${item.toLowerCase()}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={(e) => handleNavClick(e, item.toLowerCase())}
                className={clsx(
                  "py-3 text-2xl font-light tracking-wider",
                  activeSection === item ? "text-primary" : "text-gray-400"
                )}
              >
                {item}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
