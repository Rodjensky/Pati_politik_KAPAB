"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const sceneStyle = {
  backgroundImage: "url('/images/kapab-background.png')",
  backgroundSize: "100% auto",
  backgroundPosition: "left top",
};

export default function FlagHeroBanner() {
  return (
    <section id="hero" className="relative w-full overflow-hidden bg-white">
      {/* Mobile and tablet: keep the title on the flag's clear white area. */}
      <div className="relative aspect-[1.8/1] min-h-[320px] max-h-[480px] w-full overflow-hidden bg-white lg:hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[55%] bg-no-repeat bg-left-bottom opacity-60"
          style={{
            backgroundImage: "url('/images/kapab-background.png')",
            backgroundSize: "auto 160%",
          }}
        />
        <Image
          src="/images/drapo-ayisyen-sou-twal-swa.png"
          alt="Drapeau haïtien en tissu"
          fill
          sizes="100vw"
          className="object-contain object-right-bottom scale-[1.06] origin-bottom-left mix-blend-multiply"
          priority
          unoptimized
        />
        <div className="absolute inset-y-0 left-0 z-10 flex w-[58%] items-end px-5 pb-10 sm:px-8 sm:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-sm"
          >
            <h1 className="text-4xl font-black uppercase leading-none tracking-tight text-viktwa-navy sm:text-5xl">
              KAPAB
            </h1>
            <p className="mt-3 text-base font-bold leading-snug tracking-wide text-viktwa-navy sm:text-xl">
              Konbit ak Aksyon pou Ayiti Bèl
            </p>
          </motion.div>
        </div>
      </div>

      {/* Desktop composition remains a full-width flag banner. */}
      <div className="hidden pt-24 lg:block">
        <div
          className="relative aspect-[1926/816] min-h-[320px] max-h-[640px] w-full overflow-hidden bg-white bg-no-repeat bg-left"
          style={sceneStyle}
        >
          <Image
            src="/images/drapo-ayisyen-sou-twal-swa.png"
            alt="Drapeau haïtien en tissu"
            fill
            sizes="100vw"
            className="object-cover object-right-bottom mix-blend-multiply"
            priority
            unoptimized
          />
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center px-12 md:px-16 lg:px-20 xl:px-32">
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-xl space-y-2 text-left"
            >
              <h1 className="text-5xl font-black uppercase leading-none tracking-tight text-viktwa-navy md:text-6xl lg:text-7xl">
                KAPAB
              </h1>
              <p className="mt-1.5 text-2xl font-bold leading-tight tracking-wide text-viktwa-navy md:text-3xl lg:text-4xl">
                Konbit ak Aksyon pou Ayiti Bèl
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
