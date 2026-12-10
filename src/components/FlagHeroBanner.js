"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function FlagHeroBanner() {
  return (
    <section
      id="hero"
      className="relative w-full pt-20 lg:pt-24 bg-white overflow-hidden"
    >
      {/* Edge-to-edge Full Width Banner (Plein écran / Largeur 100%) */}
      <div
        className="relative w-full aspect-[4/3] sm:aspect-video lg:aspect-[1926/816] min-h-[320px] max-h-[640px] overflow-hidden bg-no-repeat bg-left bg-white"
        style={{
          backgroundImage: "url('/images/kapab-background.png')",
          backgroundSize: "100% auto",
          backgroundPosition: "left top",
        }}
      >
        <Image
          src="/images/drapo-ayisyen-sou-twal-swa.png"
          alt="Drapeau d Haiti - KAPAB"
          fill
          sizes="100vw"
          className="object-cover object-right-bottom mix-blend-multiply"
          priority
          unoptimized
        />

        {/* Left-Aligned Text in Bold Black (Texte à gauche en noir) */}
        <div className="absolute inset-y-0 left-0 flex items-center justify-start px-6 sm:px-12 md:px-16 lg:px-24 xl:px-32 z-10 pointer-events-none">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-left max-w-xl space-y-2 pointer-events-auto"
          >
            <h1 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl tracking-tight text-viktwa-navy uppercase leading-none">
              KAPAB
            </h1>
            <p className="font-sans font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl text-viktwa-navy tracking-wide leading-tight mt-1.5">
              Konbit ak Aksyon pou Ayiti Bèl
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
