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
        <h2 id="warning-heading" className="text-2xl font-bold text-slate-950">
          Check any warning signs
        </h2>
        <p className="text-lg leading-7 text-slate-700">
          If any of these are true, check the box.
        </p>
      </div>

      <div className="space-y-3">
        {WARNING_FLAGS.map((flag) => (
          <label
            key={flag.id}
            className="flex cursor-pointer gap-3 rounded-lg border-2 border-slate-200 bg-white p-4 text-slate-950 transition hover:border-blue-300 hover:bg-blue-50"
          >
            <input
              type="checkbox"
              checked={selected.includes(flag.id)}
              onChange={() => toggleFlag(flag.id)}
              className="mt-1 h-6 w-6 shrink-0 rounded border-slate-400 text-blue-700 focus:ring-4 focus:ring-blue-100"
            />
            <span className="text-lg font-semibold leading-7">{flag.label}</span>
          </label>
        ))}
      </div>
    </section>
  );
}
