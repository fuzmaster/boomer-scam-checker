import { useState } from "react";
import { AlertCircle, RotateCcw, Search, ShieldCheck } from "lucide-react";
import { MessageInput } from "./components/MessageInput";
import { ResultCard } from "./components/ResultCard";
import { WarningChecklist } from "./components/WarningChecklist";
import { analyzeMessage, type FlagId, type ScamResult } from "./logic/scamScore";

const EMPTY_ERROR = "Paste a message or check at least one warning sign.";
const SHORT_ERROR = "This is too short to review. Paste the full message if you can.";
const LONG_ERROR = "This message is too long. Paste the most suspicious part.";

export default function App() {
  const [message, setMessage] = useState("");
  const [selectedFlags, setSelectedFlags] = useState<FlagId[]>([]);
  const [result, setResult] = useState<ScamResult | null>(null);
  const [error, setError] = useState("");

  function handleMessageChange(nextMessage: string) {
    setMessage(nextMessage);
    setError("");
    setResult(null);
  }

  function handleFlagsChange(nextFlags: FlagId[]) {
    setSelectedFlags(nextFlags);
    setError("");
    setResult(null);
  }

  function handleCheck() {
    const trimmedMessage = message.trim();

    if (trimmedMessage.length === 0 && selectedFlags.length === 0) {
      setError(EMPTY_ERROR);
      setResult(null);
      return;
    }

    if (trimmedMessage.length > 0 && trimmedMessage.length < 10 && selectedFlags.length === 0) {
      setError(SHORT_ERROR);
      setResult(null);
      return;
    }

    if (message.length > 5000) {
      setError(LONG_ERROR);
      setResult(null);
      return;
    }

    setError("");
    setResult(analyzeMessage(message, selectedFlags));
  }

  function handleReset() {
    setMessage("");
    setSelectedFlags([]);
    setResult(null);
    setError("");
  }

  return (
    <main className="min-h-screen overflow-x-hidden bg-white text-clearview-text">
      <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-clearview border-2 border-clearview-border bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <div className="rounded-clearview bg-clearview-blue p-3 text-white">
                <ShieldCheck className="h-8 w-8" aria-hidden="true" />
              </div>
              <div className="space-y-2">
                <p className="text-base font-bold uppercase tracking-wide text-clearview-blue">Private browser check</p>
                <h1 className="text-4xl font-extrabold leading-tight text-clearview-text sm:text-5xl">
                  Boomer Scam Checker
                </h1>
              </div>
            </div>

            <p className="max-w-3xl text-xl leading-8 text-clearview-muted">
              Paste a suspicious text, email, or social media message to check for common scam red flags before you
              click, reply, send money, or share personal information.
            </p>

            <div className="rounded-clearview border-2 border-clearview-blue bg-clearview-highlight p-4 text-lg font-semibold leading-7 text-clearview-text">
              Privacy note: all checking happens locally in your browser. Your message is not uploaded, saved, or sent
              anywhere.
            </div>
          </div>
        </header>

        <section className="rounded-clearview border-2 border-clearview-border bg-white p-5 shadow-sm sm:p-7">
          <div className="space-y-8">
            <MessageInput value={message} onChange={handleMessageChange} onClear={() => handleMessageChange("")} />
            <div className="h-px bg-clearview-border" />
            <WarningChecklist selected={selectedFlags} onChange={handleFlagsChange} />
          </div>
        </section>

        <div className="space-y-4">
          {error ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-clearview border-2 border-clearview-red bg-red-50 p-4 text-lg font-bold leading-7 text-clearview-red"
            >
              <AlertCircle className="mt-1 h-6 w-6 shrink-0" aria-hidden="true" />
              <p>{error}</p>
            </div>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCheck}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-clearview bg-clearview-blue px-6 py-4 text-xl font-extrabold text-white shadow-sm transition hover:bg-clearview-blue-dark focus:outline-none focus:ring-4 focus:ring-clearview-highlight"
            >
              <Search className="h-6 w-6" aria-hidden="true" />
              Check Message
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-clearview border-2 border-clearview-border bg-white px-6 py-4 text-xl font-extrabold text-clearview-text transition hover:bg-clearview-highlight focus:outline-none focus:ring-4 focus:ring-clearview-highlight sm:w-auto"
            >
              <RotateCcw className="h-6 w-6" aria-hidden="true" />
              Reset
            </button>
          </div>
        </div>

        {result ? <ResultCard result={result} /> : null}

        <footer className="rounded-clearview border-2 border-clearview-border bg-white p-5 text-lg leading-7 text-clearview-muted shadow-sm">
          <p>
            Safety disclaimer: this tool is a guide and cannot guarantee whether something is safe or a scam. When in
            doubt, pause before acting and verify through a known phone number or official website.
          </p>
        </footer>
      </div>
    </main>
  );
}
