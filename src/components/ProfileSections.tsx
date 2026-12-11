import { useState, useEffect } from "react";
import { Plus, Edit3, Check, RotateCcw } from "lucide-react";
import {
  VERIFIED_PROFILE,
  SKILL_CATEGORIES,
  EDUCATION_TIMELINE,
  INITIAL_ACHIEVEMENTS,
  type AchievementRecord,
} from "../data/portfolioData";

interface AcademicEntry {
  id: string;
  period: string;
  degree: string;
  institution: string;
  metric: string;
  notes: string;
  editable: boolean;
}

const EDUCATION_STORAGE_KEY = "codex_education_v1";
const ACHIEVEMENT_STORAGE_KEY = "codex_achievements_v1";

export default function ProfileSections() {
  const [aboutImgError, setAboutImgError] = useState(false);

  const [educationList, setEducationList] = useState<AcademicEntry[]>(() => {
    try {
      const saved = localStorage.getItem(EDUCATION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return EDUCATION_TIMELINE;
  });

  const [editingEduId, setEditingEduId] = useState<string | null>(null);

  const [achievements, setAchievements] = useState<AchievementRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ACHIEVEMENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return INITIAL_ACHIEVEMENTS;
  });

  const [editingAchId, setEditingAchId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(EDUCATION_STORAGE_KEY, JSON.stringify(educationList));
    } catch {
      // Ignore storage errors
    }
  }, [educationList]);

  useEffect(() => {
    try {
      localStorage.setItem(ACHIEVEMENT_STORAGE_KEY, JSON.stringify(achievements));
    } catch {
      // Ignore storage errors
    }
  }, [achievements]);

  const updateEduField = (id: string, field: keyof AcademicEntry, value: string) => {
    setEducationList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const addEduRow = () => {
    const newId = `edu-${Date.now()}`;
    setEducationList((prev) => [
      ...prev,
      {
        id: newId,
        period: "Year Placeholder",
        degree: "New Academic Record",
        institution: "Institution Name",
        metric: "Grade / Result",
        notes: "Add verified coursework or academic notes.",
        editable: true,
      },
    ]);
    setEditingEduId(newId);
  };

  const updateAchField = (id: string, field: keyof AchievementRecord, value: string) => {
    setAchievements((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, [field]: value, isPlaceholder: false } : item
      )
    );
  };

  const addAchievementSlot = () => {
    const newId = `ach-${Date.now()}`;
    setAchievements((prev) => [
      ...prev,
      {
        id: newId,
        title: "New Verified Milestone",
        context: "Organization or Event",
        date: "Date Placeholder",
        details: "Brief factual description of the milestone.",
        isPlaceholder: true,
      },
    ]);
    setEditingAchId(newId);
  };

  return (
    <>
      {/* ABOUT SECTION */}
      <section id="about" className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Editorial Workspace / Portrait Frame */}
            <div className="lg:col-span-5 space-y-4">
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                01. About
              </p>
              <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C] overflow-hidden">
                {!aboutImgError ? (
                  <img
                    src={VERIFIED_PROFILE.workspaceImage}
                    alt="Minimalist engineering study desk with handwritten algorithm notes and mechanical keyboard"
                    referrerPolicy="no-referrer"
                    onError={() => setAboutImgError(true)}
                    className="w-full aspect-[16/10] object-cover"
                  />
                ) : (
                  <div className="w-full aspect-[16/10] flex items-center justify-center p-6 text-center">
                    <span className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                      Engineering Study &amp; Systems Desk
                    </span>
                  </div>
                )}
              </div>
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                Talegaon Dabhade · Maharashtra, India
              </p>
            </div>

            {/* Right Column: Introduction, Education & What Drives Me */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2] text-balance">
                  Building disciplined software foundations toward AI engineering.
                </h2>
                <p className="text-base leading-relaxed text-[#666666] dark:text-[#A1A19E]">
                  I am {VERIFIED_PROFILE.name}, a {VERIFIED_PROFILE.education} student at{" "}
                  {VERIFIED_PROFILE.college} (CGPA {VERIFIED_PROFILE.cgpa}). My academic and project work focuses on bridging core computer science fundamentals—C, C++, and Data Structures &amp; Algorithms—with practical web development, IoT system concepts, and introductory artificial intelligence.
                </p>
                <p className="text-base leading-relaxed text-[#666666] dark:text-[#A1A19E]">
                  My career objective is to grow into an AI Software Engineer capable of designing reliable, human-centered systems grounded in solid algorithmic engineering rather than surface-level complexity.
                </p>
              </div>

              {/* What Drives Me */}
              <div className="pt-8 border-t border-[#E5E5E5] dark:border-[#2A2A2A] space-y-6">
                <h3 className="font-display text-lg font-semibold text-[#111111] dark:text-[#F4F4F2]">
                  What Drives Me
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <h4 className="font-display text-sm font-semibold text-[#111111] dark:text-[#F4F4F2]">
                      Programming Clarity
                    </h4>
                    <p className="text-sm leading-relaxed text-[#666666] dark:text-[#A1A19E]">
                      Writing structured, readable code in C, C++, and beginner Python while strengthening core logic through DSA practice.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-sm font-semibold text-[#111111] dark:text-[#F4F4F2]">
                      Intelligent Technology
                    </h4>
                    <p className="text-sm leading-relaxed text-[#666666] dark:text-[#A1A19E]">
                      Exploring AI/ML fundamentals and how analytical software can automate everyday decision-making responsibly.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-sm font-semibold text-[#111111] dark:text-[#F4F4F2]">
                      Continuous Learning &amp; Japanese
                    </h4>
                    <p className="text-sm leading-relaxed text-[#666666] dark:text-[#A1A19E]">
                      Cultivating long-term curiosity across emerging technologies and Japanese language learning for broader global collaboration.
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-display text-sm font-semibold text-[#111111] dark:text-[#F4F4F2]">
                      Practical Problem-Solving
                    </h4>
                    <p className="text-sm leading-relaxed text-[#666666] dark:text-[#A1A19E]">
                      Addressing tangible civic challenges—from smart-city waste and urban traffic metrics to water quality alerting.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section
        id="skills"
        className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C] py-16 lg:py-24"
      >
        <div className="max-w-[1200px] mx-auto px-6 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-6">
            <div className="space-y-2">
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                02. Capabilities
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
                Technical Foundations
              </h2>
            </div>
            <p className="text-sm text-[#666666] dark:text-[#A1A19E] max-w-md">
              Verified skills structured by engineering domain with honest proficiency labels—no arbitrary percentage scores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E5E5E5] dark:bg-[#2A2A2A] border border-[#E5E5E5] dark:border-[#2A2A2A]">
            {SKILL_CATEGORIES.map((group) => (
              <div
                key={group.category}
                className="bg-white dark:bg-[#101010] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <h3 className="font-mono-label text-xs text-[#3157D5] dark:text-[#5C7EF2]">
                    {group.category}
                  </h3>
                  <ul className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A]">
                    {group.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="py-3 first:pt-0 last:pb-0 flex items-baseline justify-between gap-4"
                      >
                        <span className="font-display text-base font-medium text-[#111111] dark:text-[#F4F4F2]">
                          {skill.name}
                        </span>
                        <span className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E] shrink-0">
                          {skill.level}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
            {/* Interests Cell */}
            <div className="bg-white dark:bg-[#101010] p-6 sm:p-7 flex flex-col justify-between gap-4">
              <h3 className="font-mono-label text-xs text-[#3157D5] dark:text-[#5C7EF2]">
                Domain Interests
              </h3>
              <p className="text-sm leading-relaxed text-[#111111] dark:text-[#F4F4F2]">
                {VERIFIED_PROFILE.interests.join(" · ")}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION & ACHIEVEMENTS TIMELINES */}
      <section className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Education Record */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-4">
              <div>
                <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                  03. Academic Record
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#111111] dark:text-[#F4F4F2]">
                  Education
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={addEduRow}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#111111] dark:hover:border-[#F4F4F2] cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Add Milestone</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEducationList(EDUCATION_TIMELINE);
                    setEditingEduId(null);
                  }}
                  aria-label="Reset academic timeline to verified defaults"
                  className="inline-flex items-center justify-center w-8 h-8 border border-[#E5E5E5] dark:border-[#2A2A2A] text-[#666666] hover:text-[#111111] dark:hover:text-[#F4F4F2] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A]">
              {educationList.map((edu) => {
                const isEditing = editingEduId === edu.id;
                return (
                  <div key={edu.id} className="py-6 first:pt-2 space-y-3">
                    {isEditing ? (
                      <div className="space-y-3 p-4 border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C]">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <label className="block text-xs font-mono-label">
                            Period / Year
                            <input
                              type="text"
                              value={edu.period}
                              onChange={(e) => updateEduField(edu.id, "period", e.target.value)}
                              className="mt-1 w-full px-3 py-2 text-sm bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                            />
                          </label>
                          <label className="block text-xs font-mono-label">
                            CGPA / Metric
                            <input
                              type="text"
                              value={edu.metric}
                              onChange={(e) => updateEduField(edu.id, "metric", e.target.value)}
                              className="mt-1 w-full px-3 py-2 text-sm bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                            />
                          </label>
                        </div>
                        <label className="block text-xs font-mono-label">
                          Degree / Program
                          <input
                            type="text"
                            value={edu.degree}
                            onChange={(e) => updateEduField(edu.id, "degree", e.target.value)}
                            className="mt-1 w-full px-3 py-2 text-sm bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                          />
                        </label>
                        <label className="block text-xs font-mono-label">
                          Institution
                          <input
                            type="text"
                            value={edu.institution}
                            onChange={(e) => updateEduField(edu.id, "institution", e.target.value)}
                            className="mt-1 w-full px-3 py-2 text-sm bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                          />
                        </label>
                        <label className="block text-xs font-mono-label">
                          Notes
                          <textarea
                            rows={2}
                            value={edu.notes}
                            onChange={(e) => updateEduField(edu.id, "notes", e.target.value)}
                            className="mt-1 w-full px-3 py-2 text-sm bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                          />
                        </label>
                        <button
                          type="button"
                          onClick={() => setEditingEduId(null)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Save Entry</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-2 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                            <span>{edu.period}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#3157D5] dark:text-[#5C7EF2] tabular-nums">
                              {edu.metric}
                            </span>
                          </div>
                          <h3 className="font-display text-lg font-semibold text-[#111111] dark:text-[#F4F4F2]">
                            {edu.degree}
                          </h3>
                          <p className="text-sm text-[#111111] dark:text-[#F4F4F2]">
                            {edu.institution}
                          </p>
                          <p className="text-sm text-[#666666] dark:text-[#A1A19E] leading-relaxed">
                            {edu.notes}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEditingEduId(edu.id)}
                          aria-label={`Edit ${edu.degree}`}
                          className="p-2 text-[#666666] hover:text-[#111111] dark:hover:text-[#F4F4F2] cursor-pointer shrink-0"
                        >
                          <Edit3 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Achievements Timeline */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-4">
              <div>
                <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                  04. Milestones
                </p>
                <h2 className="font-display text-2xl font-semibold text-[#111111] dark:text-[#F4F4F2]">
                  Achievements
                </h2>
              </div>
              <button
                type="button"
                onClick={addAchievementSlot}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#111111] dark:hover:border-[#F4F4F2] cursor-pointer whitespace-nowrap shrink-0"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Slot</span>
              </button>
            </div>

            <div className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A]">
              {achievements.map((ach) => {
                const isEditing = editingAchId === ach.id;
                return (
                  <div key={ach.id} className="py-5 first:pt-2">
                    {isEditing ? (
                      <div className="space-y-3 p-4 border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C]">
                        <input
                          type="text"
                          value={ach.title}
                          onChange={(e) => updateAchField(ach.id, "title", e.target.value)}
                          placeholder="Achievement title"
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                        />
                        <input
                          type="text"
                          value={ach.context}
                          onChange={(e) => updateAchField(ach.id, "context", e.target.value)}
                          placeholder="Context or issuer"
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                        />
                        <input
                          type="text"
                          value={ach.date}
                          onChange={(e) => updateAchField(ach.id, "date", e.target.value)}
                          placeholder="Date"
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                        />
                        <textarea
                          rows={2}
                          value={ach.details}
                          onChange={(e) => updateAchField(ach.id, "details", e.target.value)}
                          placeholder="Verified details"
                          className="w-full px-3 py-2 text-sm bg-white dark:bg-[#101010] border border-[#E5E5E5] dark:border-[#2A2A2A]"
                        />
                        <button
                          type="button"
                          onClick={() => setEditingAchId(null)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] cursor-pointer"
                        >
                          <Check className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Save</span>
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-xs font-mono-label text-[#666666] dark:text-[#A1A19E]">
                            <span>{ach.date}</span>
                            {ach.isPlaceholder && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span>Editable Placeholder</span>
                              </>
                            )}
                          </div>
                          <h3 className="font-display text-base font-semibold text-[#111111] dark:text-[#F4F4F2]">
                            {ach.title}
                          </h3>
                          <p className="text-xs text-[#666666] dark:text-[#A1A19E]">{ach.context}</p>
                          <p className="text-sm text-[#666666] dark:text-[#A1A19E] leading-relaxed pt-1">
                            {ach.details}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEditingAchId(ach.id)}
                          aria-label={`Edit ${ach.title}`}
                          className="p-2 text-[#666666] hover:text-[#111111] dark:hover:text-[#F4F4F2] cursor-pointer shrink-0"
                        >
                          <Edit3 className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
