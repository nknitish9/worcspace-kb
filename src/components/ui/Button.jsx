// src/components/ui/Button.jsx

/**
 * Reusable Button component.
 * @param {{ variant?: 'primary'|'ghost'; children: React.ReactNode; onClick?: () => void; type?: string; className?: string; disabled?: boolean }} props
 */
export default function Button({
  variant = "primary",
  children,
  onClick,
  type = "button",
  className = "",
  disabled = false,
}) {
  const base =
    "inline-flex items-center gap-1.5 font-semibold rounded-lg transition-all duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-primary hover:bg-primary-hover text-white px-4 py-2 text-[13.5px] shadow-sm hover:-translate-y-px active:translate-y-0",
    ghost:
      "bg-transparent hover:bg-gray-100 text-gray-500 px-2 py-1 text-sm",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
}
