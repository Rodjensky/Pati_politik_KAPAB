"use client";

import { useState } from "react";
import Image from "next/image";
import { X, Printer, Copy, Check, Download, BookOpen } from "lucide-react";
import { sermentPatriotique } from "../data/content";

export default function SermentModal({ isOpen, onClose }) {
  const [copied, setCopied] = useState(false);
  const [viewMode, setViewMode] = useState("all"); // 'all' or 'pages'

  if (!isOpen) return null;

  const handleCopy = () => {
    const fullText = `
${sermentPatriotique.title}
Devise : ${sermentPatriotique.devise}
${sermentPatriotique.reference}

${sermentPatriotique.preamble}

${sermentPatriotique.engagements.map((e) => e.text).join("\n\n")}

Aujourd'hui, devant mes compatriotes et devant ma conscience, je prends cet engagement librement, solennellement et sans réserve.

${sermentPatriotique.triade.join("\n")}

${sermentPatriotique.consecration.join("\n")}

${sermentPatriotique.closing.slogan}
${sermentPatriotique.closing.rally}
${sermentPatriotique.closing.acclamation}
    `.trim();

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 animate-fadeIn">
      <div className="relative bg-white w-full max-w-4xl max-h-[92vh] flex flex-col shadow-2xl border border-viktwa-border">
        {/* Modal Top Bar */}
        <div className="flex flex-col gap-3 px-4 py-3 border-b border-viktwa-border bg-viktwa-surface no-print sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-4">
          <div className="flex min-w-0 items-center gap-3">
            <BookOpen className="w-5 h-5 text-viktwa-navy" />
            <div>
              <h3 className="font-serif font-bold text-xs leading-snug text-viktwa-dark tracking-wide uppercase sm:text-sm">
                Document Institutionnel de Référence
              </h3>
              <p className="text-[11px] text-viktwa-muted font-mono">
                Groupement Politique VIKTWA – No. 60
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:flex-nowrap sm:shrink-0">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-viktwa-dark bg-white border border-viktwa-border hover:border-viktwa-navy transition-colors"
              title="Copier le texte intégral"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-green-600" />
                  <span className="text-green-700 font-semibold">Copié</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-viktwa-navy" />
                  <span>Copier</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-viktwa-dark bg-white border border-viktwa-border hover:border-viktwa-navy transition-colors"
              title="Imprimer le serment officiel"
            >
              <Printer className="w-3.5 h-3.5 text-viktwa-navy" />
              <span>Imprimer</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-viktwa-muted hover:text-viktwa-dark transition-colors ml-2"
              aria-label="Fermer la vue"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Document Body (Solemn Parchment/Editorial Document Styling) */}
        <div className="overflow-y-auto px-4 py-6 sm:px-10 sm:py-8 lg:px-16 lg:py-10 bg-white space-y-8 sm:space-y-10 selection:bg-viktwa-navy selection:text-white">
          {/* Institutional Header with Logo & Cartel No. 60 */}
          <div className="text-center space-y-4 pb-8 border-b-2 border-viktwa-navy/80">
            <div className="relative w-24 h-24 mx-auto">
              <Image
                src="/images/kapab-logo.png"
                alt="Logo KAPAB"
                fill
                sizes="96px"
                className="object-contain"
                priority
              />
            </div>

            <div className="inline-flex items-center justify-center gap-2 font-mono text-xs uppercase font-bold text-viktwa-red border border-viktwa-red/40 px-3 py-0.5">
              <span>Cartel Officiel No. 60</span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-viktwa-navy uppercase">
              {sermentPatriotique.title}
            </h1>

            <p className="font-serif italic text-viktwa-royal text-base font-semibold">
              Devise : {sermentPatriotique.devise}
            </p>

            <p className="text-xs uppercase tracking-wider text-viktwa-muted font-medium">
              {sermentPatriotique.reference}
            </p>
          </div>

          {/* Solemn Preamble */}
          <div className="max-w-2xl mx-auto text-center">
            <p className="font-serif text-base sm:text-lg text-viktwa-dark font-medium leading-relaxed italic border-y border-viktwa-border py-4 bg-viktwa-surface/50">
              « {sermentPatriotique.preamble} »
            </p>
          </div>

          {/* 12 Commitments Grid / Numbered Clauses */}
          <div className="max-w-3xl mx-auto space-y-6">
            <div className="grid grid-cols-1 gap-5">
              {sermentPatriotique.engagements.map((item, index) => (
                <div
                  key={item.id}
                  className="flex items-start gap-4 p-4 border-l-2 border-viktwa-navy bg-viktwa-surface/40 hover:bg-viktwa-surface transition-colors"
                >
                  <span className="font-mono text-xs font-bold text-viktwa-red w-6 flex-shrink-0 pt-0.5">
                    {index + 1 < 10 ? `0${index + 1}` : index + 1}.
                  </span>
                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-viktwa-navy/80 block font-mono">
                      {item.section}
                    </span>
                    <p className="text-sm sm:text-base text-viktwa-dark leading-relaxed font-serif">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Solemn Triad & Consecration */}
          <div className="max-w-2xl mx-auto pt-8 border-t border-viktwa-border space-y-8 text-center">
            <p className="font-serif italic text-viktwa-dark text-base">
              Aujourd'hui, devant mes compatriotes et devant ma conscience, je prends cet engagement
              librement, solennellement et sans réserve.
            </p>

            {/* Triad */}
            <div className="space-y-2 py-4 border-y border-viktwa-border/70">
              {sermentPatriotique.triade.map((line, i) => (
                <p key={i} className="font-serif font-bold text-base sm:text-lg text-viktwa-navy">
                  {line}
                </p>
              ))}
            </div>

            {/* Consecration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-lg mx-auto">
              {sermentPatriotique.consecration.map((c, i) => (
                <div
                  key={i}
                  className="p-3 bg-viktwa-surface border border-viktwa-border text-xs sm:text-sm font-semibold text-viktwa-dark"
                >
                  {c}
                </div>
              ))}
            </div>

            {/* Final Proclamation */}
            <div className="pt-6 space-y-2 text-center">
              <p className="font-serif text-3xl font-bold text-viktwa-navy tracking-widest">
                {sermentPatriotique.closing.slogan}
              </p>
              <p className="font-serif italic text-lg text-viktwa-royal font-semibold">
                {sermentPatriotique.closing.rally}
              </p>
              <div className="pt-3">
                <span className="inline-block border-t-2 border-b-2 border-viktwa-red py-1 px-4 text-xs font-bold uppercase tracking-widest text-viktwa-dark">
                  {sermentPatriotique.closing.acclamation}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div className="px-4 py-4 border-t border-viktwa-border bg-viktwa-surface flex flex-col-reverse gap-3 sm:px-6 sm:flex-row sm:items-center sm:justify-between no-print">
          <span className="text-xs text-viktwa-muted font-mono">
            Document officiel approuvé par les instances fondatrices
          </span>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-viktwa-navy text-white text-xs font-semibold uppercase tracking-wider hover:bg-viktwa-royal transition-colors"
          >
            Fermer le document
          </button>
        </div>
      </div>
    </div>
  );
}
