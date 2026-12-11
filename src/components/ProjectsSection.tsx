import { useState } from "react";
import { ArrowUpRight, BookOpen, GitBranch } from "lucide-react";
import { PROJECTS, type ProjectCaseStudy } from "../data/portfolioData";
import ArchitectureDiagram from "./ArchitectureDiagram";

interface ProjectsSectionProps {
  onOpenCaseStudy: (projectId: string) => void;
}

export default function ProjectsSection({ onOpenCaseStudy }: ProjectsSectionProps) {
  const categories = ["All", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeDiagramId, setActiveDiagramId] = useState<string>(PROJECTS[0].id);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const activeDiagramProject: ProjectCaseStudy =
    PROJECTS.find((p) => p.id === activeDiagramId) ?? PROJECTS[0];

  return (
    <section id="work" className="border-b border-[#E5E5E5] dark:border-[#2A2A2A] py-16 lg:py-24">
      <div className="max-w-[1200px] mx-auto px-6 space-y-16">
        {/* Header + Filter Controls */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E5E5E5] dark:border-[#2A2A2A] pb-6">
          <div className="space-y-2">
            <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
              05. Selected Work
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
              Project Index
            </h2>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? "bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2] shadow-xs"
                      : "text-[#666666] dark:text-[#A1A19E] hover:text-[#111111] dark:hover:text-[#F4F4F2]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Numbered Editorial Project Rows */}
        <div className="divide-y divide-[#E5E5E5] dark:divide-[#2A2A2A] border-b border-[#E5E5E5] dark:border-[#2A2A2A]">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className="py-10 first:pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              {/* Number & Metadata */}
              <div className="lg:col-span-2 space-y-1.5">
                <span className="font-display text-3xl font-semibold text-[#111111] dark:text-[#F4F4F2] tabular-nums">
                  {project.number}
                </span>
                <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                  {project.category}
                </p>
              </div>

              {/* Title, Status & Actions */}
              <div className="lg:col-span-6 space-y-4">
                <div className="space-y-1.5">
                  <p className="font-mono-label text-xs text-[#3157D5] dark:text-[#5C7EF2]">
                    {project.status}
                  </p>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#111111] dark:text-[#F4F4F2]">
                    {project.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#666666] dark:text-[#A1A19E]">
                  {project.shortDescription}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(project.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium bg-[#111111] text-white dark:bg-[#F4F4F2] dark:text-[#101010] hover:bg-[#3157D5] dark:hover:bg-[#5C7EF2] dark:hover:text-white transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Read Case Study</span>
                  </button>

                  <a
                    href="#engineering-diagrams"
                    onClick={() => setActiveDiagramId(project.id)}
                    className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium border border-[#E5E5E5] dark:border-[#2A2A2A] hover:border-[#111111] dark:hover:border-[#F4F4F2] transition-colors rounded-sm whitespace-nowrap shrink-0"
                  >
                    <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Architecture</span>
                  </a>

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#3157D5] dark:text-[#5C7EF2] hover:underline whitespace-nowrap shrink-0"
                    >
                      <span>Live Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Project Image Crop */}
              <div className="lg:col-span-4">
                <button
                  type="button"
                  onClick={() => onOpenCaseStudy(project.id)}
                  aria-label={`Open case study for ${project.title}`}
                  className="block w-full border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C] overflow-hidden group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#3157D5]"
                >
                  {!failedImages[project.id] ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [project.id]: true }))
                      }
                      className="w-full aspect-[4/3] object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] flex items-center justify-center p-6 text-center">
                      <span className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                        {project.number} · {project.title}
                      </span>
                    </div>
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Interactive Engineering Architecture Diagrams Section */}
        <div id="engineering-diagrams" className="space-y-6 pt-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                06. System BluePrints
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#111111] dark:text-[#F4F4F2]">
                Engineering Architecture Diagrams
              </h3>
              <p className="text-sm text-[#666666] dark:text-[#A1A19E]">
                Select a project and click any component node to inspect confirmed implementations versus proposed future hardware/ML layers.
              </p>
            </div>

            <div className="flex flex-wrap gap-1 p-1 bg-[#F5F5F3] dark:bg-[#1C1C1C] border border-[#E5E5E5] dark:border-[#2A2A2A] rounded-md">
              {PROJECTS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActiveDiagramId(p.id)}
                  className={`px-3 py-1.5 text-xs font-mono-label rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    activeDiagramProject.id === p.id
                      ? "bg-white dark:bg-[#101010] text-[#111111] dark:text-[#F4F4F2] shadow-xs"
                      : "text-[#666666] dark:text-[#A1A19E] hover:text-[#111111] dark:hover:text-[#F4F4F2]"
                  }`}
                >
                  {p.number}. {p.category.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          <ArchitectureDiagram project={activeDiagramProject} />
        </div>
      </div>
    </section>
  );
}
