export function Badge({ children, highlight = false }: { children: React.ReactNode; highlight?: boolean }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ${
        highlight ? "bg-primary-soft text-primary" : "border border-line bg-surface text-muted"
      }`}
    >
      {children}
    </span>
  );
}
