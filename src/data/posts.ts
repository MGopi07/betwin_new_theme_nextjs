import type { IconName } from "./site";

export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; id: string; text: string }
  | { type: "h3"; text: string }
  | { type: "ol"; items: { strong?: string; text: string }[] }
  | { type: "ul"; items: { strong?: string; text: string }[] }
  | { type: "callout"; icon: IconName; strong: string; text: string };

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  icon: IconName;
  image: string;
  imageAlt: string;
  excerpt: string;
  readTime: number;
  order: number;
  date?: string;
  blocks: PostBlock[];
}

export const POSTS: BlogPost[] = [
  {
    slug: "welcome-bonus-explained",
    title: "Your Welcome Bonus, explained",
    category: "Offer",
    icon: "gift",
    image: "/images/populargames/4.webp",
    imageAlt: "Golden 777 slot machine surrounded by coins and casino chips",
    excerpt:
      "How the BETWIN welcome bonus works, what the terms mean, and how to get the most from your first deposit.",
    readTime: 1,
    order: 1,
    blocks: [
      {
        type: "p",
        text: "New to BETWIN? A welcome bonus is our way of saying hello. It gives your first deposit a little extra so you can explore more games from day one. Here's how it works – and how to read the terms so there are no surprises.",
      },
      { type: "h2", id: "how-to-claim-it", text: "How to claim it" },
      {
        type: "ol",
        items: [
          {
            strong: "Create your account.",
            text: " Registration takes a few simple steps. You must be 18 or over.",
          },
          {
            strong: "Make your first deposit with UPI.",
            text: " Check the amount and your UPI ID before you confirm.",
          },
          {
            strong: "Get your bonus.",
            text: " Once you're eligible, the bonus is added to your account according to the offer terms.",
          },
        ],
      },
      {
        type: "h2",
        id: "understanding-the-bonus-terms",
        text: "Understanding the bonus terms",
      },
      {
        type: "p",
        text: "Every bonus comes with its own terms, shown with the offer. They usually cover a few key points:",
      },
      {
        type: "ul",
        items: [
          {
            strong: "Eligibility",
            text: " – who can claim the offer, for example new players only.",
          },
          {
            strong: "Minimum deposit",
            text: " – the smallest deposit that qualifies.",
          },
          {
            strong: "Wagering requirements",
            text: " – how much you need to play before bonus funds can be withdrawn.",
          },
          {
            strong: "Time limits",
            text: " – how long the bonus stays active.",
          },
        ],
      },
      {
        type: "callout",
        icon: "circle-help",
        strong: "Not sure what a term means?",
        text: " Ask our support team before you claim – they're available 24/7 and happy to explain.",
      },
      {
        type: "h2",
        id: "tips-to-get-the-most-from-it",
        text: "Tips to get the most from it",
      },
      {
        type: "ul",
        items: [
          { text: "Read the offer terms before you deposit, not after." },
          { text: "Set a budget for your first session and stick to it." },
          {
            text: "Try a few different games – slots, live tables or Aviator – to find what you enjoy.",
          },
        ],
      },
      { type: "h2", id: "play-responsibly", text: "Play responsibly" },
      {
        type: "p",
        text: "A bonus is there to add to the fun, not to chase losses. Take regular breaks, and if gaming stops being enjoyable, reach out to our support team.",
      },
    ],
  },
  {
    slug: "how-upi-payments-work",
    title: "How UPI payments work on BETWIN",
    category: "Guide",
    icon: "wallet",
    image: "/images/footer-casino-right.webp",
    imageAlt: "Gold coins and casino chips swirling in a ring of light",
    excerpt:
      "A simple guide to depositing and withdrawing with UPI – the steps, the checks to make, and what to do if you need help.",
    readTime: 1,
    order: 2,
    blocks: [
      {
        type: "p",
        text: "UPI is one of the easiest ways to pay in India, and it's how you deposit and withdraw on BETWIN. This guide walks you through both – plus a few simple checks that keep your money safe.",
      },
      { type: "h2", id: "making-a-deposit", text: "Making a deposit" },
      {
        type: "ol",
        items: [
          {
            strong: "Choose UPI",
            text: " as your payment method when you deposit.",
          },
          {
            strong: "Check the details",
            text: " – confirm the amount and the UPI ID before you continue.",
          },
          { strong: "Approve the payment", text: " in your UPI app." },
        ],
      },
      {
        type: "p",
        text: "Once the payment is confirmed, the funds appear in your BETWIN account and you're ready to play.",
      },
      {
        type: "h2",
        id: "withdrawing-your-winnings",
        text: "Withdrawing your winnings",
      },
      {
        type: "ol",
        items: [
          {
            strong: "Choose UPI",
            text: " when you request a withdrawal.",
          },
          {
            strong: "Enter your UPI ID",
            text: " carefully – double-check every character.",
          },
          {
            strong: "Confirm the request.",
            text: " We may ask you to verify your identity (KYC) to protect your account.",
          },
        ],
      },
      {
        type: "callout",
        icon: "key-round",
        strong: "Never share your UPI PIN or OTP",
        text: " with anyone – not even someone who says they're from support. BETWIN will never ask for them.",
      },
      { type: "h2", id: "checking-a-payment", text: "Checking a payment" },
      {
        type: "p",
        text: "Want to know where a deposit or withdrawal is up to? Contact our support team with your registered username and the amount and date of the payment, and they'll check its latest status for you.",
      },
      { type: "h2", id: "quick-checklist", text: "Quick checklist" },
      {
        type: "ul",
        items: [
          { text: "Use a UPI ID in your own name." },
          { text: "Check the amount before approving." },
          { text: "Keep your UPI app and phone up to date." },
          { text: "Reach out to support if anything looks unusual." },
        ],
      },
    ],
  },
  {
    slug: "live-casino-beginners-guide",
    title: "Live casino: a beginner's guide",
    category: "Live casino",
    icon: "tv",
    image: "/images/populargames/1.webp",
    imageAlt: "Live roulette wheel and stacks of chips under casino lights",
    excerpt:
      "Real dealers, real tables, streamed to your screen. Here's what live casino is and how to get started with blackjack, roulette and baccarat.",
    readTime: 1,
    order: 3,
    blocks: [
      {
        type: "p",
        text: "Live casino brings the atmosphere of a real casino to your screen. Instead of animated games, you play at real tables run by real dealers, streamed to you as it happens. If you've never tried it, here's everything you need to know.",
      },
      { type: "h2", id: "what-makes-it-live", text: 'What makes it "live"?' },
      {
        type: "p",
        text: "Each table is hosted by a dealer and streamed in real time. You place your bets on screen, the dealer deals the cards or spins the wheel, and you see the result just like you would at the table.",
      },
      { type: "h2", id: "popular-live-games", text: "Popular live games" },
      { type: "h3", text: "Blackjack" },
      {
        type: "p",
        text: 'Aim for a hand closer to 21 than the dealer\'s, without going over. You decide whether to take another card ("hit") or keep your hand ("stand").',
      },
      { type: "h3", text: "Roulette" },
      {
        type: "p",
        text: "Bet on where the ball will land – a single number, a colour, odd or even, or a group of numbers – then watch the dealer spin the wheel.",
      },
      { type: "h3", text: "Baccarat" },
      {
        type: "p",
        text: "Choose whether the Player hand, the Banker hand or a tie will come out on top. The dealer follows fixed rules, so it's easy to pick up.",
      },
      {
        type: "callout",
        icon: "sparkles",
        strong: "Tip:",
        text: " watch a few rounds before you play. It's the easiest way to learn the pace of a table and how betting works.",
      },
      { type: "h2", id: "getting-started", text: "Getting started" },
      {
        type: "ol",
        items: [
          { text: "Sign in and open the live casino." },
          { text: "Pick a game and a table that suits your budget." },
          {
            text: "Place your bet before the betting window closes, then enjoy the round.",
          },
        ],
      },
      { type: "h2", id: "play-at-your-own-pace", text: "Play at your own pace" },
      {
        type: "p",
        text: "Live tables move quickly. Set a budget before you sit down and take a break whenever you need one – the tables will be there when you come back.",
      },
    ],
  },
  {
    slug: "aviator-explained",
    title: "Aviator explained: how a round works",
    category: "Games",
    icon: "zap",
    image: "/images/populargames/5.webp",
    imageAlt: "Red Aviator plane climbing past a glowing multiplier",
    excerpt:
      "Watch the plane climb and cash out before it flies away. A quick look at how Aviator rounds work and how to play sensibly.",
    readTime: 1,
    order: 4,
    blocks: [
      {
        type: "p",
        text: "Aviator is a fast, simple game that's easy to learn. Each round, a plane takes off and a multiplier climbs with it. Your job is to decide when to cash out – before the plane flies away.",
      },
      { type: "h2", id: "how-a-round-works", text: "How a round works" },
      {
        type: "ol",
        items: [
          { strong: "Place your bet", text: " before the round starts." },
          {
            strong: "Watch the plane take off.",
            text: " The multiplier rises as it climbs.",
          },
          {
            strong: "Cash out",
            text: " at any point to collect your bet times the current multiplier.",
          },
          {
            text: "If the plane flies away before you cash out, that bet is lost.",
          },
        ],
      },
      { type: "h2", id: "every-round-is-random", text: "Every round is random" },
      {
        type: "p",
        text: "There's no pattern to when the plane will fly away, and past rounds don't predict the next one. Treat each round on its own and play for entertainment.",
      },
      {
        type: "callout",
        icon: "hand-heart",
        strong: "Decide your limits first.",
        text: " Pick a budget and a point at which you'll stop, before you start playing – and stick to them.",
      },
      {
        type: "h2",
        id: "tips-for-playing-sensibly",
        text: "Tips for playing sensibly",
      },
      {
        type: "ul",
        items: [
          {
            text: "Start with small bets while you learn the pace of the game.",
          },
          { text: "Rounds are quick, so take regular breaks." },
          { text: "Never chase losses by raising your bets." },
        ],
      },
    ],
  },
  {
    slug: "sports-betting-basics",
    title: "Sports betting basics for new players",
    category: "Sports",
    icon: "trophy",
    image: "/images/populargames/2.webp",
    imageAlt: "Football, basketball, cricket ball and tennis ball in a lit stadium",
    excerpt:
      "New to sports betting? Learn how odds work, the most common bet types and a few habits that keep it fun.",
    readTime: 1,
    order: 5,
    blocks: [
      {
        type: "p",
        text: "Sports betting adds an extra layer of excitement to the games you already love. If you're just getting started, these basics will help you place your first bet with confidence.",
      },
      { type: "h2", id: "how-odds-work", text: "How odds work" },
      {
        type: "p",
        text: "Odds show how likely an outcome is thought to be – and what you'll get back if it happens. With decimal odds, your potential return is simply your stake multiplied by the odds. For example, a stake of ₹100 at odds of 2.50 would return ₹250 if the bet wins.",
      },
      {
        type: "p",
        text: "Lower odds mean an outcome is seen as more likely; higher odds mean it's seen as less likely.",
      },
      { type: "h2", id: "common-bet-types", text: "Common bet types" },
      {
        type: "ul",
        items: [
          {
            strong: "Match result",
            text: " – back a team to win, or the match to end in a draw where that's possible.",
          },
          {
            strong: "Totals",
            text: " – bet on whether the score will be over or under a set number.",
          },
          {
            strong: "Multiples",
            text: " – combine several selections in one bet. Every selection must win.",
          },
        ],
      },
      {
        type: "callout",
        icon: "circle-help",
        strong: "Check before you confirm:",
        text: " review your bet slip – the selection, the odds and your stake – before placing a bet.",
      },
      { type: "h2", id: "habits-that-keep-it-fun", text: "Habits that keep it fun" },
      {
        type: "ul",
        items: [
          { text: "Bet on sports you know and follow." },
          { text: "Set a budget for the week and stick to it." },
          { text: "Don't bet to win back losses." },
          { text: "Remember that results are never guaranteed." },
        ],
      },
    ],
  },
  {
    slug: "account-safety-tips",
    title: "6 simple ways to keep your account safe",
    category: "Safety",
    icon: "shield-check",
    image: "/images/populargames/3.webp",
    imageAlt: "Playing cards and chips on a casino table under warm lights",
    excerpt:
      "Strong passwords, private OTPs and verified details – six quick habits that protect your BETWIN account and your winnings.",
    readTime: 1,
    order: 6,
    blocks: [
      {
        type: "p",
        text: "Your account holds your funds and your winnings, so keeping it secure matters. These six habits take minutes and make a real difference.",
      },
      {
        type: "h2",
        id: "1-use-a-strong-unique-password",
        text: "1. Use a strong, unique password",
      },
      {
        type: "p",
        text: "Choose a long password you don't use anywhere else. A short phrase with numbers and symbols is easier to remember and harder to guess.",
      },
      {
        type: "h2",
        id: "2-keep-your-otp-and-upi-pin-private",
        text: "2. Keep your OTP and UPI PIN private",
      },
      {
        type: "p",
        text: "One-time passwords and your UPI PIN are for you alone. BETWIN will never ask for them – not by phone, chat or email.",
      },
      {
        type: "callout",
        icon: "key-round",
        strong: "If someone asks for your OTP or PIN, it's a scam.",
        text: " Don't share it, end the conversation and let our support team know.",
      },
      {
        type: "h2",
        id: "3-complete-account-verification",
        text: "3. Complete account verification",
      },
      {
        type: "p",
        text: "We may ask you to verify your identity (KYC). It helps protect your account and makes sure withdrawals reach the right person.",
      },
      {
        type: "h2",
        id: "4-watch-out-for-fake-links",
        text: "4. Watch out for fake links",
      },
      {
        type: "p",
        text: 'Only sign in through the official BETWIN website. Be careful with links in messages that ask you to "confirm" or "unlock" your account.',
      },
      {
        type: "h2",
        id: "5-sign-out-on-shared-devices",
        text: "5. Sign out on shared devices",
      },
      {
        type: "p",
        text: "Always sign out when you use a phone or computer that isn't yours.",
      },
      {
        type: "h2",
        id: "6-tell-us-if-anything-looks-wrong",
        text: "6. Tell us if anything looks wrong",
      },
      {
        type: "p",
        text: "Notice a login or payment you don't recognise? Contact our support team straight away – we're available 24/7.",
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(currentSlug: string, limit = 3): BlogPost[] {
  const current = getPostBySlug(currentSlug);
  const others = POSTS.filter((p) => p.slug !== currentSlug);
  return [
    ...others.filter((p) => p.category === current?.category),
    ...others.filter((p) => p.category !== current?.category),
  ].slice(0, limit);
}
