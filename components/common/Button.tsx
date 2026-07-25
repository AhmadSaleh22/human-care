"use client";

interface ButtonProps {
  children: React.ReactNode;
  type?: "button" | "submit" | "reset";
  variant?: "primary" | "secondary" | "danger" | "outline" | "outline-light";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
}

export default function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  isLoading = false,
  disabled = false,
  onClick,
  className = "",
}: ButtonProps) {
  const variants = {
    primary: "bg-[var(--action-green)] text-white shadow-[0_16px_40px_rgba(25,167,81,0.24)] hover:-translate-y-0.5 hover:bg-[#149247]",
    secondary: "bg-[#0f8a44] text-white shadow-[0_16px_36px_rgba(15,138,68,0.2)] hover:-translate-y-0.5 hover:bg-[#0b7037]",
    danger: "bg-red-600 text-white hover:-translate-y-0.5 hover:bg-red-700",
    outline: "border border-[rgba(25,167,81,0.25)] bg-white/70 text-[var(--action-green)] backdrop-blur-sm hover:-translate-y-0.5 hover:bg-[var(--action-green)] hover:text-white",
    "outline-light": "border border-white/60 bg-white/10 text-white backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white hover:text-[#0f8a44]",
  };

  const sizes = {
    sm: "px-3.5 py-2 text-sm rounded-xl",
    md: "px-5 py-3 text-base rounded-2xl",
    lg: "px-7 py-4 text-lg rounded-2xl",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={`${variants[variant]} ${sizes[size]} inline-flex items-center justify-center gap-2 font-semibold tracking-wide transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    >
      {isLoading && (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}
      {children}
    </button>
  );
}