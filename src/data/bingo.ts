import type { IconName } from "@/data/site";

interface AdvantageItem {
  icon: IconName;
  title: string;
  desc: string;
}

export const advantages: AdvantageItem[] = [
  {
    icon: "sparkles",
    title: "CONVENIENT ACCESS",
    desc: "You can explore supported games without travelling to a physical bingo venue.",
  },
  {
    icon: "layout-grid",
    title: "MULTIPLE WAYS TO PLAY",
    desc: "Different bingo formats can provide different card layouts, number ranges and winning conditions.",
  },
  {
    icon: "smartphone",
    title: "DEVICE FLEXIBILITY",
    desc: "Where supported, you can access online bingo through a desktop, tablet or smartphone.",
  },
  {
    icon: "compass",
    title: "EASY GAME DISCOVERY",
    desc: "The online platform allows you to browse available options before deciding which game to explore.",
  },
  {
    icon: "wallet",
    title: "DIGITAL ACCOUNT MANAGEMENT",
    desc: "Your gaming account provides a central place for supported gaming and transaction functions.",
  },
  {
    icon: "shield-check",
    title: "FLEXIBLE ONLINE EXPERIENCE",
    desc: "You can access supported games when they are available to you instead of depending on the opening hours of a physical venue.",
  },
];

export const bingoFormats = [
  {
    title: "75-Ball Bingo",
    desc: "75-ball bingo uses numbers from 1 to 75 and is commonly associated with a five-by-five card. The winning objective can vary depending on the game—check whether it requires a particular line, pattern or combination. A familiar choice for grid-based bingo lovers.",
    img: "/images/bingo/bingo_75.jpg",
    badge: "5x5 Grid",
  },
  {
    title: "90-Ball Bingo",
    desc: "90-ball bingo uses numbers from 1 to 90 and traditionally uses a ticket containing three rows. The format can involve different winning stages depending on the rules. Check the ticket layout and winning requirements displayed by the platform.",
    img: "/images/bingo/bingo_90.jpg",
    badge: "3 Rows",
  },
  {
    title: "Other Bingo Variations",
    desc: "Online bingo does not have to follow only one format. Some games introduce alternative card designs, number ranges, patterns, visual interfaces or gameplay features, offering diverse options with distinct game rules.",
    img: "/images/bingo/bingo_other.jpg",
    badge: "Varied Formats",
  },
];

export const mobileFeatures = [
  {
    title: "Sign In to Your Account",
    desc: "Quickly and securely access your gaming profile using your verified credentials on mobile.",
    icon: "log-in" as const,
  },
  {
    title: "Browse Bingo Games",
    desc: "Explore all supported bingo games and rooms directly from your mobile browser.",
    icon: "gamepad-2" as const,
  },
  {
    title: "View Game Details",
    desc: "Inspect individual game rules, ticket structures, limits, and winning conditions on screen.",
    icon: "circle-help" as const,
  },
  {
    title: "Access Your Bingo Card",
    desc: "Display and view your active bingo cards and tickets clearly on your phone or tablet.",
    icon: "layout-grid" as const,
  },
  {
    title: "Follow Called Numbers",
    desc: "Watch numbers drawn in real time with clear visual highlights on your digital ticket.",
    icon: "circle-dot" as const,
  },
  {
    title: "Review Account Information",
    desc: "Monitor your account balances, activity history, and settings from a single view.",
    icon: "wallet" as const,
  },
  {
    title: "Manage Account Functions",
    desc: "Handle supported deposit methods, withdrawal requests, and player account services on mobile.",
    icon: "shield-check" as const,
  },
  {
    title: "24/7 Mobile Support",
    desc: "Get instant assistance via live chat or WhatsApp whenever you need guidance on your mobile device.",
    icon: "headset" as const,
  },
];

