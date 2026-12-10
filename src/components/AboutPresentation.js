"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutPresentation() {
  return (
    <section className="relative isolate overflow-hidden bg-white pt-28 sm:pt-32 pb-16 sm:pb-20">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative mx-auto w-full max-w-[460px] aspect-square">
            <motion.div
              className="absolute inset-0"
              initial={{ opacity: 0, x: "clamp(0px, 25vw, 20rem)", y: 16, scale: 0.92 }}
              whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <Image
                src="/images/kapab-logo.png"
                alt="Logo officiel KAPAB"
                fill
                sizes="(max-width: 768px) 90vw, 460px"
                className="object-contain"
                priority
              />
            </motion.div>
          </div>

          <motion.div
            className="max-w-2xl lg:pl-2"
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-viktwa-royal">
              Présentation
            </p>
            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-viktwa-dark">
              KAPAB
            </h1>
            <div className="mt-6 space-y-4 text-base sm:text-lg leading-relaxed text-viktwa-muted">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor
                incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud
                exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu
                fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa
                qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
