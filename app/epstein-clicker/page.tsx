import { GamePageTemplate } from "@/components/templates/GamePageTemplate";
import { epsteinClickerContent } from "./content";

export async function generateMetadata() {
  return {
    title: "Epstein Clicker | Play Free Unblocked Idle Game 2026",
    description: "Play Epstein Clicker - the ultimate idle tycoon game! Build your empire, manage assets, and dominate the global economy. Free browser-based incremental game with no downloads.",
    keywords: ["epstein clicker", "idle game", "clicker game", "unblocked games", "incremental game", "tycoon game", "browser games", "free games", "online games", "prestige system"],
    openGraph: {
      title: "Epstein Clicker | Ultimate Idle Tycoon Game",
      description: "Master the shadow economy in this advanced incremental game. Features ROI-based upgrades, prestige system, and tropical island theme.",
      type: "website",
      url: "https://epsteinclicker.dev/",
    },
  };
}

export default function EpsteinClickerPage() {
  const gameConfig = {
    title: "Epstein Clicker",
    description: "Play Epstein Clicker - the ultimate idle tycoon game! Build your empire, manage assets, and dominate the global economy. Free browser-based incremental game with no downloads.",
    content: epsteinClickerContent,
  };

  return <GamePageTemplate gameConfig={gameConfig} />;
}