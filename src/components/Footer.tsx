'use client';

import { useEffect, useState } from 'react';

export function Footer() {
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer
      className="border-t py-6 mt-auto"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div
        className="max-w-[1140px] mx-auto px-5 flex items-center justify-center font-mono text-[11px]"
        style={{ color: 'var(--text-muted)' }}
      >
        <span>&copy; {year} Nurlianto Aldi &middot; eNACode. All rights reserved.</span>
      </div>
    </footer>
  );
}
