import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Lucky 6 Game Namibia – Play Online with Betwin",
  description:
    "Explore Lucky 6 Game Namibia with Betwin. Learn how to play, understand game rules, numbers, colours, betting options and results.",
  keywords: [
    "Lucky 6 Game Namibia",
    "Lucky 6 Online Namibia",
    "Lucky 6 Game Rules Namibia",
    "How to Play Lucky 6 Namibia",
    "Lucky 6 Results Namibia",
    "Lucky 6 Betting Options",
    "Online Games Namibia",
  ],
  alternates: { canonical: "/lucky6-game-namibia" },
};

import { Lucky6OverviewSections } from "@/components/lucky6/Lucky6OverviewSections";
import { Lucky6AccountSections } from "@/components/lucky6/Lucky6AccountSections";

export default function Lucky6GameNamibiaPage() {
  return (
    <>
      <Lucky6OverviewSections />
      <Lucky6AccountSections />
    </>
  );
}