export const registerSteps = [
  {
    step: "01",
    title: "Visit Betwin.co.na",
    desc: "Open the official Betwin website using a supported device and browser.",
    icon: "compass" as const,
  },
  {
    step: "02",
    title: "Open Registration Option",
    desc: "Select the registration or sign-up option provided on the platform.",
    icon: "user-plus" as const,
  },
  {
    step: "03",
    title: "Complete Your Information",
    desc: "Enter the details requested during registration. Ensure information is accurate and verified.",
    icon: "shield-check" as const,
  },
  {
    step: "04",
    title: "Create Account Credentials",
    desc: "Set up the required login information and create a secure personal password.",
    icon: "key-round" as const,
  },
  {
    step: "05",
    title: "Complete Verification",
    desc: "If additional verification is requested, complete the one-time authentication steps.",
    icon: "circle-check" as const,
  },
  {
    step: "06",
    title: "Review the Terms",
    desc: "Review the applicable account rules, responsible gaming terms, and payment conditions.",
    icon: "circle-help" as const,
  },
  {
    step: "07",
    title: "Access the Bingo Rooms",
    desc: "Sign in to your fresh dashboard and explore the active bingo rooms ready to join.",
    icon: "gamepad-2" as const,
  },
];

export const loginSteps = [
  {
    step: "01",
    title: "Open Betwin.co.na",
    desc: "Visit the official Betwin platform using your preferred mobile or desktop browser.",
  },
  {
    step: "02",
    title: "Select Login or Sign In",
    desc: "Click on the Login button located at the top navigation bar.",
  },
  {
    step: "03",
    title: "Enter Your Registered Credentials",
    desc: "Provide your registered phone number or email and your secure password.",
  },
  {
    step: "04",
    title: "Complete Security Verification",
    desc: "Follow instant on-screen 2FA or security prompts if requested.",
  },
  {
    step: "05",
    title: "Access Your Account & Wallet",
    desc: "View your personal dashboard, balance, deposit options, and active session.",
  },
  {
    step: "06",
    title: "Navigate to Available Bingo Games",
    desc: "Jump straight into live bingo rooms, select tickets, and start playing.",
  },
];

export const choosingCriteria = [
  {
    title: "Check the Number Range",
    desc: "Understand which numbers can appear during the game (e.g. 1-75 or 1-90).",
    icon: "circle-dot" as const,
  },
  {
    title: "Understand the Card",
    desc: "Look at how the numbers are arranged on the ticket, card grid, or speed matrix.",
    icon: "layout-grid" as const,
  },
  {
    title: "Check the Winning Pattern",
    desc: "Know what needs to be completed for a winning result (line, pattern, or full house).",
    icon: "trophy" as const,
  },
  {
    title: "Review the Entry Conditions",
    desc: "If the game requires ticket purchase, understand the price tiers before confirming.",
    icon: "wallet" as const,
  },
  {
    title: "Consider Your Device",
    desc: "Ensure seamless mobile or desktop responsiveness for fast real-time calls.",
    icon: "smartphone" as const,
  },
  {
    title: "Read the Game Rules",
    desc: "Check RTP percentages, extra ball options, jackpot conditions, and round limits.",
    icon: "shield-check" as const,
  },
];

export const comparisonRows = [
  {
    feature: "Access",
    online: "Accessed through a digital device",
    traditional: "Played at a physical venue",
  },
  {
    feature: "Card / Ticket",
    online: "Digital card or ticket",
    traditional: "Physical card or ticket",
  },
  {
    feature: "Number Calling",
    online: "Numbers displayed electronically",
    traditional: "Numbers announced at the venue",
  },
  {
    feature: "Participation",
    online: "Account-based access",
    traditional: "Venue-based participation",
  },
  {
    feature: "Mobility",
    online: "Mobile access may be available",
    traditional: "Requires physical attendance",
  },
  {
    feature: "Payments",
    online: "Digital transaction options may be available",
    traditional: "Payment depends on the venue",
  },
];

