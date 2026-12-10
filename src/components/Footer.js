"use client";

import Image from "next/image";
import Link from "next/link";
import { navigationLinks, siteMetadata } from "../data/content";

function SolidIcon({ name, className }) {
  const common = {
    viewBox: "0 0 24 24",
    className,
    "aria-hidden": true,
    focusable: "false",
  };

  if (name === "phone") {
    return (
      <svg {...common}>
        <path fill="currentColor" d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.02-.24c1.12.37 2.33.56 3.57.56a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.24.19 2.45.56 3.57a1 1 0 0 1-.25 1.02l-2.19 2.2Z" />
      </svg>
    );
  }

  if (name === "mail") {
    return (
      <svg {...common}>
        <path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
        <path fill="#176341" d="m4 9 8 5 8-5v9H4z" />
      </svg>
    );
  }

  if (name === "location") {
    return (
      <svg {...common}>
        <path fill="currentColor" d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
        <circle cx="12" cy="10" r="1.5" fill="#176341" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path fill="currentColor" d="M5 5h6v2H7v10h10v-4h2v6H5zM13 3h8v8h-2V6.41l-8.29 8.3-1.42-1.42L17.59 5H13z" />
    </svg>
  );
}

export default function Footer({ onOpenSermentModal, onOpenJoinModal }) {
  return (
    <footer className="bg-viktwa-navy-dark text-white border-t-2 border-viktwa-red">
      {/* Upper Footer: Brand, Slogan, and Navigation Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand & Slogan Column (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3.5">
              <div className="relative w-14 h-14 bg-white/95 p-1 rounded-sm flex-shrink-0">
                <Image
                  src="/images/kapab-logo.png"
                  alt="Logo KAPAB"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <span className="font-serif font-bold text-2xl tracking-wider text-white">
                  KAPAB
                </span>
                <p className="text-xs uppercase tracking-wider text-white/70 font-medium">
                  Konbit ak Aksyon pou Ayiti Bèl
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="font-serif italic text-base text-white/90 font-medium">
                « {siteMetadata.tagline} »
              </p>
              <p className="text-xs text-white/60 leading-relaxed font-sans">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenSermentModal}
                className="text-xs font-semibold text-viktwa-red hover:text-white transition-colors underline underline-offset-4"
              >
                Consulter le Serment Patriotique →
              </button>
            </div>
          </div>

          {/* Navigation Column (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50 font-mono">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm">
              {navigationLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-white transition-colors block"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <button
                  onClick={onOpenJoinModal}
                  className="text-viktwa-red hover:underline text-sm font-medium mt-1 inline-block"
                >
                  Adhérer à KAPAB
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Column (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-widest text-white/50 font-mono">
              Contact
            </h4>
            <div className="space-y-3 text-xs text-white/80">
              <div className="flex items-center gap-2.5">
                <SolidIcon name="mail" className="w-4 h-4 text-viktwa-red flex-shrink-0" />
                <a
                  href={`mailto:${siteMetadata.contact.email}`}
                  className="hover:text-white hover:underline"
                >
                  {siteMetadata.contact.email}
                </a>
              </div>

            </div>

          </div>
        </div>
      </div>

      {/* Sub-Footer */}
      <div className="border-t border-white/10 bg-viktwa-navy-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-center text-center text-xs text-white/50">
          <p>© {new Date().getFullYear()} {siteMetadata.fullName}. Tous droits réservés.</p>

        </div>
      </div>
    </footer>
  );
}
