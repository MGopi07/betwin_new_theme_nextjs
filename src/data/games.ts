import type { IconName } from "./site";

export interface GameItem {
  id: string;
  title: string;
  art: "slots" | "sports" | "live" | "cards" | "aviator";
  icon: IconName;
  cat: string;
  badge?: string;
  live?: boolean;
  img: string;
  desc: string;
}

export interface CategorizedGame {
  id: string;
  name: string;
  img: string;
  alt: string;
  title: string;
  desc: string;
  reviews: string;
  rating: number;
  badge?: string;
  internalHref?: string;
}

export interface GameCategory {
  id: string;
  title: string;
  tag: string;
  icon: IconName;
  desc: string;
  games: CategorizedGame[];
}

export const GAME_CATEGORIES: GameCategory[] = [
  {
    id: "slot-games",
    title: "Slot Games",
    tag: "# Slot Games",
    icon: "cherry",
    desc: "Spin thrilling reels with classic 3-reel favorites, multi-payline video slots, progressive jackpots, and immersive 3D graphics.",
    games: [
      {
        id: "classic-slots",
        name: "Classic Slots",
        img: "/images/games/classic_slots.webp",
        alt: "Classic Slots Game",
        title: "Play Classic Slots Online",
        desc: "Enjoy Classic Slots for real money in Namibia with vintage symbols and straightforward payouts.",
        reviews: "(342 Reviews)",
        rating: 4.5,
        badge: "Classic",
        internalHref: "/slot-games-namibia",
      },
      {
        id: "video-slots",
        name: "Video Slots",
        img: "/images/games/video_slots.webp",
        alt: "Video Slots Game",
        title: "Best Video Slots to Win",
        desc: "Play Video Slots games for real money in Namibia featuring dynamic free spins and bonus rounds.",
        reviews: "(314 Reviews)",
        rating: 4.8,
        badge: "Hot",
        internalHref: "/slot-games-namibia",
      },
      {
        id: "jackpot-slots",
        name: "Jackpot Slots",
        img: "/images/games/jackpot_slots.webp",
        alt: "Jackpot Slots Game",
        title: "Jackpot Slots Online",
        desc: "Win huge jackpots playing Jackpot Slots in Namibia with escalating mega prizes on every spin.",
        reviews: "(204 Reviews)",
        rating: 4.9,
        badge: "Jackpot",
        internalHref: "/slot-games-namibia",
      },
      {
        id: "3d-slots",
        name: "3D Slots",
        img: "/images/games/3d_slots.webp",
        alt: "3D Slots Game",
        title: "3D Slots Casino Games",
        desc: "Experience immersive 3D Slots in Namibia with rich cinematic animations and audio effects.",
        reviews: "(347 Reviews)",
        rating: 4.7,
        badge: "3D",
        internalHref: "/slot-games-namibia",
      },
    ],
  },
  {
    id: "table-games",
    title: "Table Games",
    tag: "# Table Games",
    icon: "circle-dot",
    desc: "Take your place at classic casino tables. Test your strategy and beat the house in blackjack, roulette, baccarat, and poker.",
    games: [
      {
        id: "blackjack",
        name: "Blackjack",
        img: "/images/games/blackjack.webp",
        alt: "Blackjack Table Game",
        title: "Play Blackjack Online",
        desc: "Win real money playing Blackjack in Namibia with classic 21 strategy and fast hands.",
        reviews: "(189 Reviews)",
        rating: 4.6,
        badge: "Popular",
      },
      {
        id: "roulette",
        name: "Roulette",
        img: "/images/games/roulette.webp",
        alt: "Roulette Game",
        title: "Roulette Casino Game",
        desc: "Try Roulette online and win real money in Namibia with European and American wheel variants.",
        reviews: "(351 Reviews)",
        rating: 4.8,
        badge: "Classic",
      },
      {
        id: "baccarat",
        name: "Baccarat",
        img: "/images/games/baccarat.webp",
        alt: "Baccarat Game",
        title: "Baccarat Online",
        desc: "Play Baccarat for real money in Namibia with Player, Banker, and Tie bets on elegant tables.",
        reviews: "(274 Reviews)",
        rating: 4.5,
      },
      {
        id: "poker",
        name: "Poker",
        img: "/images/games/poker.webp",
        alt: "Poker Card Game",
        title: "Online Poker",
        desc: "Play Poker and win money in Namibia. Master poker combinations and outplay your rivals.",
        reviews: "(346 Reviews)",
        rating: 4.7,
        badge: "Live",
      },
    ],
  },
  {
    id: "card-games",
    title: "Card Games",
    tag: "# Card Games",
    icon: "spade",
    desc: "Explore beloved traditional and international card classics with rapid rounds, simple rules, and big win opportunities.",
    games: [
      {
        id: "teen-patti",
        name: "Teen Patti",
        img: "/images/games/teen_patti.webp",
        alt: "Teen Patti",
        title: "Teen Patti Game Online",
        desc: "Play Teen Patti for real money in Namibia with fast-paced 3-card hands and side bets.",
        reviews: "(333 Reviews)",
        rating: 4.7,
        badge: "Popular",
      },
      {
        id: "andar-bahar",
        name: "Andar Bahar",
        img: "/images/games/andar_bahar.webp",
        alt: "Andar Bahar Card Game",
        title: "Andar Bahar Online",
        desc: "Play Andar Bahar and win real money in Namibia with easy 50/50 prediction mechanics.",
        reviews: "(398 Reviews)",
        rating: 4.9,
        badge: "Hot",
      },
      {
        id: "rummy",
        name: "Rummy",
        img: "/images/games/rummy.webp",
        alt: "Rummy Card Game",
        title: "Rummy Online Game",
        desc: "Play Rummy for real money in Namibia. Form valid sets, sequences, and declare for the win.",
        reviews: "(265 Reviews)",
        rating: 4.6,
      },
      {
        id: "pai-gow",
        name: "Pai Gow",
        img: "/images/games/pai_gow.webp",
        alt: "Pai Gow",
        title: "Pai Gow Card Game",
        desc: "Play Pai Gow online and win money in Namibia with strategic two-hand poker splits.",
        reviews: "(191 Reviews)",
        rating: 4.4,
      },
    ],
  },
  {
    id: "crash-games",
    title: "Crash & Instant Games",
    tag: "# Crash & Instant Games",
    icon: "zap",
    desc: "Next-generation multiplier games with real-time cashout mechanics, social multiplayer chat, and instant round turnarounds.",
    games: [
      {
        id: "aviator",
        name: "Aviator",
        img: "/images/games/aviator.webp",
        alt: "Aviator Game",
        title: "Aviator Crash Game",
        desc: "Play Aviator to win real money in Namibia. Watch the multiplier soar and cash out in time.",
        reviews: "(441 Reviews)",
        rating: 5.0,
        badge: "Top Choice",
        internalHref: "/",
      },
      {
        id: "crash-game",
        name: "Crash Game",
        img: "/images/games/crash_game.webp",
        alt: "Crash Game",
        title: "Crash Game Online",
        desc: "Play Crash Game and win real money in Namibia with escalating risk and massive reward ceilings.",
        reviews: "(359 Reviews)",
        rating: 4.8,
        badge: "Hot",
      },
      {
        id: "limbo",
        name: "Limbo",
        img: "/images/games/limbo.webp",
        alt: "Limbo Game",
        title: "Limbo Game Online",
        desc: "Play Limbo game for real money in Namibia. Set target multipliers and hit instant payouts.",
        reviews: "(324 Reviews)",
        rating: 4.6,
      },
      {
        id: "jetx",
        name: "JetX",
        img: "/images/games/jetx.webp",
        alt: "JetX Online Game",
        title: "JetX Game",
        desc: "Play JetX and win real money in Namibia. Blast off into the stratosphere for huge multipliers.",
        reviews: "(144 Reviews)",
        rating: 4.5,
      },
    ],
  },
  {
    id: "lottery-games",
    title: "Lottery & Number Games",
    tag: "# Lottery & Number Games",
    icon: "sparkles",
    desc: "Exciting number draws, keno grids, live bingo rooms, and dice games delivering high-energy rounds and instant results.",
    games: [
      {
        id: "keno",
        name: "Keno",
        img: "/images/games/keno.webp",
        alt: "Keno",
        title: "Keno Online Game",
        desc: "Play Keno for real money in Namibia. Pick your lucky numbers and match live drawn balls.",
        reviews: "(466 Reviews)",
        rating: 4.8,
        badge: "Popular",
      },
      {
        id: "bingo",
        name: "Bingo",
        img: "/images/games/bingo.webp",
        alt: "Best Bingo App For Real Money In Namibia",
        title: "Best Bingo App to Win Real Money In Namibia",
        desc: "Online Bingo Games for Real Money in Namibia with 75-ball and 90-ball action.",
        reviews: "(313 Reviews)",
        rating: 4.7,
        badge: "Rooms",
        internalHref: "/bingo-games-namibia",
      },
      {
        id: "sic-bo",
        name: "Sic Bo",
        img: "/images/games/sic_bo.webp",
        alt: "Sic Bo Game",
        title: "Sic Bo Online",
        desc: "Play Sic Bo and win money in Namibia with three-dice roll predictions and diverse payouts.",
        reviews: "(461 Reviews)",
        rating: 4.9,
      },
      {
        id: "dragon-tiger",
        name: "Dragon Tiger",
        img: "/images/games/dragon_tiger.webp",
        alt: "Dragon Tiger Game",
        title: "Dragon Tiger Card Game",
        desc: "Play Dragon Tiger online and win money in Namibia with two-card high-card speed gaming.",
        reviews: "(341 Reviews)",
        rating: 4.6,
        badge: "Fast",
      },
    ],
  },
];

