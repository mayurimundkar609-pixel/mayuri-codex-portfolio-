import { useEffect, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";
import type { ProjectCaseStudy } from "../data/portfolioData";
import ArchitectureDiagram from "./ArchitectureDiagram";

interface CaseStudyModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs overflow-y-auto p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="max-w-[920px] mx-auto bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#111111] dark:text-[#F4F4F2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Bar */}
        <div className="sticky top-0 z-10 px-6 py-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-white/95 dark:bg-[#101010]/95 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
            <span>Case Study {project.number}</span>
            <span aria-hidden="true">·</span>
            <span>{project.category}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#111111] dark:hover:border-[#F4F4F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3157D5]"
          >
            <span>Close</span>
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Long-form 12-part Editorial Monograph */}
        <article className="px-6 sm:px-10 py-10 space-y-10">
          <header className="space-y-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-8">
            <p className="font-mono-label text-xs text-[#3157D5] dark:text-[#5C7EF2]">
              {project.status}
            </p>
            <h2
              id="case-study-title"
              className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-balance"
            >
              {project.title}
            </h2>
            <p className="text-base text-[#666666] dark:text-[#A1A19E] leading-relaxed">
              {project.shortDescription}
            </p>
          </header>

          {/* 12. Visual Media Banner */}
          <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C] overflow-hidden">
            {!imgError ? (
              <img
                src={project.image}
                alt={project.imageAlt}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full aspect-[4/3] max-h-[380px] object-cover"
              />
            ) : (
              <div className="w-full h-56 flex items-center justify-center p-6 text-center">
                <span className="font-display text-lg font-medium">{project.title}</span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                01. Overview
              </h3>
              <p className="text-sm leading-relaxed">{project.overview}</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                02. Problem
              </h3>
              <p className="text-sm leading-relaxed">{project.problem}</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                03. Objectives
              </h3>
              <ul className="space-y-1.5 text-sm leading-relaxed list-disc pl-5">
                {project.objectives.map((obj) => (
                  <li key={obj}>{obj}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                04. Approach
              </h3>
              <p className="text-sm leading-relaxed">{project.approach}</p>
            </section>
          </div>

          {/* 05. Interactive Architecture */}
          <section className="space-y-4 pt-4 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
            <div className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                05. Architecture
              </h3>
              <p className="text-sm leading-relaxed">{project.architectureSummary}</p>
            </div>
            <ArchitectureDiagram project={project} compact />
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-[#E5E5E5] dark:border-[#2A2A2A]">
            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                06. Confirmed Implementation
              </h3>
              <p className="text-sm leading-relaxed">{project.confirmedImplementation}</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                07. My Contribution
              </h3>
              <p className="text-sm leading-relaxed">{project.contribution}</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                08. Technologies
              </h3>
              <p className="text-sm leading-relaxed font-mono-label">
                {project.technologies.join(" · ")}
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                09. Challenges
              </h3>
              <ul className="space-y-1.5 text-sm leading-relaxed list-disc pl-5">
                {project.challenges.map((ch) => (
                  <li key={ch}>{ch}</li>
                ))}
              </ul>
            </section>

            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                10. Learning
              </h3>
              <p className="text-sm leading-relaxed">{project.learning}</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                11. Future Scope
              </h3>
              <ul className="space-y-1.5 text-sm leading-relaxed list-disc pl-5">
                {project.futureScope.map((fs) => (
                  <li key={fs}>{fs}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* 12. Demo and Media */}
          <section className="pt-6 border-t border-[#E5E5E5] dark:border-[#2A2A2A] flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-[#666666] dark:text-[#A1A19E]">
                12. Demo and Media
              </h3>
              <p className="mt-1 text-sm text-[#666666] dark:text-[#A1A19E]">
                {project.demoUrl
                  ? "Live web application available for interactive review."
                  : "Concept & architecture documentation; no external live deployment claimed."}
              </p>
            </div>
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] hover:bg-[#3157D5] dark:hover:bg-[#5C7EF2] dark:hover:text-white transition-colors rounded-sm whitespace-nowrap shrink-0"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            )}
          </section>
        </article>
      </div>
    </div>
  );
}
