import { useState } from "react";
import { ArrowRight } from "lucide-react";
import type { ProjectCaseStudy } from "../data/portfolioData";

interface ArchitectureDiagramProps {
  project: ProjectCaseStudy;
  compact?: boolean;
}

export default function ArchitectureDiagram({ project, compact = false }: ArchitectureDiagramProps) {
  const { nodes, edges, legend } = project.diagram;
  const [selectedNodeId, setSelectedNodeId] = useState<string>(nodes[0]?.id ?? "");

  const selectedNode = nodes.find((n) => n.id === selectedNodeId) ?? nodes[0];

  const layers: Array<{ key: "input" | "process" | "output"; title: string }> = [
    { key: "input", title: "01. Input & Sensing" },
    { key: "process", title: "02. Processing & Logic" },
    { key: "output", title: "03. Interface & Output" },
  ];

  return (
    <div className="border border-[#E5E5E5] dark:border-[#2A2A2A] bg-[#F5F5F3] dark:bg-[#1C1C1C]">
      {/* Diagram Header & Legend */}
      <div className="px-5 py-4 border-b border-[#E5E5E5] dark:border-[#2A2A2A] flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-[#101010]">
        <div>
          <p className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
            System Architecture · Project {project.number}
          </p>
          <h4 className="font-display text-base font-semibold text-[#111111] dark:text-[#F4F4F2]">
            {project.title}
          </h4>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs">
          {legend.map((item) => (
            <div key={item.label} className="flex items-center gap-2 text-[#111111] dark:text-[#F4F4F2]">
              <span
                aria-hidden="true"
                className={`inline-block w-5 h-0.5 ${
                  item.kind === "implemented"
                    ? "bg-[#3157D5] dark:bg-[#5C7EF2]"
                    : "border-t-2 border-dashed border-[#666666] dark:border-[#A1A19E]"
                }`}
              />
              <span className="font-mono-label text-[11px] text-[#666666] dark:text-[#A1A19E]">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Connected Component Flow */}
      <div className={compact ? "p-5" : "p-6 sm:p-8"}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch relative">
          {layers.map((layer, layerIndex) => {
            const layerNodes = nodes.filter((n) => n.layer === layer.key);
            const outgoingEdge = layerNodes[0]
              ? edges.find((e) => e.from === layerNodes[0].id)
              : undefined;

            return (
              <div key={layer.key} className="flex flex-col justify-between gap-3">
                <span className="font-mono-label text-[11px] text-[#666666] dark:text-[#A1A19E]">
                  {layer.title}
                </span>

                <div className="flex flex-col gap-3 flex-1">
                  {layerNodes.map((node) => {
                    const isSelected = node.id === selectedNode?.id;
                    const isImplemented = node.kind === "implemented";
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setSelectedNodeId(node.id)}
                        aria-pressed={isSelected}
                        className={`w-full text-left p-4 transition-colors duration-150 cursor-pointer flex flex-col justify-between gap-3 h-full focus-visible:outline-2 focus-visible:outline-[#3157D5] ${
                          isImplemented
                            ? "border border-[#111111] dark:border-[#F4F4F2] bg-white dark:bg-[#101010]"
                            : "border border-dashed border-[#666666] dark:border-[#A1A19E] bg-white/70 dark:bg-[#141414]"
                        } ${
                          isSelected
                            ? "ring-2 ring-[#3157D5] dark:ring-[#5C7EF2]"
                            : "hover:border-[#3157D5] dark:hover:border-[#5C7EF2]"
                        }`}
                      >
                        <div className="space-y-1.5">
                          <span className="block font-mono-label text-[11px] text-[#3157D5] dark:text-[#5C7EF2]">
                            {isImplemented ? "Confirmed Layer" : "Proposed Architecture"}
                          </span>
                          <span className="block font-display text-sm font-semibold text-[#111111] dark:text-[#F4F4F2]">
                            {node.label}
                          </span>
                        </div>

                        <span className="font-mono-label text-[11px] text-[#666666] dark:text-[#A1A19E]">
                          {isSelected ? "Inspecting node" : "Click to inspect"}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {layerIndex < layers.length - 1 && outgoingEdge && (
                  <div className="flex items-center gap-2 pt-1 text-[11px] font-mono-label text-[#666666] dark:text-[#A1A19E]">
                    <span
                      className={`flex-1 h-0 border-t ${
                        outgoingEdge.kind === "implemented"
                          ? "border-[#3157D5] dark:border-[#5C7EF2]"
                          : "border-dashed border-[#666666] dark:border-[#A1A19E]"
                      }`}
                    />
                    <span className="shrink-0">{outgoingEdge.label}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Expandable Selected Node Detail Panel */}
        {selectedNode && (
          <div className="mt-6 p-4 border border-[#E5E5E5] dark:border-[#2A2A2A] bg-white dark:bg-[#101010]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-sm font-semibold text-[#111111] dark:text-[#F4F4F2]">
                {selectedNode.label}
              </p>
              <span className="font-mono-label text-xs text-[#666666] dark:text-[#A1A19E]">
                {selectedNode.kind === "implemented"
                  ? "Verified Current Implementation"
                  : "Proposed Future Scope"}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-[#666666] dark:text-[#A1A19E]">
              {selectedNode.detail}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
