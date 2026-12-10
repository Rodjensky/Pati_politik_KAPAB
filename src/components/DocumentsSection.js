"use client";

import { FileText, Download, Eye, ShieldCheck, ArrowRight } from "lucide-react";
import { officialDocuments } from "../data/content";

export default function DocumentsSection({ onOpenSermentModal }) {
  const primaryDoc = officialDocuments.find((d) => d.isPrimary) || officialDocuments[0];
  const secondaryDocs = officialDocuments.filter((d) => !d.isPrimary);

  return (
    <section id="documents" className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-viktwa-surface border-b border-viktwa-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-0.5 bg-viktwa-red" />
            <span className="text-xs uppercase tracking-widest font-semibold text-viktwa-navy">
              Textes Fondateurs & Archives
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-viktwa-dark editorial-title">
            Documents Officiels
          </h2>
          <p className="mt-4 text-lg text-viktwa-muted leading-relaxed font-normal">
            Consultez les textes régissant l'engagement, l'organisation et la doctrine du
            Groupement Politique VIKTWA.
          </p>
        </div>

        {/* Featured Foundation Document: Serment Patriotique */}
        <div className="mb-12 border-2 border-viktwa-navy bg-white p-6 sm:p-10 shadow-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-viktwa-navy/5 -mr-8 -mt-8 rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-viktwa-red font-bold">
                <ShieldCheck className="w-4 h-4 text-viktwa-red" />
                <span>Texte Fondateur Majeur • Serment Patriotique</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-viktwa-dark leading-snug">
                {primaryDoc.title}
              </h3>

              <p className="text-base text-viktwa-muted leading-relaxed max-w-2xl">
                {primaryDoc.description}
              </p>

              <div className="flex flex-wrap items-center gap-6 text-xs text-viktwa-muted font-mono pt-2">
                <span>Date d'adoption : {primaryDoc.date}</span>
                <span>•</span>
                <span>Format : {primaryDoc.pages}</span>
                <span>•</span>
                <span className="text-viktwa-navy font-semibold">Référence constitutionnelle</span>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 justify-center">
              <button
                onClick={onOpenSermentModal}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-viktwa-navy text-white text-xs font-semibold uppercase tracking-wider hover:bg-viktwa-royal transition-colors shadow-subtle"
              >
                <Eye className="w-4 h-4" />
                <span>Lire le serment en ligne</span>
              </button>

              <button
                onClick={onOpenSermentModal}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 border border-viktwa-border text-viktwa-dark text-xs font-semibold uppercase tracking-wider hover:border-viktwa-navy hover:text-viktwa-navy transition-colors bg-viktwa-surface"
              >
                <Download className="w-4 h-4 text-viktwa-navy" />
                <span>Télécharger la version imprimée</span>
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Institutional Documents Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {secondaryDocs.map((doc, idx) => (
            <div
              key={doc.id}
              className="border border-viktwa-border bg-white p-6 flex flex-col justify-between hover:border-viktwa-navy/60 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-viktwa-muted font-mono mb-4">
                  <span className="text-viktwa-royal uppercase font-semibold">{doc.type}</span>
                  <span>{doc.pages}</span>
                </div>

                <div className="flex items-start gap-3 mb-3">
                  <FileText className="w-5 h-5 text-viktwa-navy flex-shrink-0 mt-0.5" />
                  <h4 className="font-serif font-bold text-lg text-viktwa-dark leading-snug">
                    {doc.title}
                  </h4>
                </div>

                <p className="text-xs text-viktwa-muted leading-relaxed mt-2">{doc.description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-viktwa-border/70 flex items-center justify-between">
                <span className="text-[11px] text-viktwa-muted font-mono">{doc.date}</span>
                <button
                  onClick={onOpenSermentModal}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-viktwa-navy hover:text-viktwa-red transition-colors"
                >
                  <span>Consulter</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
