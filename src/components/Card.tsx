export function Card({
  children,
  className = ""
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`rounded-lg border border-shopify-border bg-white shadow-admin ${className}`}>
      {children}
    </section>
  );
}

export function CardHeader({
  title,
  children
}: {
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="border-b border-shopify-border px-5 py-4">
      <h2 className="text-base font-semibold text-shopify-text">{title}</h2>
      {children ? <div className="mt-1 text-sm text-shopify-secondary">{children}</div> : null}
    </div>
  );
}
