"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteMetadata } from "../data/content";

export default function CoalitionSection() {
  return (
    <section id="coalition" className="pt-28 sm:pt-32 pb-16 sm:pb-20 bg-white border-b border-viktwa-border overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Headline, Slogan & Coalition Text */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3"
            >
              <h2 className="font-extrabold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-viktwa-dark uppercase leading-tight">
                L'espérance d'une nation debout.
              </h2>
              <p className="text-xl sm:text-2xl text-viktwa-royal italic font-semibold">
                « {siteMetadata.tagline} »
              </p>
            </motion.div>

            {/* Official Coalition Text from Photo 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="p-6 sm:p-7 border-l-4 border-viktwa-navy bg-viktwa-surface text-viktwa-dark shadow-subtle"
            >
              <p className="text-base sm:text-lg text-viktwa-dark leading-relaxed font-medium">
                « {siteMetadata.coalitionText} »
              </p>
            </motion.div>
          </div>

          {/* Right Column: Transparent Haitian Flag V-Hand Photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex items-center justify-center relative py-4"
          >
            <div className="relative w-full max-w-[400px] sm:max-w-[440px] aspect-square flex items-center justify-center">
              <Image
                src="/images/viktwa-haiti-v-hand-transparent.png"
                alt="Symbole de la Victoire Républicaine - Main aux couleurs d'Haïti"
                fill
                sizes="(max-width: 768px) 90vw, 440px"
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
