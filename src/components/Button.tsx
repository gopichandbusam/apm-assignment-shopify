type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "plain" | "danger";
};

export function Button({
  children,
  className = "",
  variant = "secondary",
  ...props
}: ButtonProps) {
  const variants = {
    primary:
      "border-[#005C45] bg-[#005C45] text-white shadow-sm hover:bg-[#004C3F]",
    secondary:
      "border-shopify-border bg-white text-shopify-text shadow-sm hover:bg-shopify-hover",
    plain:
      "border-transparent bg-transparent text-[#005BD3] hover:bg-[#F1F2F3]",
    danger:
      "border-[#D72C0D] bg-white text-[#D72C0D] shadow-sm hover:bg-[#FFECEB]"
  };

  return (
    <button
      className={`inline-flex min-h-9 items-center justify-center rounded-md border px-3.5 py-1.5 text-sm font-semibold transition ${variants[variant]} ${className}`}
      type="button"
      {...props}
    >
      {children}
    </button>
  );
}
