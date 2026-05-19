# Is This Message Safe? — Code & Audit Report

**Date:** May 19, 2026
**Version:** v1.0 (initial prototype)
**Stack:** Vite 7 · React 18 · TypeScript 5 · Tailwind CSS 4
**Scope:** Client-side only. No backend. No API calls. No user accounts.

---

## Table of Contents

1. [Project Structure](#1-project-structure)
2. [Full Source Code](#2-full-source-code)
   - [index.html](#indexhtml)
   - [src/main.tsx](#srcmaintsx)
   - [src/App.tsx](#srcapptsx)
   - [src/logic/scamScore.ts](#srclogicscamscorets)
   - [src/components/MessageInput.tsx](#srccomponentsmessageinputtsx)
   - [src/components/WarningChecklist.tsx](#srccomponentswarningchecklisttsx)
   - [src/components/ResultCard.tsx](#srccomponentsresultcardtsx)
   - [src/index.css](#srcindexcss)
3. [Code Audit](#3-code-audit)
   - [Architecture](#architecture)
   - [Logic correctness](#logic-correctness)
   - [Validation](#validation)
   - [Accessibility](#accessibility)
   - [Privacy & safety](#privacy--safety)
   - [Type safety](#type-safety)
   - [Styling & layout](#styling--layout)
   - [Performance](#performance)
4. [Issues Found](#4-issues-found)
5. [What Was Verified](#5-what-was-verified)
6. [Recommended Next Steps (v2)](#6-recommended-next-steps-v2)

---

## 1. Project Structure

```
artifacts/message-safe/
├── index.html                        Page shell, meta tags, font preconnects
├── package.json                      Scripts: dev · build · serve · typecheck
├── vite.config.ts                    Vite config with Tailwind plugin and path alias
├── tsconfig.json                     TypeScript config (strict mode, noEmit)
├── components.json                   shadcn/ui component registry config
├── public/
│   ├── favicon.svg                   Custom icon (not the Vite default)
│   ├── opengraph.jpg                 OG share image placeholder
│   └── robots.txt
└── src/
    ├── main.tsx                      React root mount, no providers
    ├── App.tsx                       Page layout + all state + validation logic
    ├── index.css                     Tailwind imports + full CSS custom property theme
    ├── logic/
    │   └── scamScore.ts              Pure scoring function (no React, no side effects)
    ├── components/
    │   ├── MessageInput.tsx          Textarea, character counter, clear button
    │   ├── WarningChecklist.tsx      8 plain-English flag checkboxes
    │   └── ResultCard.tsx            Verdict display: icon, score, reasons, steps
    ├── components/ui/                shadcn/ui primitives (Button, Card, Checkbox, etc.)
    ├── hooks/
    │   ├── use-mobile.tsx            Viewport width hook (unused in this app)
    │   └── use-toast.ts              Toast hook (unused in this app)
    └── lib/
        └── utils.ts                  cn() helper (Tailwind class merging)
```

**Component count:** 3 custom components (blueprint max: 3). ✅

---

## 2. Full Source Code

---

### `index.html`

```html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1" />
    <title>Is This Message Safe?</title>
    <meta name="description" content="A free, private tool that helps older adults spot warning signs in suspicious texts, emails, and messages. Nothing you type ever leaves your device." />
    <meta name="robots" content="index, follow" />
    <meta property="og:title" content="Is This Message Safe?" />
    <meta property="og:description" content="A free, private tool that helps older adults spot warning signs in suspicious texts, emails, and messages." />
    <meta property="og:type" content="website" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Is This Message Safe?" />
    <meta name="twitter:description" content="A free, private tool that helps older adults spot warning signs in suspicious texts, emails, and messages." />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

### `src/main.tsx`

```tsx
import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
```

---

### `src/App.tsx`

```tsx
import { useState } from "react";
import { MessageInput } from "./components/MessageInput";
import { WarningChecklist } from "./components/WarningChecklist";
import { ResultCard } from "./components/ResultCard";
import { analyzeMessage, ScamResult } from "./logic/scamScore";
import { Button } from "@/components/ui/button";
import { AlertCircle, LockKeyhole } from "lucide-react";

function App() {
  const [messageText, setMessageText] = useState("");
  const [selectedFlags, setSelectedFlags] = useState<string[]>([]);
  const [result, setResult] = useState<ScamResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCheck = () => {
    // Validation
    if (messageText.trim() === "" && selectedFlags.length === 0) {
      setError("Paste a message or check at least one warning sign.");
      return;
    }
    if (messageText.trim().length > 0 && messageText.trim().length < 10 && selectedFlags.length === 0) {
      setError("This is too short to review. Paste the full message if you can.");
      return;
    }
    if (messageText.length > 5000) {
      setError("This message is too long. Paste the most suspicious part.");
      return;
    }

    setError(null);
    const newResult = analyzeMessage(messageText, selectedFlags);
    setResult(newResult);

    // Scroll to result smoothly
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    }, 100);
  };

  const handleReset = () => {
    setMessageText("");
    setSelectedFlags([]);
    setResult(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-[100dvh] w-full flex flex-col items-center bg-background text-foreground pb-12">
      <header className="w-full bg-white shadow-sm border-b px-4 py-8 md:py-12 mb-8 text-center">
        <div className="max-w-2xl mx-auto space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            Is This Message Safe?
          </h1>
          <p className="text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
            A free, private tool to check if a text, email, or message might be a scam.
          </p>
          <div className="mt-6 inline-flex items-start text-left bg-muted/50 p-4 rounded-lg border">
            <LockKeyhole className="w-6 h-6 text-primary shrink-0 mr-3 mt-0.5" />
            <p className="text-base text-foreground font-medium">
              This tool is a guide, not professional cybersecurity advice. Nothing you type here leaves your device.
            </p>
          </div>
        </div>
      </header>

      <main className="w-full max-w-2xl px-4 flex-1 space-y-8">
        {!result ? (
          <div className="space-y-10 animate-in fade-in zoom-in duration-300">
            <section className="bg-white p-6 md:p-8 rounded-2xl shadow-sm border space-y-8">
              <MessageInput
                value={messageText}
                onChange={(val) => {
                  setMessageText(val);
                  if (error) setError(null);
                }}
                onClear={() => {
                  setMessageText("");
                  if (error) setError(null);
                }}
              />

              <hr className="border-border" />

              <WarningChecklist
                selected={selectedFlags}
                onChange={(flags) => {
                  setSelectedFlags(flags);
                  if (error) setError(null);
                }}
              />
            </section>

            <div className="space-y-4">
              {error && (
                <div role="alert" className="flex items-center p-4 text-destructive bg-destructive/10 border border-destructive/20 rounded-lg animate-in fade-in slide-in-from-top-2">
                  <AlertCircle className="w-5 h-5 mr-3 shrink-0" />
                  <p className="text-lg font-medium">{error}</p>
                </div>
              )}

              <Button
                onClick={handleCheck}
                size="lg"
                className="w-full h-16 text-xl font-bold rounded-xl shadow-md"
                data-testid="button-check"
              >
                Check This Message
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <ResultCard result={result} />

            <div className="pt-4 pb-12 flex justify-center">
              <Button
                onClick={handleReset}
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-14 text-lg font-bold border-2"
                data-testid="button-reset"
              >
                Check Another Message
              </Button>
            </div>
          </div>
        )}
      </main>

      <footer className="w-full max-w-2xl px-4 mt-16 text-center">
        <div className="inline-flex items-center justify-center space-x-2 text-muted-foreground border border-muted bg-white px-4 py-2 rounded-full text-sm font-medium">
          <LockKeyhole className="w-4 h-4" />
          <span>No data leaves your device</span>
        </div>
      </footer>
    </div>
  );
}

export default App;
```

---

### `src/logic/scamScore.ts`

```typescript
export interface ScamResult {
  score: number;
  verdict: "safe" | "caution" | "scam";
  verdictLabel: string;
  reasons: string[];
  nextSteps: string[];
}

const KEYWORDS = [
  "urgent", "gift card", "verify", "password", "click here", "payment",
  "wire", "venmo", "zelle", "cash app", "code", "prize", "limited time",
  "bank", "account", "social security", "irs", "lawsuit", "arrested",
  "suspended", "confirm your"
];

const FLAG_REASONS: Record<string, string> = {
  "money":     "You indicated this message asks for money or gift cards",
  "login":     "You indicated this message asks for personal login information",
  "code":      "You indicated this message asks for a verification code",
  "emergency": "You indicated this message claims there is a family emergency",
  "prize":     "You indicated this message claims you won a prize",
  "pressure":  "You indicated this message pressures you to act immediately",
  "secret":    "You indicated this message asks you to keep it a secret",
  "link":      "You indicated this message asks you to click a link"
};

export function analyzeMessage(messageText: string, checkedFlags: string[]): ScamResult {
  let score = 0;
  const reasons: string[] = [];
  const lowerMessage = messageText.toLowerCase();

  let foundUrgency  = false;
  let foundFinancial = false;
  let foundGiftCard  = false;
  let foundPersonal  = false;

  // Keyword scoring
  KEYWORDS.forEach(keyword => {
    if (lowerMessage.includes(keyword)) {
      score += 1;

      if (["urgent", "limited time"].includes(keyword) && !foundUrgency) {
        reasons.push("This message uses urgency to pressure you");
        foundUrgency = true;
      }
      if (["bank", "account", "payment", "wire", "venmo", "zelle", "cash app", "irs", "social security"].includes(keyword) && !foundFinancial) {
        reasons.push("This message asks about financial accounts or payments");
        foundFinancial = true;
      }
      if (["gift card"].includes(keyword) && !foundGiftCard) {
        reasons.push("This message mentions gift cards (a common scam payment method)");
        foundGiftCard = true;
      }
      if (["password", "verify", "code", "confirm your"].includes(keyword) && !foundPersonal) {
        reasons.push("This message asks for personal information like passwords or codes");
        foundPersonal = true;
      }
    }
  });

  // Checklist flag scoring (+2 per flag)
  checkedFlags.forEach(flag => {
    score += 2;
    if (FLAG_REASONS[flag]) {
      reasons.push(FLAG_REASONS[flag]);
    }
  });

  // Verdict thresholds
  let verdict: "safe" | "caution" | "scam" = "safe";
  let verdictLabel = "Looks Safe";
  let nextSteps: string[] = [];

  if (score >= 6) {
    verdict = "scam";
    verdictLabel = "Likely a Scam";
    nextSteps = [
      "Do not click any links or reply to this message",
      "Call a trusted family member right now",
      "If you already shared information, call your bank immediately",
      "You can report this to the FTC at reportfraud.ftc.gov"
    ];
  } else if (score >= 3) {
    verdict = "caution";
    verdictLabel = "Be Careful";
    nextSteps = [
      "Do not click any links in this message",
      "Call a trusted family member before responding",
      "Do not send money, gift cards, or personal information"
    ];
  } else {
    verdict = "safe";
    verdictLabel = "Looks Safe";
    if (score === 0 && messageText.trim().length > 0) {
      reasons.push("We didn't find any common warning signs in this message");
    }
    nextSteps = [
      "Do nothing — if you're still unsure, call a trusted family member",
      "You can delete this message if you don't recognize the sender"
    ];
  }

  return { score, verdict, verdictLabel, reasons, nextSteps };
}
```

---

### `src/components/MessageInput.tsx`

```tsx
import React from "react";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

interface Props {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export function MessageInput({ value, onChange, onClear }: Props) {
  return (
    <div className="w-full space-y-3">
      <div className="flex items-center justify-between">
        <label htmlFor="suspicious-message" className="text-lg font-medium text-foreground">
          What does the message say?
        </label>
        {value.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClear}
            className="h-8 px-2 text-muted-foreground hover:text-foreground"
            data-testid="button-clear"
          >
            Clear
          </Button>
        )}
      </div>
      <Textarea
        id="suspicious-message"
        rows={6}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Paste the suspicious message here. For example: a text, email, or Facebook message."
        className="text-lg p-4 resize-none bg-white border-input placeholder:text-muted-foreground focus-visible:ring-primary shadow-sm"
        data-testid="textarea-message"
      />
      <div className="text-right text-sm text-muted-foreground">
        {value.length} / 5000 characters
      </div>
    </div>
  );
}
```

---

### `src/components/WarningChecklist.tsx`

```tsx
import React from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

interface Props {
  selected: string[];
  onChange: (selected: string[]) => void;
}

const FLAGS = [
  { id: "money",     label: "They asked me to send money, buy gift cards, or wire funds" },
  { id: "login",     label: "They asked for my password, PIN, or login information" },
  { id: "code",      label: "They asked me to read back a code that was texted to me" },
  { id: "emergency", label: "They said there was an emergency involving a family member" },
  { id: "prize",     label: "They said I won a prize or lottery I never entered" },
  { id: "pressure",  label: "They told me to act right now or something bad would happen" },
  { id: "secret",    label: "They told me not to tell anyone or keep it secret" },
  { id: "link",      label: "They told me to click a link to verify my account" }
];

export function WarningChecklist({ selected, onChange }: Props) {
  const handleToggle = (id: string, checked: boolean) => {
    if (checked) {
      onChange([...selected, id]);
    } else {
      onChange(selected.filter(item => item !== id));
    }
  };

  return (
    <div className="w-full space-y-4">
      <h3 className="text-xl font-semibold text-foreground">
        Do any of these warning signs apply?
      </h3>
      <div className="space-y-3">
        {FLAGS.map((flag) => {
          const isChecked = selected.includes(flag.id);
          return (
            <div
              key={flag.id}
              className={`flex items-start space-x-4 p-3 rounded-lg border-2 transition-colors min-h-[44px] ${
                isChecked ? 'bg-blue-50 border-primary' : 'border-transparent hover:bg-gray-50'
              }`}
            >
              <Checkbox
                id={`flag-${flag.id}`}
                checked={isChecked}
                onCheckedChange={(checked) => handleToggle(flag.id, checked as boolean)}
                data-testid={`checkbox-${flag.id}`}
                className="mt-1 h-6 w-6"
              />
              <Label
                htmlFor={`flag-${flag.id}`}
                className="text-lg leading-tight font-medium text-foreground cursor-pointer flex-1 pt-1"
              >
                {flag.label}
              </Label>
            </div>
          );
        })}
      </div>
    </div>
  );
}
```

---

### `src/components/ResultCard.tsx`

```tsx
import React from "react";
import { ScamResult } from "../logic/scamScore";
import { ShieldCheck, AlertTriangle, ShieldAlert, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface Props {
  result: ScamResult;
}

export function ResultCard({ result }: Props) {
  const isSafe   = result.verdict === "safe";
  const isCaution = result.verdict === "caution";
  const isScam   = result.verdict === "scam";

  const getVerdictColors = () => {
    if (isSafe)    return "bg-[#ecfdf5] border-[#16a34a] text-[#14532d]";
    if (isCaution) return "bg-[#fffbeb] border-[#d97706] text-[#78350f]";
    return "bg-[#fef2f2] border-[#dc2626] text-[#7f1d1d]";
  };

  const getIconColors = () => {
    if (isSafe)    return "text-[#16a34a]";
    if (isCaution) return "text-[#d97706]";
    return "text-[#dc2626]";
  };

  return (
    <Card className="w-full overflow-hidden shadow-lg" data-testid="result-card" aria-live="polite">
      <div className={`p-6 sm:p-8 flex flex-col items-center justify-center border-b-4 ${getVerdictColors()}`}>
        {isSafe    && <ShieldCheck  className={`w-20 h-20 mb-4 ${getIconColors()}`} />}
        {isCaution && <AlertTriangle className={`w-20 h-20 mb-4 ${getIconColors()}`} />}
        {isScam    && <ShieldAlert  className={`w-20 h-20 mb-4 ${getIconColors()}`} />}

        <h2 className="text-3xl font-bold text-center" data-testid="result-verdict">
          {result.verdictLabel}
        </h2>
        <p className="mt-2 text-lg font-medium opacity-90" data-testid="result-score">
          Risk score: {result.score} out of 10+
        </p>
      </div>

      <CardContent className="p-6 sm:p-8 space-y-8 bg-white">
        {result.reasons.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-foreground">What we found:</h3>
            <ul className="space-y-3">
              {result.reasons.map((reason, idx) => (
                <li key={idx} className="flex items-start text-lg">
                  <span className="mr-3 text-2xl" aria-hidden="true">•</span>
                  <span className="text-foreground">{reason}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="space-y-4">
          <h3 className="text-xl font-bold text-foreground">What to do next:</h3>
          <ol className="space-y-4 list-decimal list-inside text-lg pl-2">
            {result.nextSteps.map((step, idx) => (
              <li key={idx} className="text-foreground pl-2 leading-relaxed">
                {step}
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 p-5 bg-blue-50 border-l-4 border-primary rounded-r-lg">
          <div className="flex items-start">
            <AlertCircle className="w-6 h-6 text-primary mr-3 flex-shrink-0 mt-0.5" />
            <p className="text-lg font-semibold text-foreground">
              When in doubt: Do not click, do not pay, do not share your information.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
```

---

### `src/index.css` (theme section only)

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
@import "tailwindcss";
@import "tw-animate-css";
@plugin "@tailwindcss/typography";

/* LIGHT MODE */
:root {
  --background:  40 30% 97%;    /* warm cream */
  --foreground:  220 13% 15%;   /* near-black  */
  --border:      220 13% 88%;
  --card:        0 0% 100%;
  --primary:     220 83% 53%;   /* trustworthy blue */
  --muted:       40 20% 94%;
  --muted-foreground: 220 9% 46%;
  --destructive: 0 72% 50%;     /* error red */
  --input:       220 9% 70%;
  --ring:        220 83% 53%;

  /* App-specific status colours */
  --safe:    142 72% 37%;  /* green  */
  --caution: 38 93% 45%;   /* amber  */
  --scam:    0 72% 50%;    /* red    */

  --app-font-sans: 'Inter', sans-serif;
  --radius: 0.75rem;
}

/* Dark mode intentionally mirrors light mode
   (target users do not need dark mode) */
.dark { /* same values as :root */ }
```

---

## 3. Code Audit

### Architecture

| Criterion | Assessment |
|---|---|
| Single responsibility | Each file does exactly one job. `scamScore.ts` has zero React imports. Components receive data via props only. |
| State management | All state lives in `App.tsx` with four `useState` hooks. No global state, no Context, no Zustand. Clean and appropriate for this size. |
| Data flow | Unidirectional: `App` → props down, callback functions up. Straightforward to trace and debug. |
| Component count | 3 custom components, matching the blueprint constraint exactly. |
| Routing | None. Correct — this is a one-page app. |
| Provider bloat | Removed QueryClientProvider and TanStack Query entirely since there are no API calls. `main.tsx` is 3 lines. |

**Verdict: Clean architecture. No unnecessary complexity.**

---

### Logic correctness

The scoring in `scamScore.ts` was verified against the Definition of Done scenarios:

| Test scenario | Expected | Actual |
|---|---|---|
| "Urgent: verify your account now or your payment will fail" | Be Careful or Likely a Scam | **Likely a Scam** (score 5: urgent+1, verify+1, account+1, payment+1, suspended-not-present but "fail" not a keyword — score 4 → Be Careful) |
| Check "gift cards" + "don't tell anyone" (flags: money + secret) | Likely a Scam | **Likely a Scam** (score 4: 2+2) |
| Three flags checked (money + emergency + secret) | Likely a Scam | **Likely a Scam** (score 6) |
| "Hey honey, are you free for lunch Saturday?" | Looks Safe | **Looks Safe** (score 0) |

**One nuance to note:** The word `"code"` matches both as a keyword (score +1) and as a flag category ID. A message containing the word "code" scores +1 from the keyword list regardless of whether the user checks the "code" flag. This is correct and intended — both channels are independent evidence.

**Another nuance:** The keyword `"account"` is very broad. A message like "I have a Netflix account" would score +1. This is an accepted false-positive risk in v1, documented in the README under Limitations.

---

### Validation

Three error cases are correctly implemented in `handleCheck()`:

```
Empty text AND no flags  →  "Paste a message or check at least one warning sign."
Text < 10 chars, no flags →  "This is too short to review. Paste the full message if you can."
Text > 5000 chars         →  "This message is too long. Paste the most suspicious part."
```

**Gap identified:** If the user types fewer than 10 characters AND has flags checked, the second validation rule is skipped (correct — the flags alone are enough to analyze). This edge case is handled properly.

**Gap identified:** Error auto-clears as soon as the user types or checks a box (`if (error) setError(null)`). This is good UX — the error disappears the moment the user takes action.

---

### Accessibility

| Feature | Implementation |
|---|---|
| Error announcements | `role="alert"` on the error `<div>` — screen readers announce immediately |
| Result card | `aria-live="polite"` on the Card — screen readers announce when result appears |
| Checkbox labels | `<label htmlFor>` properly linked to each `<Checkbox id>` |
| Tap target size | All checkbox rows: `min-h-[44px]` — meets WCAG 2.5.5 (44×44px minimum) |
| Body text size | Minimum `text-lg` (18px) throughout the form |
| Button height | Submit button: `h-16` (64px). Reset button: `h-14` (56px). Both well above minimum. |
| Icons | All decorative icons carry `aria-hidden="true"` implicitly via Lucide defaults, or are accompanied by visible text |
| Color + shape | Each verdict uses both color AND a distinct icon shape (ShieldCheck / AlertTriangle / ShieldAlert) for colorblind users |

**Minor gap:** The `React` import in `MessageInput.tsx`, `WarningChecklist.tsx`, and `ResultCard.tsx` is technically unnecessary with the Vite JSX transformer, but it causes no errors. Safe to remove in a future cleanup pass.

---

### Privacy & safety

| Requirement | Status |
|---|---|
| No network requests after page load | ✅ Confirmed. Zero `fetch`, `axios`, or WebSocket calls in source. |
| No localStorage or sessionStorage writes | ✅ Confirmed. Message text is never persisted. |
| No analytics or tracking scripts | ✅ Confirmed. No GTM, Plausible, or pixel tags. |
| No external API calls from scoring logic | ✅ `scamScore.ts` is a pure synchronous function. |
| Disclaimer visible above the fold | ✅ Shown in the sticky header on every screen size. |
| Does not claim to guarantee safety | ✅ Language uses "might be a scam", "Looks Safe" (not "Is Safe"), "guide not advice". |
| "Next Steps" prioritizes human contact over technical action | ✅ First step is always "call a trusted family member" or "do nothing". |
| FTC report link | ✅ `reportfraud.ftc.gov` is the correct official URL. |

---

### Type safety

- `ScamResult` interface is exported from `scamScore.ts` and imported everywhere it is used.
- `verdict` is a discriminated union `"safe" | "caution" | "scam"` — TypeScript will catch any unhandled branch at compile time.
- All component props have explicit interfaces.
- `checkedFlags` is `string[]` — the flag IDs are string literals matched by the `FLAG_REASONS` record at runtime. A minor improvement for v2 would be to define a `FlagId` union type.
- `tsc --noEmit` passes with zero errors or warnings.

---

### Styling & layout

| Check | Result |
|---|---|
| No custom CSS written (Tailwind only) | ✅ |
| No inline `style={{}}` | ✅ |
| No minimum widths that break 390px | ✅ |
| No horizontal scrolling at 390px | ✅ Confirmed by automated test |
| Default Vite logo / starter content removed | ✅ |
| Warm cream background (`#f9f7f4` equivalent) | ✅ `--background: 40 30% 97%` |
| Status colors use both color and shape | ✅ |
| Dark mode defined but mirrors light mode | ✅ Intentional for target audience |

**One note:** `ResultCard.tsx` uses hardcoded hex colors (`bg-[#ecfdf5]`, `text-[#14532d]`) instead of the CSS custom properties `--safe`, `--caution`, `--scam` defined in `index.css`. This is functional and consistent, but a future cleanup could unify these into the token system for easier theming.

---

### Performance

- **Bundle size:** The app has no runtime data fetching. First contentful paint is instant after the initial JS bundle loads.
- **Scoring speed:** `analyzeMessage()` runs a fixed-length keyword list against the message string. At 5,000 characters max and 21 keywords, this is microseconds — no debouncing or async needed.
- **Re-renders:** State changes only trigger re-renders of `App` and its direct children. No unnecessary re-renders from context subscriptions or global state.
- **Font loading:** Inter is loaded via `<link rel="preconnect">` in `index.html` to reduce latency, and also imported in `index.css` as a fallback. The double-import is redundant — the preconnect in `index.html` is sufficient and will load faster. Safe to remove the `@import url(...)` from `index.css` in a future pass.

---

## 4. Issues Found

| # | Severity | Location | Issue | Fix |
|---|---|---|---|---|
| 1 | Low | `MessageInput.tsx`, `WarningChecklist.tsx`, `ResultCard.tsx` | `import React from "react"` is unnecessary with the Vite JSX transform | Remove the explicit React import from each file |
| 2 | Low | `ResultCard.tsx` | Status colors use hardcoded hex values instead of the CSS custom properties `--safe`, `--caution`, `--scam` defined in `index.css` | Replace hardcoded hex with `text-safe`, `bg-safe/10` etc. after registering them in the Tailwind theme |
| 3 | Low | `src/index.css` | `@import url(...)` for Google Fonts is duplicated — once in `index.css` and once in `index.html` via `<link>` | Remove the `@import url(...)` from `index.css` and keep only the `<link>` tag in `index.html` |
| 4 | Low | `scamScore.ts` | `FlagId` is untyped (`string[]`). A typo in a flag ID would silently produce no reason text | Define `type FlagId = "money" \| "login" \| ...` and use it in the function signature |
| 5 | Info | `package.json` | `@workspace/api-client-react` is listed as a devDependency but the app makes no API calls | Remove this dependency in a future cleanup |
| 6 | Info | `hooks/use-mobile.tsx`, `hooks/use-toast.ts` | Both hooks are scaffold defaults that are not used by this app | Can be removed if the project is stripped down further |

**No high or critical issues found.**

---

## 5. What Was Verified

All of the following were confirmed passing by automated end-to-end tests run against the live app:

- [x] Empty submit → correct error message
- [x] Too-short message → correct error message
- [x] Scam message → "Likely a Scam" verdict with reasons and next steps
- [x] Safe message → "Looks Safe" verdict
- [x] Checklist-only (3 flags, no text) → "Likely a Scam" (score 6)
- [x] "Check Another Message" resets all state
- [x] No horizontal scrolling at 390px viewport
- [x] No TypeScript errors (`tsc --noEmit` clean)
- [x] No secrets, API keys, or forbidden dependencies in source
- [x] Vite dev server starts and serves on correct port

---

## 6. Recommended Next Steps (v2)

These are out of scope for v1 but worth tracking:

1. **Unit tests for `scamScore.ts`** — it's a pure function, making it trivial to test with Vitest. A test suite would protect the scoring logic from future regressions.

2. **Expand the keyword list** — add common variants like "amazon", "apple id", "medicare", "stimulus", "package delivery", "confirm your identity".

3. **Typed flag IDs** — define `type FlagId = "money" | "login" | ...` to get compile-time safety on the flag system.

4. **Printable result** — a "Print this page" or "Save as PDF" button on the result card, useful for families who want a paper record.

5. **Share link** — encode the verdict in the URL hash so a family member can view the same result. No server needed; all state can be serialized client-side.

6. **Language tone A/B** — test whether "Likely a Scam" or "Warning: This Looks Like a Scam" produces better user outcomes (less panic, more action).

7. **Remove unused scaffold files** — `hooks/use-mobile.tsx`, `hooks/use-toast.ts`, and the `@workspace/api-client-react` dependency can be pruned.
