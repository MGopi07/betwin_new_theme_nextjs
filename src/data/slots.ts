import type { IconName } from "@/data/site";

export const slotCategories = [
  {
    title: "Classic Slots",
    desc: "Simple reel-based games with familiar fruits, bars, and straightforward payouts.",
    img: "/images/populargames/4.webp",
    badge: "Classic",
  },
  {
    title: "Video Slots",
    desc: "Modern multi-payline slots with rich visuals, free spins, and dynamic bonus rounds.",
    img: "/images/populargames/gates-of-olympus.webp",
    badge: "Hot",
  },
  {
    title: "Jackpot Slots",
    desc: "Games with escalating progressive jackpots where every spin can hit mega payouts.",
    img: "/images/home-games/2.png",
    badge: "Jackpot",
  },
  {
    title: "3D Themed Slots",
    desc: "Cinematic storylines, mythology, and adventure themes brought to life in full 3D.",
    img: "/images/populargames/casino-games.webp",
    badge: "3D Visuals",
  },
  {
    title: "Feature-Rich Slots",
    desc: "Packed with expanding wilds, scatter multipliers, cascading reels, and pick-and-win bonus games.",
    img: "/images/populargames/3.webp",
    badge: "Multipliers",
  },
];

interface WhyChooseItem {
  icon: IconName;
  title: string;
  desc: string;
}

export const whyChooseCards: WhyChooseItem[] = [
  {
    icon: "cherry",
    title: "Wide Selection",
    desc: "Wide selection of available slot games across classic, video, and themed categories.",
  },
  {
    icon: "smartphone",
    title: "Mobile Access",
    desc: "Desktop and compatible mobile access directly from your browser with zero installs.",
  },
  {
    icon: "diamond",
    title: "Stake Options",
    desc: "Various stake options on selected games catering to casual spins and high rollers alike.",
  },
  {
    icon: "wallet",
    title: "Convenient Banking",
    desc: "Convenient deposit and withdrawal options supported by trusted local transaction methods.",
  },
  {
    icon: "headset",
    title: "Customer Support",
    desc: "Account and customer support available around the clock to assist your gaming queries.",
  },
  {
    icon: "shield-check",
    title: "Secure Management",
    desc: "Secure account and payment management using state-of-the-art encryption protocols.",
  },
];

export const howToSteps = [
  {
    step: "01",
    title: "Create Your Account",
    desc: "Register for an account through the official Betwin platform by submitting your details.",
  },
  {
    step: "02",
    title: "Account Verification",
    desc: "Complete any required verification checks to ensure secure account access and swift withdrawals.",
  },
  {
    step: "03",
    title: "Open Slots Section",
    desc: "Navigate to the slots category in the Betwin games lobby to view all available titles.",
  },
  {
    step: "04",
    title: "Select a Slot Game",
    desc: "Choose an online slot game based on your preferred style, volatility, and visual theme.",
  },
  {
    step: "05",
    title: "Choose Your Stake",
    desc: "Review the game's betting limits and select an affordable stake amount before spinning.",
  },
  {
    step: "06",
    title: "Start Playing",
    desc: "Spin the reels, track interactive bonus rounds, and review your balance following each outcome.",
  },
];

interface ChoosingCriteriaItem {
  title: string;
  desc: string;
  icon: IconName;
  badge?: string;
}

export const choosingCriteria: ChoosingCriteriaItem[] = [
  {
    title: "Game Theme",
    desc: "Slot games come in different styles such as fruit machines, adventure stories, fantasy worlds, and ancient civilizations.",
    icon: "cherry",
  },
  {
    title: "Stake Range",
    desc: "Different slots have different minimum and maximum betting limits. Look for games that fit your playing budget.",
    icon: "wallet",
  },
  {
    title: "Reels & Paylines",
    desc: "Some games feature a traditional 3-reel layout, while others have 5 or more reels with multiple paylines or ways to win.",
    icon: "layout-grid",
  },
  {
    title: "RTP Rating",
    desc: "The RTP percentage shows theoretical return over many spins. Higher RTP games offer better long-term theoretical value.",
    icon: "badge-check",
    badge: "96%+ Rec",
  },
  {
    title: "Volatility",
    desc: "Low-volatility slots provide frequent smaller payouts, while high-volatility slots offer less frequent but larger potential returns.",
    icon: "zap",
  },
  {
    title: "Bonus Features",
    desc: "Many online slots include special features such as free spin rounds, wild substitutions, scatter payouts, and interactive bonus rounds.",
    icon: "gift",
  },
  {
    title: "Jackpot Availability",
    desc: "Fixed and progressive jackpots offer escalating prize pools that award special payouts on designated winning combinations.",
    icon: "crown",
    badge: "Mega Jackpots",
  },
  {
    title: "Demo & Practice Mode",
    desc: "Test games in free demo mode first to understand reel mechanics, paylines, and bonus triggers before wagering real funds.",
    icon: "gamepad-2",
  },
];

