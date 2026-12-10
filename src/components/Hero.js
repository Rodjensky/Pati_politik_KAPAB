"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteMetadata } from "../data/content";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[85vh] flex flex-col justify-center pt-36 sm:pt-40 lg:pt-48 pb-16 overflow-hidden bg-white border-b border-viktwa-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Pure Editorial Headline & Official Coalition Statement */}
          <div className="lg:col-span-7 space-y-8 text-left">
            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-4"
            >
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-viktwa-dark editorial-title">
                L'espérance d'une nation debout.
              </h1>
              <p className="text-2xl sm:text-3xl font-serif text-viktwa-royal italic font-medium">
                « {siteMetadata.tagline} »
              </p>
            </motion.div>

            {/* Authentic Coalition Text from Photo 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-7 border-l-4 border-viktwa-navy bg-viktwa-surface text-viktwa-dark shadow-subtle"
            >
              <p className="text-lg sm:text-xl text-viktwa-dark leading-relaxed font-serif font-medium">
                « {siteMetadata.coalitionText} »
              </p>
            </motion.div>
          </div>

          {/* Right Column: Clean Transparent PNG Photo (No box, no cards, no overlays) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center relative py-4"
          >
            <div className="relative w-full max-w-[440px] sm:max-w-[480px] aspect-square flex items-center justify-center">
              <Image
                src="/images/viktwa-haiti-v-hand-transparent.png"
                alt="Symbole de la Victoire Républicaine - Main aux couleurs d'Haïti"
                fill
                sizes="(max-width: 768px) 90vw, 480px"
                className="object-contain filter drop-shadow-lg"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