export const whyBetwinCards = [
  {
    title: "Convenient Online Access",
    desc: "Online bingo allows you to explore supported games from a compatible device rather than travelling to a physical bingo venue.",
  },
  {
    title: "Different Bingo Options",
    desc: "The available selection may include different bingo formats and game styles. Review options and choose based on rules and format.",
  },
  {
    title: "Mobile-Friendly Experience",
    desc: "Where mobile access is supported, you can use a smartphone or tablet to browse the bingo section, view game information and play.",
  },
  {
    title: "Easy Game Discovery",
    desc: "The online platform brings game information together in one place, making it easier to compare available options before selecting.",
  },
  {
    title: "Account Management",
    desc: "Your Betwin account provides access to supported gaming and account functions from one place, including transaction functions.",
  },
  {
    title: "Flexible Digital Experience",
    desc: "Online bingo gives you the flexibility to access supported games when they are available instead of depending on venue opening hours.",
  },
];

export const bingoFaqs = [
  {
    q: "Where can I play online bingo games available in Namibia?",
    a: "You can explore Bingo Games Online in Namibia through online gaming platforms that accept eligible players from Namibia. Betwin.co.na provides access to available gaming options, including bingo where supported. Game availability and eligibility can vary, so check the current Betwin platform before registering or playing.",
  },
  {
    q: "Where can I find live bingo events in Windhoek?",
    a: "Live bingo events in Windhoek are separate from online bingo. Physical events may be organised by venues or event providers in the city. If you prefer a digital option, you can Play Bingo Online Namibia through an eligible online platform instead of attending a physical venue.",
  },
  {
    q: "What are the top bingo platforms offering games for players in Namibia?",
    a: "There is no single platform that will be the right choice for everyone. When comparing bingo platforms, consider game selection, accessibility, mobile compatibility, payment options, account requirements, terms and responsible-gaming information. Players should confirm that Namibia is supported before registering or depositing.",
  },
  {
    q: "Are there any mobile applications for playing bingo available in Namibia?",
    a: "Mobile bingo access depends on the operator's current services. If you are searching for a bingo app, check the official operator website to determine whether a dedicated application is currently available. Where supported, players may also be able to access bingo through a mobile browser.",
  },
  {
    q: "Are there mobile apps providing bingo games tailored for Namibian users?",
    a: "Some gaming operators may provide mobile access for eligible players in Namibia. However, the availability of specific applications can change. Always check the official platform and use only an authorised access method rather than downloading applications from unknown sources.",
  },
  {
    q: "What are the regulations for operating bingo halls in Namibia?",
    a: "Bingo and other gambling activities can be subject to Namibian licensing and regulatory requirements. Namibia's Ministry responsible for gaming states that casino and gambling-house activities are governed by the Casinos and Gambling Houses Act, while its current information also references the country's gaming and entertainment regulatory framework. Businesses intending to operate bingo facilities should verify the latest requirements with the relevant Namibian authorities.",
  },
  {
    q: "Can I find bingo websites with Namibian payment options?",
    a: "Payment options depend on the individual operator and the services currently available to eligible Namibian users. Before depositing, check the platform's current payment information, including supported methods, transaction limits, verification requirements and withdrawal conditions.",
  },
  {
    q: "How can I purchase bingo cards and daubers for an event in Namibia?",
    a: "Physical bingo cards and daubers are intended for offline bingo events and are different from Bingo Games Online in Namibia. For a physical event, these supplies can be obtained through suitable stationery, event-supply or gaming-supply businesses in Namibia.",
  },
  {
    q: "Which companies operate bingo games legally in Namibia?",
    a: "The legality of operating bingo or other gambling activities depends on the applicable Namibian legislation, licensing requirements and regulatory framework. Namibia's government provides information on gaming regulation and licensing, including the Casinos and Gambling Houses framework. Operators and businesses should verify their current legal requirements with the relevant authorities.",
  },
  {
    q: "Which online bingo platforms accept players from Namibia?",
    a: "Player acceptance differs between operators. If you want to Play Bingo Online Namibia, check the operator's current eligibility information and confirm that Namibia is supported before registering, depositing or participating.",
  },
];
