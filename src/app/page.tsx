import { Metadata } from "next";
import Hero from "@/components/home/Hero";
import MissionStrip from "@/components/home/MissionStrip";
import ImpactNumbers from "@/components/home/ImpactNumbers";
import WhatWeDo from "@/components/home/WhatWeDo";
import EmotionalAnchor from "@/components/home/EmotionalAnchor";
import NeedsAppeal from "@/components/home/NeedsAppeal";

export const metadata: Metadata = {
  title: "Khanyisa Disability Center — Giving Hands in Need",
  description:
    "Empowering persons with disabilities in Nellmapius and Mamelodi, Pretoria through home-based care, skills training, and community outreach.",
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <MissionStrip />
      <ImpactNumbers />
      <WhatWeDo />
      <EmotionalAnchor />
      <NeedsAppeal />
    </main>
  );
}
