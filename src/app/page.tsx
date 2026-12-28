import type { Metadata } from "next";
import AboutSection from "@/components/AboutSection";
import Achievements from "@/components/Achievements";
import Hero from "@/components/Hero";
import VisionMission from "@/components/VisionMission";
import WelcomeStrip from "@/components/WelcomeStrip";
import { home } from "@/content/pages";

export const metadata: Metadata = {
  title: { absolute: "Navitus Chemicals" },
  description: home.metaDescription,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <WelcomeStrip />
      <AboutSection />
      <VisionMission />
      <Achievements />
    </>
  );
}
