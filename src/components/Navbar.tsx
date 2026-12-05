'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { href: '/', label: '01. About', match: (p: string) => p === '/' },
  { href: '/projects', label: '02. Projects', match: (p: string) => p.startsWith('/projects') },
  { href: '/blog', label: '03. Blog', match: (p: string) => p.startsWith('/blog') },
  { href: '/articles', label: '04. Articles', match: (p: string) => p.startsWith('/articles') },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [cmdOpen, setCmdOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const saved = window.localStorage.getItem('enacode-theme');
    if (saved === 'dark' || saved === 'light') {
      setTheme(saved);
      document.documentElement.setAttribute('data-theme', saved);
    }
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCmdOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    window.localStorage.setItem('enacode-theme', next);
  };

  const commands = [
    { label: '01. About — Personnel Brief & Stack', action: () => router.push('/') },
    { label: '02. Projects — Deployments & Case Studies', action: () => router.push('/projects') },
    { label: '03. Blog — Field Logs & Project Devlog', action: () => router.push('/blog') },
    { label: '04. Articles — LinkedIn Transmissions', action: () => router.push('/articles') },
    {
      label: `Toggle Theme (${theme === 'light' ? 'Switch to Dark Obsidian' : 'Switch to Soft Light'})`,
      action: toggleTheme,
    },
  ];

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <>
      <header
        className="sticky top-0 z-20 border-b backdrop-blur-md"
        style={{
          backgroundColor: 'var(--bg-nav)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="max-w-[1140px] mx-auto px-5 h-[74px] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="flex items-center shrink-0 h-8 sm:h-10 overflow-hidden hover:opacity-90 transition-opacity"
              aria-label="eNACode Home"
            >
              <img
                src="/images/Logo-3.png"
                alt="eNACode"
                className="h-[60px] sm:h-[76px] w-auto max-w-none -mx-4 sm:-mx-5"
              />
            </Link>
            <span
              className="hidden lg:inline font-mono text-[10px] tracking-widest uppercase"
              style={{ color: 'var(--text-muted)' }}
            >
              SYS.01 // ONLINE
            </span>
          </div>

          <nav className="flex items-center gap-1 sm:gap-3 text-xs sm:text-sm font-mono overflow-x-auto">
            {NAV_LINKS.map((item) => {
              const active = item.match(pathname);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="px-2.5 py-1 rounded-md transition-colors whitespace-nowrap border"
                  style={{
                    backgroundColor: active ? 'var(--accent-orange-soft)' : 'transparent',
                    borderColor: active ? 'var(--border-hover)' : 'transparent',
                    color: active ? 'var(--accent-orange)' : 'var(--text-muted)',
                    fontWeight: active ? 600 : 400,
                  }}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCmdOpen(true);
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md orbital-subcard text-xs font-mono cursor-pointer hover:opacity-80"
              style={{ color: 'var(--text-muted)' }}
            >
              <span>CMD</span>
              <kbd
                className="px-1 py-0.5 rounded border text-[10px]"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--accent-orange)' }}
              >
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="relative flex items-center w-14 h-7 rounded-full px-1 border transition-colors cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <span
                className="w-5 h-5 rounded-full transition-transform duration-300"
                style={{
                  backgroundColor: 'var(--accent-orange)',
                  transform: theme === 'dark' ? 'translateX(26px)' : 'translateX(0px)',
                }}
              />
            </button>
          </div>
        </div>
      </header>

      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4"
          style={{ backgroundColor: 'rgba(11, 13, 17, 0.55)', backdropFilter: 'blur(4px)' }}
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="orbital-card w-full max-w-lg p-4 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between font-mono text-[11px]">
              <span style={{ color: 'var(--accent-orange)' }}>COMMAND PALETTE // NAVIGATE</span>
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                ESC
              </button>
            </div>

            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Ketik tujuan (About, Projects, Blog, Articles, Theme)..."
              className="w-full px-3 py-2.5 rounded-lg orbital-subcard text-sm focus:outline-none"
            />

            <div className="space-y-1">
              {filteredCommands.map((cmd) => (
                <button
                  key={cmd.label}
                  type="button"
                  onClick={() => {
                    cmd.action();
                    setCmdOpen(false);
                  }}
                  className="w-full text-left px-3 py-2.5 rounded-lg font-mono text-xs cursor-pointer hover:opacity-90 orbital-subcard"
                >
                  {cmd.label}
                </button>
              ))}
              {filteredCommands.length === 0 && (
                <p className="font-mono text-xs px-3 py-2" style={{ color: 'var(--text-muted)' }}>
                  Tidak ada perintah yang cocok.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
