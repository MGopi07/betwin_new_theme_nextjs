import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Play Bingo Games Online in Namibia | Betwin",
  description:
    "Play Bingo Games Online in Namibia with Betwin. Enjoy exciting bingo games, simple gameplay, and a smooth online experience across your preferred devices.",
  keywords: [
    "Bingo Games Online in Namibia",
    "Play Bingo Online Namibia",
    "Real Money Bingo Namibia",
    "Online Bingo Namibia",
    "Best Bingo Games Namibia",
  ],
  alternates: { canonical: "/bingo-games-namibia" },
};

import { BingoOverviewSections } from "@/components/bingo/BingoOverviewSections";
import { BingoPlaySections } from "@/components/bingo/BingoPlaySections";
import { BingoGuideSections } from "@/components/bingo/BingoGuideSections";

export default function BingoGamesNamibiaPage() {
  return (
    <>
      <BingoOverviewSections />
      <BingoPlaySections />
      <BingoGuideSections />
    </>
  );
}
