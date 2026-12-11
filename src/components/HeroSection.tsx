import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Download, Moon, Sun } from "lucide-react";
import { VERIFIED_PROFILE, PROJECTS } from "../data/portfolioData";

interface HeroSectionProps {
  theme: "light" | "dark";
  onToggleTheme: () => void;
  onOpenCaseStudy: (projectId: string) => void;
}

export default function HeroSection({ theme, onToggleTheme, onOpenCaseStudy }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgError, setImgError] = useState(false);

  const featuredProject = PROJECTS[0];

  return (
    <section id="top" className="border-b border-[#E5E5E5] dark:border-[#2A2A2A]">
      {/* Restrained editorial utility sub-bar */}
      <div className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C]">
        <div className="max-w-[1200px] mx-auto px-6 py-2.5 flex flex-wrap items-center justify-between gap-4 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
          <div className="flex flex-wrap items-center gap-2">
            <span>{VERIFIED_PROFILE.headline}</span>
            <span aria-hidden="true">·</span>
            <span>{VERIFIED_PROFILE.location}</span>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            className="inline-flex items-center gap-2 px-2.5 py-1 border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2] rounded-sm hover:border-[#3157D5] dark:hover:border-[#5C7EF2] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3157D5]"
          >
            {theme === "light" ? (
              <>
                <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Dark Theme</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Light Theme</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Split-Screen Editorial Hero */}
      <div className="max-w-[1200px] mx-auto px-6 py-14 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Typographic Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                {VERIFIED_PROFILE.education} · CGPA {VERIFIED_PROFILE.cgpa}
              </p>

              <motion.h1
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.025em] text-[#111111] dark:text-[#F4F4F2] text-balance"
              >
                Curiosity to Code. Ideas to Intelligent Solutions.
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="text-base sm:text-lg leading-relaxed text-[#666666] dark:text-[#A1A19E] max-w-[58ch]"
              >
                I&apos;m Mayuri Mundkar, a Computer Engineering student building my foundation in programming, AI and software development.
              </motion.p>
            </div>

            {/* Primary CTA & Verified Secondary Actions */}
            <div className="space-y-8 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] hover:bg-[#3157D5] dark:hover:bg-[#5C7EF2] dark:hover:text-white transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3157D5]"
                >
                  <span>View Projects</span>
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <a
                  href="/api/resume/pdf"
                  download="Mayuri_Mundkar_Resume.pdf"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F4F4F2] hover:border-[#111111] dark:hover:border-[#F4F4F2] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3157D5]"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download Resume</span>
                </a>
              </div>

              {/* Verified External Links & Featured Project Reference */}
              <div className="pt-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] flex flex-wrap items-center justify-between gap-4 text-sm">
                <div className="flex items-center gap-6">
                  <a
                    href={VERIFIED_PROFILE.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-[#111111] dark:text-[#F4F4F2] hover:text-[#3157D5] dark:hover:text-[#5C7EF2] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={VERIFIED_PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 text-[#111111] dark:text-[#F4F4F2] hover:text-[#3157D5] dark:hover:text-[#5C7EF2] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(featuredProject.id)}
                  className="text-left text-xs font-mono-label text-[#666666] dark:text-[#A1A19E] hover:text-[#3157D5] dark:hover:text-[#5C7EF2] transition-colors cursor-pointer"
                >
                  Featured Project: {featuredProject.title} →
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col">
            <figure className="h-full flex flex-col border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C]">
              <div className="relative flex-1 min-h-[340px] lg:min-h-[440px] overflow-hidden bg-[#EAEAE6] dark:bg-[#161616]">
                {!imgError ? (
                  <img
                    src={VERIFIED_PROFILE.portraitImage}
                    alt="Editorial studio portrait of Mayuri Mundkar, Computer Engineering student"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover object-top lg:absolute lg:inset-0"
                  />
                ) : (
                  <div className="w-full h-full min-h-[340px] flex flex-col items-center justify-center p-8 text-center">
                    <span className="font-display text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
                      MM
                    </span>
                    <span className="mt-2 font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                      Mayuri Mundkar · Editorial Portrait
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="px-4 py-3 border-t border-[#E5E5E5] dark:border-[#2A2A2A] flex items-center justify-between gap-4 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                <span className="truncate">D. Y. Patil College of Engineering &amp; Innovation</span>
                <span className="shrink-0 tabular-nums">CGPA 8.16</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Summary Strip below Hero Split */}
        <div className="mt-12 pt-8 border-t border-[#E5E5E5] dark:border-[#2A2A2A] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">Academic Record</p>
            <p className="mt-1.5 font-display text-lg font-semibold text-[#111111] dark:text-[#F4F4F2] tabular-nums">
              8.16 CGPA · Year 02
            </p>
            <p className="mt-1 text-xs text-[#666666] dark:text-[#A1A19E]">B.Tech Computer Engineering</p>
          </div>
          <div>
            <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">Featured Work</p>
            <button
              type="button"
              onClick={() => onOpenCaseStudy(featuredProject.id)}
              className="mt-1.5 font-display text-lg font-semibold text-left text-[#111111] dark:text-[#F4F4F2] hover:text-[#3157D5] dark:hover:text-[#5C7EF2] transition-colors cursor-pointer"
            >
              Smart City Waste IoT
            </button>
            <p className="mt-1 text-xs text-[#666666] dark:text-[#A1A19E]">Live web demo + architecture</p>
          </div>
          <div>
            <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">Core Languages</p>
            <p className="mt-1.5 font-display text-lg font-semibold text-[#111111] dark:text-[#F4F4F2]">
              C · C++ · Python
            </p>
            <p className="mt-1 text-xs text-[#666666] dark:text-[#A1A19E]">Python at beginner level</p>
          </div>
          <div>
            <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">Focus Areas</p>
            <p className="mt-1.5 font-display text-lg font-semibold text-[#111111] dark:text-[#F4F4F2]">
              AI/ML · DSA · IoT
            </p>
            <p className="mt-1 text-xs text-[#666666] dark:text-[#A1A19E]">Web &amp; Software Fundamentals</p>
          </div>
        </div>
      </div>
    </section>
  );
}
