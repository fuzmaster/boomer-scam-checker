export type FlagId =
  | "asksForMoney"
  | "asksForGiftCards"
  | "asksForPassword"
  | "asksForCode"
  | "urgentThreat"
  | "unknownSender"
  | "secretRequest"
  | "unexpectedPrize";

export type Verdict = "Looks Safe" | "Be Careful" | "Likely Scam";

export interface ScamResult {
  verdict: Verdict;
  score: number;
  reasons: string[];
  nextSteps: string[];
}

interface WarningFlag {
  id: FlagId;
  label: string;
  points: number;
  reason: string;
}

interface KeywordRule {
  phrase: string;
  points: number;
  reason: string;
}

export const WARNING_FLAGS: WarningFlag[] = [
  {
    id: "urgentThreat",
    label: "It says I must act right away or something bad will happen.",
    points: 2,
    reason: "The message uses urgency or pressure to make you act quickly.",
  },
  {
    id: "asksForMoney",
    label: "It asks me to send money or pay a bill.",
    points: 2,
    reason: "The message asks for money or payment.",
  },
  {
    id: "asksForGiftCards",
    label: "It asks me to buy gift cards or share gift card numbers.",
    points: 4,
    reason: "Gift card requests are a strong scam warning sign.",
  },
  {
    id: "asksForPassword",
    label: "It asks for my password, login, account, or bank information.",
    points: 3,
    reason: "The message asks for private account information.",
  },
  {
    id: "asksForCode",
    label: "It asks me to share a code sent to my phone or email.",
    points: 3,
    reason: "Scammers often ask for security codes to enter accounts.",
  },
  {
    id: "unknownSender",
    label: "I do not recognize the sender or the sender seems unusual.",
    points: 1,
    reason: "The sender is unknown or unexpected.",
  },
  {
    id: "secretRequest",
    label: "It tells me to keep this secret or not tell anyone.",
    points: 3,
    reason: "Secrecy requests are often used to isolate people from help.",
  },
  {
    id: "unexpectedPrize",
    label: "It says I won a prize, refund, package, or special offer I did not expect.",
    points: 2,
    reason: "Unexpected prizes, refunds, or deliveries can be used as bait.",
  },
];

const KEYWORD_RULES: KeywordRule[] = [
  { phrase: "urgent", points: 1, reason: "Mentions urgency." },
  { phrase: "verify your account", points: 2, reason: "Asks you to verify an account." },
  { phrase: "payment", points: 1, reason: "Mentions a payment." },
  { phrase: "click here", points: 2, reason: "Asks you to click a link." },
  { phrase: "password", points: 2, reason: "Mentions a password." },
  { phrase: "login", points: 2, reason: "Mentions a login." },
  { phrase: "gift card", points: 3, reason: "Mentions gift cards." },
  { phrase: "crypto", points: 2, reason: "Mentions crypto." },
  { phrase: "zelle", points: 2, reason: "Mentions Zelle." },
  { phrase: "cash app", points: 2, reason: "Mentions Cash App." },
  { phrase: "venmo", points: 2, reason: "Mentions Venmo." },
  { phrase: "wire transfer", points: 3, reason: "Mentions a wire transfer." },
  { phrase: "amazon", points: 1, reason: "Mentions Amazon." },
  { phrase: "apple id", points: 2, reason: "Mentions an Apple ID." },
  { phrase: "paypal", points: 1, reason: "Mentions PayPal." },
  { phrase: "medicare", points: 2, reason: "Mentions Medicare." },
  { phrase: "social security", points: 3, reason: "Mentions Social Security." },
  { phrase: "package delivery", points: 2, reason: "Mentions package delivery." },
  { phrase: "usps", points: 2, reason: "Mentions USPS." },
  { phrase: "fedex", points: 2, reason: "Mentions FedEx." },
  { phrase: "ups", points: 2, reason: "Mentions UPS." },
  { phrase: "bank account", points: 3, reason: "Mentions a bank account." },
  { phrase: "confirm your identity", points: 3, reason: "Asks you to confirm your identity." },
  { phrase: "refund", points: 1, reason: "Mentions a refund." },
  { phrase: "invoice", points: 1, reason: "Mentions an invoice." },
  { phrase: "subscription", points: 1, reason: "Mentions a subscription." },
  { phrase: "grandson", points: 2, reason: "Mentions a grandson." },
  { phrase: "granddaughter", points: 2, reason: "Mentions a granddaughter." },
  { phrase: "police", points: 2, reason: "Mentions police." },
  { phrase: "warrant", points: 3, reason: "Mentions a warrant." },
  { phrase: "irs", points: 3, reason: "Mentions the IRS." },
];

const DEFAULT_SAFE_REASONS = [
  "No common red flags were found in this short review.",
  "Still be cautious if the sender asks for money, passwords, codes, or personal information.",
];

export function analyzeMessage(message: string, checkedFlags: FlagId[]): ScamResult {
  const normalizedMessage = message.toLowerCase();
  const reasons = new Set<string>();
  let score = 0;

  for (const flag of WARNING_FLAGS) {
    if (checkedFlags.includes(flag.id)) {
      score += flag.points;
      reasons.add(flag.reason);
    }
  }

  for (const rule of KEYWORD_RULES) {
    if (normalizedMessage.includes(rule.phrase)) {
      score += rule.points;
      reasons.add(rule.reason);
    }
  }

  const verdict = getVerdict(score);
  const nextSteps = getNextSteps(verdict);

  return {
    verdict,
    score,
    reasons: reasons.size > 0 ? Array.from(reasons) : DEFAULT_SAFE_REASONS,
    nextSteps,
  };
}

function getVerdict(score: number): Verdict {
  if (score >= 6) {
    return "Likely Scam";
  }

  if (score >= 3) {
    return "Be Careful";
  }

  return "Looks Safe";
}

function getNextSteps(verdict: Verdict): string[] {
  if (verdict === "Likely Scam") {
    return [
      "Do not click links, reply, send money, buy gift cards, or share codes.",
      "Call a trusted family member or friend before doing anything.",
      "If it claims to be from a company or agency, contact them using a phone number or website you already know.",
      "Delete the message when you are ready.",
    ];
  }

  if (verdict === "Be Careful") {
    return [
      "Pause before acting.",
      "Do not click links in the message.",
      "Verify the message using a known phone number or official website.",
      "Do not share passwords, security codes, bank details, or Social Security information.",
    ];
  }

  return [
    "This looks lower risk, but stay cautious.",
    "Do not share private information unless you trust the sender.",
    "If money, passwords, or codes come up later, stop and verify first.",
  ];
}
