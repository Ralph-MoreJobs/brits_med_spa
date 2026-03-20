import { forwardRef } from "react";

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  hint?: string;
  error?: string;
  options: { value: string; label: string }[];
  placeholder?: string;
}

const FormSelect = forwardRef<HTMLSelectElement, FormSelectProps>(
  ({ label, hint, error, id, options, placeholder, className = "", ...props }, ref) => {
    const selectId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className={`flex flex-col gap-1.5 ${className}`}>
        <label
          htmlFor={selectId}
          className="text-[11px] font-bold uppercase tracking-[0.15em] text-parchment-700"
        >
          {label}
        </label>
        <select
          ref={ref}
          id={selectId}
          className={`w-full appearance-none rounded-lg border bg-white px-4 py-[13px] font-body text-[15px] text-parchment-950 transition-all duration-200 focus:outline-none ${
            error
              ? "border-[#C04040] shadow-[0_0_0_3px_rgba(192,64,64,0.12)]"
              : "border-parchment-300 focus:border-terracotta-500 focus:shadow-[0_0_0_3px_var(--primitive-terracotta-100)]"
          }`}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
          {...props}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {hint && !error && (
          <p id={`${selectId}-hint`} className="text-xs text-parchment-500">
            {hint}
          </p>
        )}
        {error && (
          <p id={`${selectId}-error`} role="alert" className="text-xs text-[#C04040]">
            {error}
          </p>
        )}
      </div>
    );
  }
);

FormSelect.displayName = "FormSelect";
export default FormSelect;