export const depositSteps = [
  "Log in to your Betwin account.",
  "Open the deposit or payment section.",
  "Select an available payment method.",
  "Enter the amount you wish to deposit.",
  "Follow the instructions to complete the payment.",
  "Confirm that the funds appear in your account balance before playing.",
];

export const withdrawSteps = [
  "Log in to your Betwin account.",
  "Open the withdrawal section.",
  "Select an available withdrawal method.",
  "Enter the amount you wish to withdraw.",
  "Submit the withdrawal request.",
  "Allow time for payment processing based on the selected method.",
];

interface SupportTopic {
  icon: IconName;
  title: string;
  desc: string;
}

export const supportTopics: SupportTopic[] = [
  {
    icon: "user-plus",
    title: "Account Registration",
    desc: "Fast sign-up & profile setup",
  },
  {
    icon: "key-round",
    title: "Login Problems",
    desc: "Password reset & secure access",
  },
  {
    icon: "badge-check",
    title: "Account Verification",
    desc: "KYC approvals & document checks",
  },
  {
    icon: "wallet",
    title: "Deposits & Withdrawals",
    desc: "Speedy transactions & status",
  },
  {
    icon: "gamepad-2",
    title: "Slot-Related Queries",
    desc: "Game mechanics, RTP & paytables",
  },
  {
    icon: "circle-help",
    title: "Technical Issues",
    desc: "Browser, device & app troubleshooting",
  },
  {
    icon: "gift",
    title: "Bonuses & Offers",
    desc: "Promotions & free spins claims",
  },
  {
    icon: "headset",
    title: "General Account Support",
    desc: "Dedicated 24/7 Namibian care",
  },
];

export const slotFaqs = [
  {
    q: "What are Slot Games Namibia?",
    a: "Slot Games Namibia refers to online slot games available to players in Namibia through eligible online gaming platforms. These games can include classic slots, video slots, themed slots, jackpot games, and feature-rich formats.",
  },
  {
    q: "Can I Play Slots Online in Namibia?",
    a: "Yes. Eligible users can Play Slots Online in Namibia through Betwin, subject to account requirements, platform availability, and applicable terms.",
  },
  {
    q: "Can I play Real Money Slot Games in Namibia?",
    a: "Eligible Betwin users can play Real Money Slot Games in Namibia using real funds through their registered account. Players should review the applicable deposit, withdrawal, and account requirements before playing.",
  },
  {
    q: "What types of slot games are available?",
    a: "Betwin may offer Classic Slots, Video Slots, Jackpot Slots, Themed Slots, and feature-rich games. The available selection can change depending on the games currently offered on the platform.",
  },
  {
    q: "Can I play Online Casino Slots on mobile?",
    a: "Yes. Compatible Online Casino Slots Namibia can be accessed through supported smartphones and tablets using the official Betwin website.",
  },
  {
    q: "How do I choose a slot game?",
    a: "Consider the game's theme, stake range, reels, paylines, RTP, volatility, bonus features, and jackpot options before selecting a slot.",
  },
  {
    q: "How do I deposit money for slot games?",
    a: "Log in to your Betwin account, open the deposit section, select an available payment method, enter your preferred amount, and follow the displayed instructions.",
  },
  {
    q: "How do I withdraw my winnings?",
    a: "Open the withdrawal section of your Betwin account, select an available withdrawal method, enter the amount, and complete any required verification. Processing times depend on the payment method and platform requirements.",
  },
  {
    q: "Are slot game winnings guaranteed?",
    a: "No. Slot outcomes are based on chance, so winnings are never guaranteed. Players should play responsibly and only use funds they can afford to lose.",
  },
  {
    q: "Can I play slots for free?",
    a: "The availability of free-play or demo versions depends on the individual game and what Betwin currently offers. Check the available game options on the platform.",
  },
  {
    q: "How can I contact Betwin customer support?",
    a: "Betwin provides support options for account, payment, technical, and gaming-related queries. Use the official support channels available on the Betwin platform for assistance.",
  },
];
