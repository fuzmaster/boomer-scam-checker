import { Eraser } from "lucide-react";

interface MessageInputProps {
  value: string;
  onChange: (value: string) => void;
  onClear: () => void;
}

export function MessageInput({ value, onChange, onClear }: MessageInputProps) {
  return (
    <section className="space-y-4" aria-labelledby="message-heading">
      <div className="space-y-2">
        <h2 id="message-heading" className="text-2xl font-bold text-clearview-text">
          Paste the suspicious message
        </h2>
        <p className="text-lg leading-7 text-clearview-muted">
          You can paste a text, email, or social media message here.
        </p>
      </div>

      <label htmlFor="message" className="sr-only">
        Suspicious message
      </label>
      <textarea
        id="message"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="min-h-48 w-full resize-y rounded-clearview border-2 border-clearview-border bg-white px-4 py-3 text-lg leading-7 text-clearview-text shadow-sm outline-none transition focus:border-clearview-blue focus:ring-4 focus:ring-clearview-highlight"
        placeholder="Paste the message here..."
        maxLength={5500}
      />

      <div className="flex flex-col gap-3 text-base text-clearview-muted sm:flex-row sm:items-center sm:justify-between">
        <p aria-live="polite">{value.length.toLocaleString()} of 5,000 characters</p>
        <button
          type="button"
          onClick={onClear}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-clearview border-2 border-clearview-border bg-white px-4 py-3 text-lg font-bold text-clearview-text transition hover:bg-clearview-highlight focus:outline-none focus:ring-4 focus:ring-clearview-highlight disabled:cursor-not-allowed disabled:opacity-50"
          disabled={value.length === 0}
        >
          <Eraser className="h-5 w-5" aria-hidden="true" />
          Clear message
        </button>
      </div>
    </section>
  );
}
