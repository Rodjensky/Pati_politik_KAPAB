"use client";

import { useState } from "react";
import { Check, ArrowRight, BookOpen } from "lucide-react";
import { visionPillars } from "../data/content";

export default function VisionSection({ onOpenSermentModal }) {
  const [activeTab, setActiveTab] = useState(visionPillars[0].id);
  const currentPillar = visionPillars.find((p) => p.id === activeTab) || visionPillars[0];

  return (
    <section id="vision" className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-viktwa-surface border-b border-viktwa-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="max-w-3xl mb-14">
          <span className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-viktwa-red block mb-2">
            Vision
          </span>
          <h2 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold text-viktwa-dark tracking-tight">
            Une vision pour Haïti
          </h2>
          <p className="mt-4 text-lg sm:text-xl text-viktwa-dark font-medium leading-relaxed">
            Construire un pays capable d’offrir davantage de stabilité, d’opportunités et de confiance à ses citoyens.
          </p>
          <p className="mt-2.5 text-base text-viktwa-muted leading-relaxed font-normal">
            Cette vision repose sur le dialogue, la responsabilité publique, le renforcement des institutions et la mobilisation des forces vives de la nation.
          </p>
        </div>

        {/* Interactive Thematic Tabs & Detailed Presentation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Navigation Tabs (Sidebar style) */}
          <div className="lg:col-span-4 space-y-1">
            <p className="text-xs uppercase tracking-wider font-semibold text-viktwa-muted mb-3 px-3">
              Axes Prioritaires
            </p>
            {visionPillars.map((pillar, index) => {
              const isActive = pillar.id === activeTab;
              return (
                <button
                  key={pillar.id}
                  onClick={() => setActiveTab(pillar.id)}
                  className={`w-full text-left px-4 py-3.5 transition-all duration-200 border-l-2 flex items-center justify-between group ${
                    isActive
                      ? "border-viktwa-navy bg-white text-viktwa-navy shadow-subtle font-semibold"
                      : "border-transparent bg-transparent text-viktwa-dark/70 hover:bg-white/60 hover:text-viktwa-dark"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className={`font-mono text-xs ${
                        isActive ? "text-viktwa-red font-bold" : "text-viktwa-muted"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="text-sm">{pillar.title}</span>
                  </div>
                  <span
                    className={`text-xs transition-transform ${
                      isActive
                        ? "text-viktwa-navy translate-x-0 font-bold"
                        : "text-transparent group-hover:text-viktwa-muted"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Pillar Editorial Display */}
          <div className="lg:col-span-8 bg-white border border-viktwa-border p-6 sm:p-10 shadow-subtle">
            <div className="flex items-center justify-between border-b border-viktwa-border/70 pb-4 mb-6">
              <span className="text-xs uppercase tracking-widest text-viktwa-red font-semibold font-mono">
                Axe Stratégique
              </span>
              <span className="text-xs text-viktwa-muted">
                Document d'orientation programmatique
              </span>
            </div>

            {/* Pillar Header */}
            <div className="space-y-2 mb-6">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-viktwa-dark">
                {currentPillar.title}
              </h3>
              <p className="font-serif italic text-viktwa-royal text-base font-medium">
                « {currentPillar.tagline} »
              </p>
            </div>

            {/* Pillar Description */}
            <p className="text-viktwa-muted leading-relaxed text-base mb-8">
              {currentPillar.description}
            </p>

            {/* Points & Concrete Priorities */}
            <div className="space-y-4 mb-8">
              <h4 className="text-xs uppercase tracking-wider font-semibold text-viktwa-dark">
                Orientations Clés :
              </h4>
              <div className="grid grid-cols-1 gap-3.5">
                {currentPillar.points.map((pt, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 p-3 bg-viktwa-surface/70 border border-viktwa-border/60"
                  >
                    <Check className="w-4 h-4 text-viktwa-navy flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-viktwa-dark leading-relaxed">{pt}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Editorial Footnote */}
            <div className="border-t border-viktwa-border/70 pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-viktwa-muted italic max-w-xl">
                {currentPillar.editorialNote}
              </p>
              <button
                onClick={onOpenSermentModal}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-viktwa-navy hover:text-viktwa-red flex-shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>Cadre d'intégrité</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
