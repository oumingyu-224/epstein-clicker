import { siteConfig } from "./site";

export const content = {
  header: {
    title: siteConfig.name,
    search: {
      placeholder: "Find your next favorite game...",
      ariaLabel: "Search games",
      buttonAriaLabel: "Search",
    },
    navigation: {
      links: [
        { text: "Play Now", href: "#game-section" },
        { text: "Leaderboard", href: "#other-games" },
        { text: "Upgrade Shop", href: "#features" },
        { text: "Game Lore", href: "#what-is" },
        { text: "Strategy Guide", href: "#how-to-play" },
        { text: "Support / FAQ", href: "#faq" },
      ]
    }
  },
  footer: {
    about: {
      title: "About",
      description: `Play ${siteConfig.name} - Ultimate Idle Tycoon Game right in your browser. No downloads required.`,
    },
    quickLinks: {
      title: "Quick Links",
      links: [
        { text: "Official Discord", href: "https://discord.gg/epsteinclicker" },
        { text: "Strategy Wiki", href: "https://wiki.epsteinclicker.dev" },
        { text: "Dev Blog", href: "https://blog.epsteinclicker.dev" },
        { text: "Open Source Repo", href: "https://github.com/epsteinclicker" },
        { text: "Community Mod Tools", href: "https://mods.epsteinclicker.dev" },
      ]
    },
    games: {  // 添加 games section
      title: "Games",
      links: [
        { text: "Epstein Clicker", href: "/" },
        { text: "Island Wealth Simulator", href: "/island-wealth-simulator" },
        { text: "Elite Tycoon: Secret Files", href: "/elite-tycoon-secret-files" },
        { text: "Prestige Clicker 2.0", href: "/prestige-clicker-2" },
      ]
    },
    social: {
      title: "Share",
      links: [
        {
          icon: "Facebook",
          href: `https://www.facebook.com/sharer.php?t=${encodeURIComponent(siteConfig.name)}&u=${encodeURIComponent(siteConfig.url)}`
        },
        {
          icon: "Twitter",
          href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(siteConfig.name)}&url=${encodeURIComponent(siteConfig.url)}&hashtags=${siteConfig.social.twitter},Games`
        }
      ]
    },
    legal: {
      title: "Legal",
      links: [
        { text: "About Us", href: "/about" },
        { text: "Contact Us", href: "/contact" },
        { text: "Privacy Policy", href: "/privacy-policy" },
        { text: "Terms of Service", href: "/terms-of-service" }
      ]
    },
    copyright: {
      text: "© {year} Epstein Clicker Project. All rights reserved.",
      subText: "All games on this platform are free to play and do not require downloads."
    }
  },
  rating: {
    title: "Rate Epstein Clicker",
    votes: "votes",
    initialRating: 4.9,
    initialVotes: 1500
  },
  gameSection: {
    title: "Epstein Clicker",
    game: {
      url: '/game/epsteinclicker/index.html',
      title: "epsteinclicker",
      externalUrl: '/game/epsteinclicker/index.html'
    }
  },
  otherGames: {
    title: "Trending Idle Games",
    cardLabels: {
      playButton: "Play Now",
    }
  },
  howToPlay: {
    title: "Epstein Clicker Online Guide - Master the Controls",
    description: "Start your journey with no setup required. Simply click the main \"Influence\" button to begin generating capital.\n\n" +
      "Left Click:Main interaction and capital generation.\n" +
      "Number Keys (1-5):Quick-buy upgrades for different asset tiers.\n" +
      "Space Bar:Activate \"Hyper-Click\" mode (when meter is full).\n" +
      "P Key:Open the Prestige Menuto view potential reset bonuses.\n" +
      "S Key:Cloud-save your progress (Auto-save enabled every 60s).\n" +
      "M Key:Toggle the immersive ambient soundtrack.\n\n" +
      "SEO Pro Tip:To maximize your Clicks Per Second (CPS), focus on the \"Network\" upgrades early in the game before pivoting to \"Island Assets\" for high passive income.",
    image: "/assets/epstein-clicker-howto.jpg",
    imageAlt: "Epstein Clicker Game Guide - Play Online Unblocked, Controls, Physics, and Strategy Tutorial"
  },
  whatIs: {
    title: "Everything about Epstein Clicker - The Best Unblocked Clicker Game 2026",
    description: "Epstein Clicker is a state-of-the-art browser-based incremental gameinspired by modern tycoon mechanics and satirical mystery. Developed for fans of *AdVenture Capitalist* and *Cookie Clicker*, this game challenges players to build an international empire from scratch.\n\n" +
      "The core gameplay focuses on Efficiency Optimization. Players must decide whether to spend resources on immediate click power or long-term automated assets. Using a sleek, responsive interface, users can play on both Desktop and Mobilewithout any downloads. The game is optimized for \"Unblocked\" access, making it a top choice for players looking for high-quality entertainment during breaks. The balance mechanics are fine-tuned to ensure that there are no \"dead zones\" in progression, keeping the gameplay loop addictive and fast-paced.",
    logo: {
      src: "/assets/img/android-chrome-512x512.png",
      alt: "Epstein Clicker - Free Online Unblocked Game Logo"
    }
  },
  faq: {
    title: "Frequently Asked Questions - Epstein Clicker Online Game",
    items: [
      {
        value: "is-unblocked",
        question: "Is Epstein Clicker unblocked?",
        answer: "Yes, it's a web-based game accessible on most networks."
      },
      {
        value: "save-progress",
        question: "How do I save my progress in Epstein Clicker?",
        answer: "The game uses local storage and cloud-sync to keep your save safe."
      },
      {
        value: "fastest-money",
        question: "What is the fastest way to get money?",
        answer: "Combine active clicking with the 'Multiplier' upgrades found in the Tier 2 shop."
      },
      {
        value: "mobile-play",
        question: "Can I play on mobile?",
        answer: "Yes, the game features a fully responsive touch-to-click interface."
      },
      {
        value: "game-ending",
        question: "Does the game have an ending?",
        answer: "It is an infinite incremental game with a deep prestige system."
      }
    ]
  },
  features: {
    title: "Revolutionary Features of Epstein Clicker - Play Free Online Game",
    items: [
      {
        title: "Advanced Exponential Growth Engine",
        description: "Epstein Clicker features a custom-built incremental economy enginethat simulates massive wealth accumulation. Unlike basic clickers, the game calculates Return on Investment (ROI)for every asset purchased. From initial manual clicks to automated billion-dollar networks, the physics of numbers ensures that your growth curves feel powerful and rewarding. The system handles massive digits (Octillion, Nonillion) with zero lag, providing a smooth browser-based simulation experience."
      },
      {
        title: "Multi-Tiered Asset Management System",
        description: "Master the art of the \"shadow economy\" with a stunt-like control over your investments. Players can navigate through various upgrade tiers:\n\n" +
          "Manual Taps:Increase your \"Influence Per Click\" (IPC).\n" +
          "Passive Assets:Automate your earnings with \"Influence Per Second\" (IPS).\n" +
          "Strategic Modifiers:Use special keys (Hotkeys 1-4) to trigger time-limited \"Boost Events\" like legal settlements or media blackout bonuses. This adds a layer of active strategyto the idle gameplay."
      },
      {
        title: "Immersive High-Stakes Tropical Environment",
        description: "The game visuals are centered around a high-definition tropical island dashboard. As you progress, the environment evolves—starting from a simple beach shack to a high-tech underground complex. The UI uses neon-lit elements and interactive map markers to create a sense of mystery and global reach."
      },
      {
        title: "Prestige System & Global Customization",
        description: "To ensure high replayability, Epstein Clicker includes a Prestige (Reset) System. Once you hit the wealth cap, you can \"Retire\" to gain Permanent Multipliers.\n\n" +
          "Unlockable Avatars:Change your business persona to gain unique buffs (e.g., +20% Automation Speed).\n" +
          "Custom Skins:Personalize your clicker button and dashboard background to fit your playstyle."
      }
    ]
  }
} as const;