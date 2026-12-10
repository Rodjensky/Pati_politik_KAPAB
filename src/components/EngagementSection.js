"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function EngagementSection() {
  return (
    <section
      id="engagement"
      className="relative py-12 sm:py-14 lg:py-16 bg-viktwa-navy text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Leader Portrait Photo */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col items-center justify-center"
          >
            <div className="relative w-full max-w-xs sm:max-w-sm lg:max-w-[26rem] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-white/20 bg-viktwa-navy-dark">
              <Image
                src="/images/kapab-leader.png"
                alt="Portrait du dirigeant de KAPAB"
                fill
                sizes="(max-width: 768px) 85vw, (max-width: 1024px) 40vw, 360px"
                className="object-cover object-top"
                priority
              />
            </div>
            <p className="mt-3 text-sm sm:text-base font-semibold text-white/90 tracking-wider text-center uppercase">
              PDG du parti
            </p>
          </motion.div>

          {/* Right Column: Clean, centered, sober, white text (centré, aucune trace ni ligne) */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-center justify-center text-center space-y-3 sm:space-y-3.5 max-w-2xl mx-auto lg:mx-0 w-full"
          >
            <p className="text-sm sm:text-base leading-relaxed text-white/90">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>

            {/* Signature & Closing Acclamation - Centered without horizontal line trace */}
            <div className="pt-2 space-y-1">
              <h3 className="font-extrabold text-xl sm:text-2xl tracking-tight text-white uppercase">
                KAPAB
              </h3>
              <p className="font-semibold text-sm sm:text-base text-white/95">
                Konbit ak Aksyon pou Ayiti Bèl
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
