import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Play Slot Games Online in Namibia | Betwin",
  description:
    "Play Slots Online in Namibia with Betwin and explore exciting casino slot games, flexible stakes, real-money gameplay, and seamless access on mobile and desktop.",
  keywords: [
    "Slot Games Namibia",
    "Play Slots Online in Namibia",
    "Real Money Slot Games in Namibia",
    "Online Casino Slots Namibia",
    "Best Online Slot Games in Namibia",
  ],
  alternates: { canonical: "/slot-games-namibia" },
};

import { SlotsOverviewSections } from "@/components/slots/SlotsOverviewSections";
import { SlotsGuideSections } from "@/components/slots/SlotsGuideSections";

export default function SlotGamesNamibiaPage() {
  return (
    <>
      <SlotsOverviewSections />
      <SlotsGuideSections />
    </>
  );
}
