export default function InputField({
  label,
  name,
  type = "text",
  placeholder = "",
  value,
  onChange,
  error,
  required = false,
  disabled = false,
  className = "",
  ...props
}) {
  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label
          htmlFor={name}
          className="text-sm font-medium text-primary"
        >
          {label}
          {required && <span className="text-error"> *</span>}
        </label>
      )}

      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        disabled={disabled}
        aria-invalid={Boolean(error)}
        className={`
          w-full rounded-xl border bg-input px-4 py-3
          text-sm text-primary outline-none transition-all
          placeholder:text-muted
          focus:border-secondary focus:ring-1 focus:ring-secondary
          disabled:cursor-not-allowed disabled:opacity-60
          ${error ? "border-error" : "border-border"}
          ${className}`
        }
        {...props}
      />

      {error && (
        <span className="text-xs text-error">
          {error}
        </span>
      )}
    </div>
  );
}