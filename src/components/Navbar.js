"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowRight } from "lucide-react";
import { navigationLinks } from "../data/content";

export default function Navbar({ onOpenJoinModal, hideJoinAction = false }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white">
      {/* Top Tier: Logo on Left, "Rejoindre" Button on Right - Sleek & Compact */}
      <div className="py-1 sm:py-1.5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo KAPAB */}
          <Link
            href="/"
            className="flex items-center group focus:outline-none"
            aria-label="KAPAB Accueil"
          >
            <div className="relative h-10 w-10 sm:h-12 sm:w-12 md:h-14 md:w-14 flex-shrink-0 transition-transform duration-200 group-hover:scale-105">
              <Image
                src="/images/kapab-logo.png"
                alt="Logo KAPAB"
                fill
                sizes="(max-width: 768px) 56px, 64px"
                className="object-contain"
                priority
              />
            </div>
          </Link>

          <nav className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-8 px-4">
            {navigationLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname?.startsWith(link.href + "/");

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`whitespace-nowrap text-xs sm:text-[13px] transition-colors duration-200 ${
                    isActive
                      ? "text-viktwa-navy font-bold"
                      : "text-viktwa-dark/70 hover:text-viktwa-navy font-medium"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: ONLY "Rejoindre" pill button */}
          <div className="flex items-center gap-3">
            {!hideJoinAction && (
              <button
                onClick={onOpenJoinModal}
                className="inline-flex items-center gap-2 px-4 py-1.5 sm:px-5 sm:py-2 rounded-none text-xs font-semibold uppercase tracking-wider text-white bg-viktwa-navy hover:bg-viktwa-royal transition-all duration-200 shadow-subtle focus:outline-none"
              >
                <span>Rejoindre</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Mobile menu button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-viktwa-navy hover:bg-viktwa-gray rounded-sm focus:outline-none focus:ring-2 focus:ring-viktwa-navy/20"
              aria-label={mobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5 text-viktwa-navy" />
              ) : (
                <Menu className="w-5 h-5 text-viktwa-navy" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain bg-white border-t border-viktwa-border px-4 pt-3 pb-6 space-y-4 shadow-dropdown animate-fadeIn">
          <p className="text-xs uppercase tracking-widest text-viktwa-muted font-medium border-b border-viktwa-border/50 pb-2">
            Navigation institutionnelle
          </p>

          <nav className="flex flex-col space-y-1">
            {navigationLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href || pathname?.startsWith(link.href + "/");

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 text-sm rounded-sm transition-colors flex items-center justify-between ${
                    isActive
                      ? "text-viktwa-navy font-bold bg-viktwa-gray/60"
                      : "text-viktwa-dark/80 hover:text-viktwa-navy hover:bg-viktwa-gray/40 font-medium"
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="text-xs text-viktwa-muted font-mono">→</span>
                </Link>
              );
            })}
          </nav>

          {!hideJoinAction && <div className="pt-2 border-t border-viktwa-border/50">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenJoinModal) onOpenJoinModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-viktwa-navy text-white hover:bg-viktwa-royal transition-colors"
            >
              <span>Rejoindre le mouvement</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>}
        </div>
      )}
    </header>
  );
}
