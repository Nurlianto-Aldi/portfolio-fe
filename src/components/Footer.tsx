export function Footer() {
  return (
    <footer
      className="border-t py-6 mt-auto"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div
        className="max-w-[1140px] mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px]"
        style={{ color: 'var(--text-muted)' }}
      >
        <span>eNACode // Nurlianto Aldi</span>
        <span>V3 ORBITAL // NEXT.JS + NESTJS + POSTGRESQL</span>
      </div>
    </footer>
  );
}
