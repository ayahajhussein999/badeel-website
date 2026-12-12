export default function Button({
  children,
  variant = "filled",
  bgColor = "bg-accent",
  textColor = "text-primary",
  borderColor = "",
  size = "md",
  shape = "pill",
  icon = null,
  type = "button",
  className = "",
  onClick,
  disabled = false,
}) {
  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const shapes = {
    pill: "rounded-full",
    rounded: "rounded-xl",
  };

  const variants = {
    filled: `${bgColor} ${borderColor}`,
    outline: `bg-transparent border ${borderColor || "border-primary"}`,
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex items-center justify-center gap-2 
        whitespace-nowrap font-bold
        ${sizes[size]}
        ${shapes[shape]}
        ${variants[variant]}
        ${textColor}
        transition-all duration-200
       hover:-translate-y-1 hover:scale-[1.02] transition-transform duration-300
        active:scale-95
        disabled:opacity-50 disabled:cursor-not-allowed
        ${className}`}
      
    >
      {children}
      {icon && <span className="inline-flex items-center">{icon}</span>}
    </button>
  );
}