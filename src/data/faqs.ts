export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-account",
    question: "How do I create an account?",
    answer:
      "Visit the Betwin website and click the [Register button](https://play.betwin.co.na/register). Enter the required details, complete the registration process and follow the instructions to access your account.",
  },
  {
    id: "faq-payments",
    question: "Which deposit and withdrawal methods are supported?",
    answer:
      "Betwin supports a wide range of payment methods, including payment options commonly used across Namibia, making deposits and withdrawals convenient for players.",
  },
  {
    id: "faq-withdrawal",
    question: "How can I check my withdrawal status?",
    answer:
      "You can check your withdrawal progress through your account transaction history or payment section. If you need further assistance, contact the [Betwin](https://betwin.co.na/contact) support team.",
  },
  {
    id: "faq-bonus",
    question: "What are the bonus terms and conditions?",
    answer:
      "Each bonus may have different eligibility requirements, usage rules and conditions. Check the applicable bonus terms and conditions before claiming or using an offer.",
  },
  {
    id: "faq-mobile",
    question: "Is BETWIN available on mobile?",
    answer:
      "Yes, you can access Betwin through supported mobile devices and desktop browsers. The platform is designed to make exploring games, and account features convenient across devices.",
  },
  {
    id: "faq-support",
    question: "How can I contact customer support?",
    answer:
      "You can reach the Betwin support team through the available contact options on the website. Visit the Contact Us section for assistance with account enquiries and other platform-related questions.",
  },
  {
    id: "faq-responsible",
    question: "Where can I find responsible-gaming information?",
    answer:
      "You can find responsible-gaming information on the Betwin website. We encourage players to understand game rules, set personal limits and treat online gaming as entertainment.",
  },
  {
    id: "faq-aviator",
    question: "Can I play Aviator Game Namibia on Betwin?",
    answer:
      "Yes, Betwin offers the Aviator game for players in Namibia. You can explore the game, understand its multiplier system and learn how the cash-out feature works before participating. Always review the game rules and play responsibly.",
  },
];
