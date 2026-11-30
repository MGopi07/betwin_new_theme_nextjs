export interface SiteConfig {
  name: string;
  tagline: string;
  baseUrl: string;
  registerUrl: string;
  loginUrl: string;
  gamesUrl: string;
  blogUrl: string;
  contactEndpoint: string;
  email: string;
  phone: string;
  whatsapp: string;
  legal: {
    terms: string;
    privacy: string;
    responsibleGaming: string;
    aml: string;
    kyc: string;
    disputes: string;
  };
  social: {
    facebook: string;
    x: string;
    instagram: string;
    youtube: string;
    telegram: string;
  };
}

export const SITE: SiteConfig = {
  name: "BETWIN",
  tagline: "Play Bigger, Win Bigger",
  baseUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://betwin.co.na",
  registerUrl: "https://play.betwin.co.na/register",
  loginUrl: "https://play.betwin.co.na/login",
  gamesUrl: "https://play.betwin.co.na",
  blogUrl: "",
  contactEndpoint: "",
  email: "support@betwin.co.na",
  phone: process.env.NEXT_PUBLIC_PHONE || "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "",
  legal: {
    terms: "",
    privacy: "",
    responsibleGaming: "",
    aml: "",
    kyc: "",
    disputes: "",
  },
  social: {
    facebook: "",
    x: "",
    instagram: "",
    youtube: "",
    telegram: "",
  },
};

export interface NavItem {
  label: string;
  href: string;
  page: "home" | "about" | "games" | "updates" | "contact";
  icon: IconName;
}

export type IconName =
  | "arrow-up"
  | "arrow-right"
  | "badge-check"
  | "check"
  | "cherry"
  | "chevron-left"
  | "chevron-right"
  | "circle-check"
  | "circle-dot"
  | "circle-help"
  | "club"
  | "compass"
  | "crown"
  | "diamond"
  | "gamepad-2"
  | "gift"
  | "hand-heart"
  | "headset"
  | "heart"
  | "indian-rupee"
  | "key-round"
  | "layout-grid"
  | "link"
  | "log-in"
  | "mail"
  | "menu"
  | "message-circle"
  | "message-square-heart"
  | "minus"
  | "moon"
  | "pause"
  | "pen-line"
  | "phone"
  | "play"
  | "plus"
  | "quote"
  | "shield-check"
  | "smartphone"
  | "spade"
  | "sparkles"
  | "star"
  | "sun"
  | "trophy"
  | "tv"
  | "user-plus"
  | "users"
  | "wallet"
  | "x"
  | "zap";

export const NAV_LINKS: NavItem[] = [
  { label: "Home", href: "/", page: "home", icon: "compass" },
  { label: "About Us", href: "/about", page: "about", icon: "shield-check" },
  { label: "Games", href: "/games", page: "games", icon: "gamepad-2" },
  { label: "Updates", href: "/updates", page: "updates", icon: "trophy" },
  { label: "Contact", href: "/contact", page: "contact", icon: "headset" },
];

export function supportUrl(message = ""): string {
  const phoneVal = String(SITE.whatsapp || SITE.phone || "");
  const number = phoneVal.replace(/\D/g, "");
  if (number) {
    return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
  }
  return `mailto:${SITE.email}${message ? `?subject=${encodeURIComponent(message)}` : ""}`;
}

export function getRouteUrl(
  route: "register" | "login" | "play" | "lobby" | "games" | "blog" | "support" | "feedback",
  fallbackAnchor = "/#join"
): string {
  switch (route) {
    case "register":
      return SITE.registerUrl || supportUrl("I would like to create a BETWIN account");
    case "login":
      return SITE.loginUrl || fallbackAnchor;
    case "play":
      return SITE.gamesUrl || getRouteUrl("register");
    case "lobby":
      return SITE.gamesUrl || "/games";
    case "games":
      return SITE.gamesUrl || "/games";
    case "blog":
      return SITE.blogUrl || "/updates";
    case "support":
      return supportUrl();
    case "feedback":
      return supportUrl("My BETWIN review");
  }
}

export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
