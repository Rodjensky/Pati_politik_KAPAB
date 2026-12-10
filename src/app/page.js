import FlagHeroBanner from "../components/FlagHeroBanner";
import EngagementSection from "../components/EngagementSection";

export const metadata = {
  title: "KAPAB",
  description: "KAPAB – Konbit ak Aksyon pou Ayiti Bèl.",
};

export default function Home() {
  return (
    <>
      <FlagHeroBanner />
      <EngagementSection />
    </>
  );
}
