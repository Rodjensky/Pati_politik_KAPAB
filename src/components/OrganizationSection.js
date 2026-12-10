"use client";

import { useState } from "react";
import { ShieldCheck, MapPin, Building2, UserCheck } from "lucide-react";
import { organizationStructure } from "../data/content";

export default function OrganizationSection() {
  const [selectedDept, setSelectedDept] = useState("Ouest");

  const executiveRoles = [
    {
      title: "Coordination Nationale",
      subtitle: "Organe de pilotage stratégique",
      code: "CN-01",
      description: "Direction collégiale chargée de définir les orientations générales du mouvement.",
    },
    {
      title: "Secrétariat Général",
      subtitle: "Administration & Déploiement",
      code: "SG-02",
      description: "Gestion des affaires courantes, relations publiques et organisation logistique.",
    },
    {
      title: "Conseil des Sages & Éthique",
      subtitle: "Garant de l'intégrité républicaine",
      code: "CE-03",
      description: "Supervision déontologique et application stricte du Serment Patriotique.",
    },
    {
      title: "Commission Nationale des Jeunes & Cadres",
      subtitle: "Transmission & Relève",
      code: "CJ-04",
      description: "Mobilisation des talents émergents et formation civique dans les 10 départements.",
    },
  ];

  return (
    <section id="organisation" className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-white border-b border-viktwa-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 mb-3">
            <span className="w-2.5 h-0.5 bg-viktwa-red" />
            <span className="text-xs uppercase tracking-widest font-semibold text-viktwa-navy">
              Architecture & Gouvernance
            </span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-viktwa-dark editorial-title">
            Organisation Institutionnelle
          </h2>
          <p className="mt-4 text-lg text-viktwa-muted leading-relaxed font-normal">
            {organizationStructure.intro}
          </p>
        </div>

        {/* Executive Bodies Layout (Professional Neutral Placeholders) */}
        <div className="mb-20">
          <div className="border-b border-viktwa-border/70 pb-3 mb-8 flex items-center justify-between">
            <h3 className="font-serif text-xl font-bold text-viktwa-dark">
              Direction & Organes Centraux
            </h3>
            <span className="text-xs text-viktwa-muted font-mono">Cadre Statutaire VIKTWA</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {executiveRoles.map((role) => (
              <div
                key={role.code}
                className="border border-viktwa-border bg-viktwa-surface p-6 flex flex-col justify-between hover:border-viktwa-navy/50 transition-colors"
              >
                <div>
                  {/* Institutional Portrait / Neutral Emblem Placeholder */}
                  <div className="w-full aspect-[4/3] bg-white border border-viktwa-border flex flex-col items-center justify-center p-4 mb-5 text-center">
                    <UserCheck className="w-8 h-8 text-viktwa-navy/60 mb-2 stroke-[1.5]" />
                    <span className="text-[11px] uppercase tracking-wider text-viktwa-muted font-medium">
                      Désignation Statutaire
                    </span>
                    <span className="text-[10px] text-viktwa-muted/80 font-mono mt-0.5">
                      Validation Éthique Requise
                    </span>
                  </div>

                  <span className="font-mono text-xs text-viktwa-red font-semibold">
                    {role.code}
                  </span>
                  <h4 className="font-serif font-bold text-base text-viktwa-dark mt-1">
                    {role.title}
                  </h4>
                  <p className="text-xs text-viktwa-royal font-medium mt-0.5">{role.subtitle}</p>
                  <p className="text-xs text-viktwa-muted leading-relaxed mt-3">
                    {role.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-viktwa-border/70 flex items-center justify-between text-[11px] text-viktwa-muted">
                  <span>Mandat républicain</span>
                  <span className="font-mono">En exercice</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Territorial Decentralization: 10 Departments + Diaspora */}
        <div className="border border-viktwa-border bg-viktwa-surface p-8 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-viktwa-navy">
                <MapPin className="w-4 h-4 text-viktwa-red" />
                <span>Ancrage Territorial</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-viktwa-dark">
                Coordinations Départementales
              </h3>
              <p className="text-sm text-viktwa-muted leading-relaxed">
                VIKTWA s'organise directement sur le terrain. Chaque département dispose d'une
                coordination chargée de relayer les préoccupations des sections communales et
                d'animer les assises civiques locales.
              </p>
              <div className="p-4 bg-white border border-viktwa-border text-xs text-viktwa-dark space-y-1">
                <div className="flex items-center gap-2 font-semibold text-viktwa-navy">
                  <ShieldCheck className="w-4 h-4 text-viktwa-navy" />
                  <span>Coordination sélectionnée : {selectedDept}</span>
                </div>
                <p className="text-viktwa-muted">
                  Comités communaux en cours de structuration sous la supervision des délégations
                  départementales officielles.
                </p>
              </div>
            </div>

            {/* Department Buttons Grid */}
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-wider font-semibold text-viktwa-muted mb-3">
                Sélectionnez un département :
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {organizationStructure.departments.map((dept) => {
                  const isSelected = selectedDept === dept;
                  return (
                    <button
                      key={dept}
                      onClick={() => setSelectedDept(dept)}
                      className={`px-3 py-2.5 text-xs text-left transition-all border ${
                        isSelected
                          ? "bg-viktwa-navy text-white border-viktwa-navy font-semibold shadow-subtle"
                          : "bg-white text-viktwa-dark border-viktwa-border hover:border-viktwa-navy/50"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span>{dept}</span>
                        {isSelected && <span className="text-[10px]">✓</span>}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
