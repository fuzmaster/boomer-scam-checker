import { AlertTriangle, CheckCircle2, ShieldAlert } from "lucide-react";
import type { ScamResult, Verdict } from "../logic/scamScore";

interface ResultCardProps {
  result: ScamResult;
}

const verdictStyles: Record<
  Verdict,
  {
    card: string;
    badge: string;
    icon: JSX.Element;
    summary: string;
  }
> = {
  "Looks Safe": {
    card: "border-clearview-green bg-green-50",
    badge: "bg-clearview-green text-white",
    icon: <CheckCircle2 className="h-9 w-9" aria-hidden="true" />,
    summary:
      "No strong warning signs were found. Still be careful with private information unless you trust the sender.",
  },
  "Be Careful": {
    card: "border-clearview-warning bg-amber-50",
    badge: "bg-clearview-warning text-white",
    icon: <AlertTriangle className="h-9 w-9" aria-hidden="true" />,
    summary:
      "This looks suspicious. Pause before acting and verify it another way.",
  },
  "Likely Scam": {
    card: "border-clearview-red bg-red-50",
    badge: "bg-clearview-red text-white",
    icon: <ShieldAlert className="h-9 w-9" aria-hidden="true" />,
    summary:
      "Strong red flags were found. Do not click, reply, pay, buy gift cards, or share codes.",
  },
};

export function ResultCard({ result }: ResultCardProps) {
  const styles = verdictStyles[result.verdict];

  return (
    <section className={`rounded-clearview border-2 p-5 shadow-sm sm:p-6 ${styles.card}`} aria-labelledby="result-heading">
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="text-clearview-text">{styles.icon}</div>
            <div className="space-y-2">
              <p className="text-base font-bold uppercase tracking-wide text-clearview-muted">Verdict</p>
              <h2 id="result-heading" className="text-3xl font-extrabold text-clearview-text">
                {result.verdict}
              </h2>
            </div>
          </div>
          <div className={`w-full rounded-clearview px-4 py-3 text-center sm:w-auto ${styles.badge}`}>
            <p className="text-base font-bold uppercase tracking-wide">Risk Score</p>
            <p className="text-3xl font-extrabold">{result.score}</p>
          </div>
        </div>

        <p className="text-xl font-semibold leading-8 text-clearview-text">{styles.summary}</p>

        <div className="space-y-3">
          <h3 className="text-2xl font-bold text-clearview-text">Reasons</h3>
          <ul className="space-y-3">
            {result.reasons.map((reason) => (
              <li key={reason} className="rounded-clearview bg-white px-4 py-3 text-lg leading-7 text-clearview-text shadow-sm">
                {reason}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-2xl font-bold text-clearview-text">Next Steps</h3>
          <ol className="list-decimal space-y-3 pl-6">
            {result.nextSteps.map((step) => (
              <li key={step} className="pl-1 text-lg font-semibold leading-7 text-clearview-text">
                {step}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
