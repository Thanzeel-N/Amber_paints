import { ChevronDown, Search, X } from "lucide-react";

export function SearchField({ value, placeholder, onChange }: {
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative min-w-0">
      <Search aria-hidden className="pointer-events-none absolute top-3.5 left-4 size-5 text-primary" />
      <input
        type="text"
        aria-label={placeholder}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-12 w-full rounded-full border border-border-subtle bg-surface px-12 text-base placeholder:text-primary focus:border-accent"
      />
      {value && (
        <button aria-label="Clear search" onClick={() => onChange("")} className="absolute top-0 right-0 grid size-12 cursor-pointer place-items-center">
          <X className="size-4" />
        </button>
      )}
    </div>
  );
}

export function FilterSelect({ label, value, options, onChange }: {
  label: string;
  value: string;
  options: readonly string[];
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative min-w-0">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`h-12 w-full cursor-pointer appearance-none truncate rounded-full border pr-10 pl-5 text-sm font-medium hover:border-primary ${value ? "border-foreground bg-foreground text-white" : "border-border-subtle bg-surface"}`}
      >
        <option value="">{label}</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
      <ChevronDown aria-hidden className={`pointer-events-none absolute top-4 right-4 size-4 ${value ? "text-white" : "text-primary"}`} />
    </div>
  );
}

export function ResultCount({ count, noun, active, reset }: {
  count: number;
  noun: string;
  active: boolean;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-14 items-center justify-between text-sm text-primary">
      <span role="status">{count} {noun}{count === 1 ? "" : "s"}</span>
      {active && (
        <button onClick={reset} className="flex min-h-11 cursor-pointer items-center gap-1.5 font-semibold text-accent hover:underline">
          <X className="size-4" /> Clear filters
        </button>
      )}
    </div>
  );
}
