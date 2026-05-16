export function FieldLabel({
  label,
  children
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-shopify-text">{label}</span>
      {children}
    </label>
  );
}

export function SelectControl<T extends string>({
  value,
  onChange,
  options,
  label
}: {
  value: T;
  onChange: (value: T) => void;
  options: readonly T[];
  label: string;
}) {
  return (
    <FieldLabel label={label}>
      <select
        className="h-9 w-full rounded-md border border-shopify-border bg-white px-3 text-sm text-shopify-text shadow-sm"
        onChange={(event) => onChange(event.target.value as T)}
        value={value}
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FieldLabel>
  );
}

export function NumberField({
  label,
  value,
  onChange,
  suffix,
  min = 0,
  step = 0.1
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  suffix?: string;
  min?: number;
  step?: number;
}) {
  return (
    <FieldLabel label={label}>
      <div className="flex h-9 overflow-hidden rounded-md border border-shopify-border bg-white shadow-sm">
        <input
          className="min-w-0 flex-1 px-3 text-sm outline-none"
          min={min}
          onChange={(event) => onChange(Number(event.target.value))}
          step={step}
          type="number"
          value={value}
        />
        {suffix ? (
          <span className="flex items-center border-l border-shopify-border bg-[#F7F7F7] px-3 text-sm text-shopify-secondary">
            {suffix}
          </span>
        ) : null}
      </div>
    </FieldLabel>
  );
}

export function SliderControl({
  label,
  value,
  min,
  max,
  step,
  onChange,
  format
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  format: (value: number) => string;
}) {
  return (
    <div className="rounded-lg border border-shopify-border bg-white px-4 py-3">
      <div className="mb-2 flex items-center justify-between gap-3">
        <label className="text-sm font-semibold text-shopify-text">{label}</label>
        <span className="rounded-md bg-[#F1F2F3] px-2 py-1 text-sm font-semibold">
          {format(value)}
        </span>
      </div>
      <input
        aria-label={label}
        className="w-full"
        max={max}
        min={min}
        onChange={(event) => onChange(Number(event.target.value))}
        step={step}
        type="range"
        value={value}
      />
      <div className="mt-1 flex justify-between text-xs text-shopify-secondary">
        <span>{format(min)}</span>
        <span>{format(max)}</span>
      </div>
    </div>
  );
}
