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
      "Tap Register Now and follow the steps to set up your account. You must be 18 or over to play. If you get stuck at any point, our support team will guide you through it.",
  },
  {
    id: "faq-payments",
    question: "Which deposit and withdrawal methods are supported?",
    answer:
      "BETWIN supports available payment methods for both deposits and withdrawals. You'll find the current details in the Financial Transactions section.",
  },
  {
    id: "faq-withdrawal",
    question: "How can I check my withdrawal status?",
    answer:
      "Contact our support team with your registered username and the amount and date of your withdrawal, and they'll check its latest status for you.",
  },
  {
    id: "faq-bonus",
    question: "What are the bonus terms and conditions?",
    answer:
      "Each bonus has its own terms – for example eligibility, minimum deposit and wagering requirements – shown with the offer. Please read them, and our Terms & Conditions, before you claim. If anything is unclear, ask our support team.",
  },
  {
    id: "faq-mobile",
    question: "Is BETWIN available on mobile?",
    answer:
      "Yes. BETWIN works on mobile phones and tablets as well as desktop computers, so you can play wherever you are.",
  },
  {
    id: "faq-support",
    question: "How can I contact customer support?",
    answer:
      "Our support team is available 24/7. Email us at support@betwin.com and we'll get back to you as soon as we can.",
  },
  {
    id: "faq-responsible",
    question: "Where can I find responsible-gaming information?",
    answer:
      "BETWIN is for adults aged 18 and over. Set a budget before you play, take regular breaks and never chase losses. If gaming stops being fun, please contact our support team for help.",
  },
];
