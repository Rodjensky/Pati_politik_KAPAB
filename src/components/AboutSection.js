"use client";

import Image from "next/image";
import { Scale, Users, Shield, Flag, CheckCircle2 } from "lucide-react";
import { aboutData } from "../data/content";

export default function AboutSection({ onOpenSermentModal }) {
  const valueIcons = [
    <Flag key="flag" className="w-5 h-5 text-viktwa-navy" />,
    <Shield key="shield" className="w-5 h-5 text-viktwa-navy" />,
    <Users key="users" className="w-5 h-5 text-viktwa-navy" />,
    <Scale key="scale" className="w-5 h-5 text-viktwa-navy" />,
  ];

  return (
    <section id="a-propos" className="py-16 sm:py-20 bg-white border-b border-viktwa-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-0.5 bg-viktwa-red" />
            <span className="text-xs uppercase tracking-widest font-semibold text-viktwa-navy">
              {aboutData.badge}
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-viktwa-dark editorial-title">
            {aboutData.title}
          </h2>
          <p className="mt-4 text-lg text-viktwa-muted leading-relaxed font-normal">
            {aboutData.lead}
          </p>
        </div>

        {/* Editorial Block 1: The 30+ Parties Coalition & Solidarity Banner */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          <div className="lg:col-span-6 space-y-5">
            <div className="border-l-2 border-viktwa-navy pl-4">
              <span className="text-xs uppercase tracking-wider text-viktwa-muted font-mono">
                Chapitre I • Rassemblement National
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-viktwa-dark mt-1">
                {aboutData.history.title}
              </h3>
            </div>
            <div className="space-y-4 text-viktwa-muted text-base leading-relaxed">
              {aboutData.history.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="pt-2">
              <div className="p-4 bg-viktwa-surface border-l-2 border-viktwa-red text-sm text-viktwa-dark">
                <span className="font-semibold block text-viktwa-navy mb-1">
                  Pacte Républicain des 30+ Partis :
                </span>
                Fédérer les forces vives, renforcer la représentativité territoriale et garantir
                une gouvernance d'intégrité et de service public.
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative border border-viktwa-border bg-viktwa-surface p-3 shadow-subtle">
              <div className="relative h-[340px] sm:h-[400px] w-full bg-viktwa-navy overflow-hidden">
                <Image
                  src="/images/screenshot_2026-11-17_133720.png"
                  alt="Rassemblement solidaire pour la victoire d'Haïti"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover filter contrast-[1.05]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-viktwa-navy/80 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs">
                  <span className="font-semibold uppercase tracking-wider text-viktwa-red block">
                    Union Républicaine
                  </span>
                  <p className="font-serif text-sm font-medium mt-0.5">
                    « Plus de 30 partis politiques unis dans un même élan républicain »
                  </p>
                </div>
              </div>
              <div className="mt-2 text-[11px] text-viktwa-muted flex items-center justify-between">
                <span>Archives Officielles VIKTWA</span>
                <span className="font-mono text-[10px]">Coalition No. 60</span>
              </div>
            </div>
          </div>
        </div>

        {/* Editorial Block 2: Mission & Vocation (Reversed layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center mb-24">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="relative border border-viktwa-border bg-viktwa-surface p-3 shadow-subtle">
              <div className="relative h-[340px] sm:h-[400px] w-full bg-viktwa-navy">
                <Image
                  src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80"
                  alt="Patrimoine et dignité républicaine d'Haïti"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover filter contrast-[1.05]"
                />
              </div>
              <div className="mt-2 text-[11px] text-viktwa-muted flex items-center justify-between">
                <span>Fidélité à l'héritage de 1804 et à la Constitution</span>
                <span className="font-mono text-[10px]">Doctrine Républicaine</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-5">
            <div className="border-l-2 border-viktwa-royal pl-4">
              <span className="text-xs uppercase tracking-wider text-viktwa-muted font-mono">
                Chapitre II • Vocation
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-viktwa-dark mt-1">
                {aboutData.mission.title}
              </h3>
            </div>
            <div className="space-y-4 text-viktwa-muted text-base leading-relaxed">
              {aboutData.mission.paragraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            <div className="pt-2">
              <button
                onClick={onOpenSermentModal}
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-viktwa-navy hover:text-viktwa-red transition-colors border-b border-viktwa-navy/30 pb-0.5"
              >
                <span>Lire le serment des membres fondateurs</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>

        {/* Section: Nos Valeurs Fondamentales */}
        <div className="border-t border-viktwa-border pt-16">
          <div className="max-w-3xl mb-12">
            <span className="text-xs uppercase tracking-widest font-semibold text-viktwa-navy block mb-2">
              Piliers Éthiques
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-viktwa-dark">
              Nos Valeurs Républicaines
            </h3>
            <p className="text-sm text-viktwa-muted mt-2">
              Quatre exigences cardinales régissant le comportement individuel et collectif de tous
              les adhérents et formations de la coalition VIKTWA.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutData.values.map((val, idx) => (
              <div
                key={val.title}
                className="border-t-2 border-viktwa-navy pt-6 space-y-3 bg-white"
              >
                <div className="flex items-center justify-between">
                  <div className="text-viktwa-navy">{valueIcons[idx]}</div>
                  <span className="font-mono text-xs text-viktwa-muted">0{idx + 1}</span>
                </div>
                <h4 className="font-serif font-bold text-lg text-viktwa-dark">{val.title}</h4>
                <p className="text-sm text-viktwa-muted leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
