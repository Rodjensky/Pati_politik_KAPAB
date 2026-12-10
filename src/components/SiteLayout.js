"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";
import MembershipSection from "./MembershipSection";
import Footer from "./Footer";
import SermentModal from "./SermentModal";

export default function SiteLayout({ children }) {
  const pathname = usePathname();
  const [isSermentModalOpen, setIsSermentModalOpen] = useState(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans">
      {/* 1. Header Navigation - Always on top */}
      <Navbar
        onOpenJoinModal={pathname === "/actualites" ? undefined : () => setIsJoinModalOpen(true)}
        hideJoinAction={pathname === "/vision"}
      />

      {/* 2. Main Page Content */}
      <main className="flex-grow flex flex-col">
        {children}
      </main>

      {/* 3. Pre-Footer Call to Action Banner (Présent en bas de toutes les pages avant le footer) */}
      <MembershipSection
        isModalOpen={isJoinModalOpen}
        setIsModalOpen={setIsJoinModalOpen}
        onOpenSermentModal={() => setIsSermentModalOpen(true)}
        showCallToAction
        showTopBorder={pathname !== "/a-propos" && pathname !== "/vision" && pathname !== "/actualites"}
        actionsEnabled={pathname !== "/actualites"}
      />

      <Footer
        onOpenSermentModal={() => setIsSermentModalOpen(true)}
        onOpenJoinModal={() => setIsJoinModalOpen(true)}
      />

      {/* 4. Footer - TOUJOURS EN DERNIÈRE POSITION SUR TOUTES LES PAGES */}
      {/* Modal Serment Patriotique */}
      <SermentModal
        isOpen={isSermentModalOpen}
        onClose={() => setIsSermentModalOpen(false)}
      />
    </div>
  );
}