export const GAMES: GameItem[] = [
  {
    id: "aviator",
    title: "Aviator Game",
    art: "aviator",
    icon: "zap",
    cat: "Crash",
    badge: "Popular",
    img: "/images/home-games/1.png",
    desc: "Watch the plane climb and cash out before it flies away in the exciting Aviator Game Namibia experience.",
  },
  {
    id: "slots",
    title: "Slot Games",
    art: "slots",
    icon: "cherry",
    cat: "Casino",
    badge: "Popular",
    img: "/images/home-games/2.png",
    desc: "Enjoy a variety of slot games with different themes and exciting reel action.",
  },
  {
    id: "lucky-6",
    title: "Lucky 6",
    art: "live",
    icon: "sparkles",
    cat: "Numbers",
    badge: "Popular",
    img: "/images/home-games/3.png",
    desc: "Place your bets and enjoy the fast-paced Lucky 6 gaming experience in Namibia.",
  },
  {
    id: "bingo",
    title: "Bingo Games",
    art: "live",
    icon: "layout-grid",
    cat: "Bingo",
    img: "/images/home-games/4.png",
    desc: "Play online bingo and enjoy exciting rounds with every number called.",
  },
  {
    id: "dice",
    title: "Dice Games",
    art: "cards",
    icon: "diamond",
    cat: "Dice",
    img: "/images/home-games/5.png",
    desc: "Make your predictions, roll the dice and enjoy different dice game formats.",
  },
  {
    id: "roulette",
    title: "Roulette",
    art: "live",
    icon: "circle-dot",
    cat: "Table",
    live: true,
    img: "/images/home-games/6.png",
    desc: "Play a classic casino card game where every decision can make a difference.",
  },
  {
    id: "blackjack",
    title: "Blackjack",
    art: "cards",
    icon: "spade",
    cat: "Table",
    img: "/images/home-games/7.png",
    desc: "Play a classic casino card game where every decision can make a difference.",
  },
  {
    id: "gates-of-olympus",
    title: "Gates of Olympus",
    art: "slots",
    icon: "crown",
    cat: "Slots",
    badge: "Featured",
    img: "/images/home-games/8.png",
    desc: "Match symbols, trigger multipliers and enjoy the exciting mythology-themed slot game.",
  },
  {
    id: "casino-games",
    title: "Casino Games",
    art: "cards",
    icon: "club",
    cat: "Casino",
    img: "/images/home-games/9.png",
    desc: "Enjoy the Royal Spin game and add another casino favourite to your Betwin gaming experience.",
  },
];
