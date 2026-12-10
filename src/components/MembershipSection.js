"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, X } from "lucide-react";
import { organizationStructure } from "../data/content";

export default function MembershipSection({ isModalOpen, setIsModalOpen, onOpenSermentModal, showCallToAction = true, showTopBorder = true, actionsEnabled = true }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "Ouest",
    commune: "",
    interest: "Gouvernance & Réformes",
    agreeOath: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.agreeOath) {
      alert("Veuillez certifier votre accord avec les principes du Serment Patriotique.");
      return;
    }
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setIsModalOpen(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      department: "Ouest",
      commune: "",
      interest: "Gouvernance & Réformes",
      agreeOath: false,
    });
  };

  return (
    <>
      {showCallToAction && (
      <section id="adhesion" className={`py-14 sm:py-16 lg:py-20 bg-white ${showTopBorder ? "border-t-2 border-viktwa-red" : ""}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Title & Text (Clean, no decorations) */}
            <div className="lg:col-span-8 space-y-4 text-left">
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl text-viktwa-dark tracking-tight leading-tight">
                Rejoindre le mouvement KAPAB
              </h2>

              <p className="text-base sm:text-lg text-viktwa-muted leading-relaxed max-w-2xl font-normal">
                Le redressement national est l'affaire de chaque Haïtienne et de chaque Haïtien.
                Que vous résidiez dans nos communes, sections rurales ou au sein de la diaspora,
                apportez vos compétences et votre énergie à la construction de la victoire
                collective.
              </p>
            </div>

            {/* Right Column: Actions */}
            <div className="lg:col-span-4 flex flex-col gap-3 justify-center">
              <button
                onClick={actionsEnabled ? () => setIsModalOpen(true) : undefined}
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-viktwa-navy text-white text-xs font-semibold uppercase tracking-wider hover:bg-viktwa-royal transition-all duration-200 shadow-subtle group"
              >
                <span>Formulaire d'adhésion</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={actionsEnabled ? onOpenSermentModal : undefined}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 text-xs font-semibold text-viktwa-muted hover:text-viktwa-navy transition-colors border border-viktwa-border hover:border-viktwa-navy/50 bg-white"
              >
                <span>Consulter le Serment avant d'adhérer</span>
              </button>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Adhesion Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 border border-viktwa-border shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 p-2 text-viktwa-muted hover:text-viktwa-dark transition-colors"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <div>
                <div className="border-b border-viktwa-border pb-4 mb-6">
                  <span className="text-xs uppercase tracking-widest text-viktwa-red font-semibold font-mono">
                    Enregistrement des Adhérents
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-viktwa-dark mt-1">
                    Demande d'Adhésion Civique
                  </h3>
                  <p className="text-xs text-viktwa-muted mt-1">
                    Vos données sont confidentielles et utilisées exclusivement pour la
                    coordination républicaine de VIKTWA.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-viktwa-dark mb-1">
                      Nom et Prénom *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Ex : Marie-Claire Dessalines"
                      className="w-full px-3.5 py-2.5 text-sm border border-viktwa-border focus:border-viktwa-navy focus:outline-none bg-viktwa-surface/40"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-viktwa-dark mb-1">
                        Adresse Électronique *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="citoyen@exemple.ht"
                        className="w-full px-3.5 py-2.5 text-sm border border-viktwa-border focus:border-viktwa-navy focus:outline-none bg-viktwa-surface/40"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-viktwa-dark mb-1">
                        Téléphone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+509 ..."
                        className="w-full px-3.5 py-2.5 text-sm border border-viktwa-border focus:border-viktwa-navy focus:outline-none bg-viktwa-surface/40"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-viktwa-dark mb-1">
                        Département d'ancrage *
                      </label>
                      <select
                        value={formData.department}
                        onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm border border-viktwa-border focus:border-viktwa-navy focus:outline-none bg-white"
                      >
                        {organizationStructure.departments.map((d) => (
                          <option key={d} value={d}>
                            {d}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-viktwa-dark mb-1">
                        Commune de résidence *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.commune}
                        onChange={(e) => setFormData({ ...formData, commune: e.target.value })}
                        placeholder="Ex : Cap-Haïtien, Port-de-Paix..."
                        className="w-full px-3.5 py-2.5 text-sm border border-viktwa-border focus:border-viktwa-navy focus:outline-none bg-viktwa-surface/40"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-viktwa-dark mb-1">
                      Domaine d'implication prioritaire
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm border border-viktwa-border focus:border-viktwa-navy focus:outline-none bg-white"
                    >
                      <option value="Gouvernance & Réformes">Gouvernance & Réformes Institutionnelles</option>
                      <option value="Sécurité & Souveraineté">Sécurité & Souveraineté</option>
                      <option value="Éducation & Jeunesse">Éducation & Formation des Jeunes</option>
                      <option value="Agriculture & Économie">Agriculture & Souveraineté Alimentaire</option>
                      <option value="Santé Publique">Santé Publique & Affaires Sociales</option>
                      <option value="Décentralisation & Infrastructures">Décentralisation & Infrastructures</option>
                      <option value="Mobilisation Diaspora">Mobilisation & Rayonnement Diaspora</option>
                    </select>
                  </div>

                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={formData.agreeOath}
                        onChange={(e) => setFormData({ ...formData, agreeOath: e.target.checked })}
                        className="mt-1 h-4 w-4 text-viktwa-navy border-viktwa-border focus:ring-viktwa-navy"
                      />
                      <span className="text-xs text-viktwa-muted leading-relaxed">
                        Je déclare sur l'honneur souscrire sans réserve aux principes républicains et
                        moraux fixés par le{" "}
                        <button
                          type="button"
                          onClick={onOpenSermentModal}
                          className="text-viktwa-navy font-semibold underline underline-offset-2"
                        >
                          Serment Patriotique du Groupement Politique VIKTWA
                        </button>
                        .
                      </span>
                    </label>
                  </div>

                  <div className="pt-4 border-t border-viktwa-border flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(false)}
                      className="px-4 py-2.5 text-xs text-viktwa-muted hover:text-viktwa-dark font-medium"
                    >
                      Annuler
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-viktwa-navy text-white text-xs font-semibold uppercase tracking-wider hover:bg-viktwa-royal transition-colors"
                    >
                      Soumettre mon adhésion
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="text-center py-8 space-y-4">
                <div className="w-12 h-12 bg-viktwa-navy text-white flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-viktwa-dark">
                  Engagement Transmis
                </h3>
                <p className="text-sm text-viktwa-muted max-w-md mx-auto leading-relaxed">
                  Merci citoyen(ne) <strong className="text-viktwa-dark">{formData.name}</strong>.
                  Votre demande a bien été enregistrée pour la coordination de{" "}
                  <strong className="text-viktwa-dark">{formData.department}</strong> ({formData.commune}).
                  Un responsable communal prendra contact avec vous.
                </p>
                <div className="pt-4">
                  <button
                    onClick={resetForm}
                    className="px-6 py-2.5 bg-viktwa-navy text-white text-xs font-semibold uppercase tracking-wider hover:bg-viktwa-royal transition-colors"
                  >
                    Retour au portail
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
