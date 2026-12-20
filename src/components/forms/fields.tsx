import { cn } from "@/lib/utils";

const control =
  "w-full rounded-xl border border-line bg-white px-3.5 py-2.5 text-[13.5px] text-forest-950 placeholder:text-ink-soft/45 transition-colors focus:border-forest-600 focus:outline-none focus:ring-2 focus:ring-forest-600/15 disabled:opacity-60";

export function Field({
  label,
  htmlFor,
  required,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 flex items-center gap-1 text-[12px] font-medium text-forest-900">
        {label}
        {required ? <span className="text-gold-600">*</span> : null}
      </label>
      {children}
      {hint && !error ? <p className="mt-1.5 text-[11px] text-ink-soft/70">{hint}</p> : null}
      {error ? <p className="mt-1.5 text-[11px] text-red-600">{error}</p> : null}
    </div>
  );
}

export function TextInput({
  className,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(control, className)} {...props} />;
}

export function TextArea({
  className,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(control, "min-h-28 resize-y", className)} {...props} />;
}

export function Select({
  className,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(control, "appearance-none bg-white pr-9", className)} {...props}>
      {children}
    </select>
  );
}

export function FileInput({
  className,
  ...props
}: React.ComponentPropsWithRef<"input">) {
  return (
    <input
      type="file"
      className={cn(
        "w-full cursor-pointer rounded-xl border border-dashed border-line bg-cream-50 px-3.5 py-3 text-[12.5px] text-ink-soft file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-forest-800 file:px-3 file:py-1.5 file:text-[11.5px] file:font-medium file:text-cream-50 hover:border-forest-600/40",
        className,
      )}
      {...props}
    />
  );
}

export function FormSuccess({
  title,
  description,
  onReset,
}: {
  title: string;
  description: string;
  onReset: () => void;
}) {
  return (
    <div className="rounded-2xl border border-forest-600/20 bg-forest-800/[0.04] p-8 text-center">
      <span className="mx-auto grid size-12 place-items-center rounded-full bg-forest-800 text-gold-400">
        <svg viewBox="0 0 24 24" fill="none" className="size-6" aria-hidden="true">
          <path d="M5 12.5l4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <h3 className="mt-4 font-display text-[1.15rem] font-semibold text-forest-950">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-ink-soft">{description}</p>
      <button
        type="button"
        onClick={onReset}
        className="mt-5 rounded-full border border-line bg-white px-4 py-2 text-[12.5px] font-medium text-forest-900 transition-colors hover:bg-cream-100"
      >
        Submit another response
      </button>
    </div>
  );
}
