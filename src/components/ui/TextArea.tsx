import { type TextareaHTMLAttributes, forwardRef } from "react";

interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
  ({ label, error, className = "", id, ...props }, ref) => {
    const textareaId = id || label.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="space-y-1.5">
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-text-secondary uppercase tracking-wider"
        >
          {label}
        </label>
        <textarea
          ref={ref}
          id={textareaId}
          className={`
            w-full bg-surface-card border rounded-lg px-4 py-3
            text-text-primary placeholder:text-text-muted
            transition-all duration-200 resize-y min-h-[160px]
            focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? "border-danger focus:ring-danger/40 focus:border-danger" : "border-border-subtle hover:border-border-medium"}
            ${className}
          `}
          {...props}
        />
        {error && (
          <p className="text-sm text-danger flex items-center gap-1.5 animate-slide-down">
            {error}
          </p>
        )}
      </div>
    );
  }
);

TextArea.displayName = "TextArea";

export default TextArea;
