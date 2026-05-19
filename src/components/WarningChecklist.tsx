import { WARNING_FLAGS, type FlagId } from "../logic/scamScore";

interface WarningChecklistProps {
  selected: FlagId[];
  onChange: (selected: FlagId[]) => void;
}

export function WarningChecklist({ selected, onChange }: WarningChecklistProps) {
  function toggleFlag(flagId: FlagId) {
    if (selected.includes(flagId)) {
      onChange(selected.filter((id) => id !== flagId));
      return;
    }

    onChange([...selected, flagId]);
  }

  return (
    <section className="space-y-4" aria-labelledby="warning-heading">
      <div className="space-y-2">
        <h2 id="warning-heading" className="text-2xl font-bold text-clearview-text">
          Check any warning signs
        </h2>
        <p className="text-lg leading-7 text-clearview-muted">
          If any of these are true, check the box.
        </p>
      </div>

      <div className="space-y-3">
        {WARNING_FLAGS.map((flag) => (
          <label
            key={flag.id}
            className="flex min-h-12 cursor-pointer gap-3 rounded-clearview border-2 border-clearview-border bg-white p-4 text-clearview-text transition hover:border-clearview-blue hover:bg-clearview-highlight"
          >
            <input
              type="checkbox"
              checked={selected.includes(flag.id)}
              onChange={() => toggleFlag(flag.id)}
              className="mt-1 h-6 w-6 shrink-0 rounded border-clearview-border text-clearview-blue focus:ring-4 focus:ring-clearview-highlight"
            />
            <span className="text-lg font-semibold leading-7">{flag.label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
