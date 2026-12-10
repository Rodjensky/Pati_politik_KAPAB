"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar, Clock, Newspaper, X } from "lucide-react";
import { newsArticles } from "../data/content";

export default function NewsSection({ onOpenSermentModal }) {
  const [selectedCategory, setSelectedCategory] = useState("Tous");
  const [activeArticleModal, setActiveArticleModal] = useState(null);

  const categories = [
    "Tous",
    "Déclaration Officielle",
    "Activités & Terrain",
    "Prises de Position",
    "Communiqué de Presse",
  ];

  const filteredArticles =
    selectedCategory === "Tous"
      ? newsArticles
      : newsArticles.filter((art) => art.category === selectedCategory);

  const featured = newsArticles.find((a) => a.featured) || newsArticles[0];
  const listArticles = filteredArticles.filter((a) => a.id !== featured.id);

  const handleArticleClick = (article) => {
    if (article.id === "communique-fondateur" && onOpenSermentModal) {
      onOpenSermentModal();
    } else {
      setActiveArticleModal(article);
    }
  };

  return (
    <section id="actualites" className="pt-28 sm:pt-32 pb-20 sm:pb-24 bg-white border-b border-viktwa-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-viktwa-border">
          <div>
            <div className="inline-flex items-center gap-2 mb-3">
              <span className="w-2.5 h-0.5 bg-viktwa-red" />
              <span className="text-xs uppercase tracking-widest font-semibold text-viktwa-navy">
                Presse & Publications
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-viktwa-dark editorial-title">
              Actualités & Déclarations
            </h2>
          </div>

          {/* Filter tabs */}
          <div className="mt-6 md:mt-0 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs px-3 py-1.5 transition-colors border ${
                  selectedCategory === cat
                    ? "bg-viktwa-navy text-white border-viktwa-navy font-medium"
                    : "bg-white text-viktwa-dark/70 border-viktwa-border hover:border-viktwa-dark"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Digital Newspaper Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Featured Article: Grand Format (Left Column, 7 cols) */}
          <article className="lg:col-span-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-viktwa-border pb-10 lg:pb-0 lg:pr-10">
            <div>
              <div className="relative w-full h-[320px] sm:h-[400px] mb-6 bg-viktwa-navy overflow-hidden">
                <Image
                  src={featured.image}
                  alt={featured.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover hover:scale-105 transition-transform duration-500 filter contrast-[1.05]"
                />
                <div className="absolute top-4 left-4 bg-viktwa-navy text-white text-[11px] uppercase tracking-wider font-semibold px-2.5 py-1">
                  À la Une
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs text-viktwa-muted mb-3 font-mono">
                <span className="text-viktwa-red font-semibold uppercase">
                  {featured.category}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {featured.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featured.readTime}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-viktwa-dark leading-snug hover:text-viktwa-navy transition-colors">
                <button
                  onClick={() => handleArticleClick(featured)}
                  className="text-left cursor-pointer hover:underline decoration-viktwa-navy/40"
                >
                  {featured.title}
                </button>
              </h3>

              <p className="mt-4 text-base text-viktwa-muted leading-relaxed font-normal">
                {featured.excerpt}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-viktwa-border/70 flex items-center justify-between">
              <button
                onClick={() => handleArticleClick(featured)}
                className="inline-flex items-center gap-2 text-xs uppercase font-bold tracking-wider text-viktwa-navy hover:text-viktwa-red transition-colors group"
              >
                <span>{featured.linkText}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              <span className="text-xs text-viktwa-muted font-mono">Secrétariat Général</span>
            </div>
          </article>

          {/* Secondary Editorial Column: Recent Publications (Right Column, 5 cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="divide-y divide-viktwa-border">
              {listArticles.slice(0, 3).map((art) => (
                <article key={art.id} className="py-6 first:pt-0 last:pb-0 space-y-2.5">
                  <div className="flex items-center gap-3 text-xs text-viktwa-muted font-mono">
                    <span className="text-viktwa-royal font-semibold uppercase">
                      {art.category}
                    </span>
                    <span>•</span>
                    <span>{art.date}</span>
                  </div>

                  <h4 className="font-serif text-lg font-bold text-viktwa-dark leading-snug hover:text-viktwa-navy transition-colors">
                    <button
                      onClick={() => handleArticleClick(art)}
                      className="text-left cursor-pointer hover:underline decoration-viktwa-border"
                    >
                      {art.title}
                    </button>
                  </h4>

                  <p className="text-xs sm:text-sm text-viktwa-muted leading-relaxed line-clamp-2">
                    {art.excerpt}
                  </p>

                  <div className="pt-1">
                    <button
                      onClick={() => handleArticleClick(art)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-viktwa-navy hover:text-viktwa-red transition-colors"
                    >
                      <span>Lire l'article</span>
                      <span>→</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Newsletter / Bulletin Alert */}
            <div className="border border-viktwa-border bg-viktwa-surface p-5 mt-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-viktwa-navy mb-1.5">
                <Newspaper className="w-4 h-4 text-viktwa-navy" />
                <span>Service d'Information Officiel</span>
              </div>
              <p className="text-xs text-viktwa-muted leading-relaxed">
                Les déclarations et résolutions de VIKTWA sont certifiées par le Secrétariat
                Général et publiées sur ce portail officiel.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Article Modal Preview */}
      {activeArticleModal && (
        <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 border border-viktwa-border shadow-2xl relative animate-fadeIn">
            <button
              onClick={() => setActiveArticleModal(null)}
              className="absolute top-5 right-5 p-2 text-viktwa-muted hover:text-viktwa-dark transition-colors"
              aria-label="Fermer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 text-xs font-mono text-viktwa-red mb-3 uppercase tracking-wider">
              <span>{activeArticleModal.category}</span>
              <span>•</span>
              <span className="text-viktwa-muted">{activeArticleModal.date}</span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-viktwa-dark mb-4 leading-snug">
              {activeArticleModal.title}
            </h3>

            <div className="border-y border-viktwa-border py-3 mb-6 text-xs text-viktwa-muted flex items-center justify-between font-mono">
              <span>Publication Officielle VIKTWA</span>
              <span>{activeArticleModal.readTime}</span>
            </div>

            <div className="prose prose-sm text-viktwa-dark/90 leading-relaxed space-y-4">
              <p className="text-base font-serif italic text-viktwa-royal">
                {activeArticleModal.excerpt}
              </p>
              <p>
                Le Groupement Politique VIKTWA réaffirme par ce communiqué sa volonté d'agir dans la
                plus grande transparence républicaine, en lien étroit avec les populations de tous
                les départements géographiques d'Haïti et les communautés de la diaspora.
              </p>
              <p>
                Toute prise de position engage le respect strict des principes énoncés dans le
                Serment Patriotique et les statuts organiques de notre mouvement.
              </p>
            </div>

            <div className="mt-8 pt-4 border-t border-viktwa-border flex justify-end">
              <button
                onClick={() => setActiveArticleModal(null)}
                className="px-5 py-2.5 bg-viktwa-navy text-white text-xs font-semibold uppercase tracking-wider hover:bg-viktwa-royal transition-colors"
              >
                Fermer la lecture
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
