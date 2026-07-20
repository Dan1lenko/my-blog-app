import { type InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  icon?: React.ReactNode;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, icon, className = "", id, ...props }, ref) => {
    const inputId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-1.5">
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-text-secondary uppercase tracking-wider"
        >
          {label}
        </label>
        <div className="relative">
          {icon && (
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted">
              {icon}
            </span>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`
              w-full bg-surface-card border rounded-lg px-4 py-3
              text-text-primary placeholder:text-text-muted
              transition-all duration-200
              focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent
              disabled:opacity-50 disabled:cursor-not-allowed
              ${icon ? "pl-11" : ""}
              ${error ? "border-danger focus:ring-danger/40 focus:border-danger" : "border-border-subtle hover:border-border-medium"}
              ${className}
            `}
            {...props}
          />
        </div>
        {error && (
          <p className="text-sm text-danger flex items-center gap-1.5 animate-slide-down">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
