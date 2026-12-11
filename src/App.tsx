import { useState, useEffect } from "react";
import { MotionConfig } from "motion/react";
import { Moon, Sun } from "lucide-react";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ProfileSections from "./components/ProfileSections";
import ProjectsSection from "./components/ProjectsSection";
import CredentialsAndJourney from "./components/CredentialsAndJourney";
import BlogResumeContact from "./components/BlogResumeContact";
import CaseStudyModal from "./components/CaseStudyModal";
import CodexAiWidget from "./components/CodexAiWidget";
import { PROJECTS, VERIFIED_PROFILE } from "./data/portfolioData";

const THEME_STORAGE_KEY = "codex_theme_preference";

export default function App() {
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch {
      // Ignore storage read failure
    }
    return "light";
  });

  const [activeSection, setActiveSection] = useState("about");
  const [activeCaseStudyId, setActiveCaseStudyId] = useState<string | null>(null);
  const [totalViews, setTotalViews] = useState<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage write failure
    }
  }, [theme]);

  // Privacy-conscious aggregate pageview tracking (zero cookies or PII)
  useEffect(() => {
    fetch("/api/analytics", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ section: "pageview" }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.totalViews === "number") {
          setTotalViews(data.totalViews);
        }
      })
      .catch(() => {
        // Ignore analytics failure silently
      });
  }, []);

  // Section intersection observer for active nav state
  useEffect(() => {
    const sectionIds = ["about", "skills", "work", "journey", "resume", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  const selectedCaseStudy =
    PROJECTS.find((p) => p.id === activeCaseStudyId) ?? null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#111111] dark:bg-[#101010] dark:text-[#F4F4F2] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#111111] focus:text-white"
        >
          Skip to main content
        </a>

        <Header activeSection={activeSection} />

        <main id="main-content">
          <HeroSection
            theme={theme}
            onToggleTheme={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
            onOpenCaseStudy={(id) => setActiveCaseStudyId(id)}
          />

          <ProfileSections />

          <ProjectsSection onOpenCaseStudy={(id) => setActiveCaseStudyId(id)} />

          <CredentialsAndJourney />

          <BlogResumeContact />
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="bg-[#F5F5F3] dark:bg-[#1C1C1C] py-10 no-print">
          <div className="max-w-[1200px] mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs text-[#666666] dark:text-[#A1A19E]">
            <div className="space-y-1">
              <p className="font-display font-semibold text-[#111111] dark:text-[#F4F4F2]">
                {VERIFIED_PROFILE.name} — The Professional Codex
              </p>
              <p>
                {VERIFIED_PROFILE.education} · {VERIFIED_PROFILE.location}
                {totalViews !== null ? ` · ${totalViews} session views` : ""}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a href="#about" className="hover:text-[#111111] dark:hover:text-[#F4F4F2]">
                About
              </a>
              <a href="#work" className="hover:text-[#111111] dark:hover:text-[#F4F4F2]">
                Work
              </a>
              <a href="#resume" className="hover:text-[#111111] dark:hover:text-[#F4F4F2]">
                Resume
              </a>
              <a href="#contact" className="hover:text-[#111111] dark:hover:text-[#F4F4F2]">
                Contact
              </a>
              <button
                type="button"
                onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
                className="inline-flex items-center gap-1.5 text-[#111111] dark:text-[#F4F4F2] hover:text-[#3157D5] dark:hover:text-[#5C7EF2] cursor-pointer"
              >
                {theme === "light" ? (
                  <>
                    <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Dark</span>
                  </>
                ) : (
                  <>
                    <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Light</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </footer>

        <CaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setActiveCaseStudyId(null)}
        />

        <CodexAiWidget />
      </div>
    </MotionConfig>
  );
}
