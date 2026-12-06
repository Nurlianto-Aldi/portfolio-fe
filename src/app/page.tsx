import Link from 'next/link';
import { Suspense } from 'react';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { getPublicProfile } from '@/lib/api';

interface EducationAsset {
  logoLight: string;
  logoDark: string;
  url: string;
}

function getEducationAsset(name: string): EducationAsset | null {
  const lower = name.toLowerCase();
  if (lower.includes('revou')) {
    return {
      logoLight: '/images/logo-revou.webp',
      logoDark: '/images/logo-revou-dark.webp',
      url: 'https://www.revou.co/',
    };
  }
  if (lower.includes('uin') || lower.includes('sunan gunung djati')) {
    return {
      logoLight: '/images/logo-uin.webp',
      logoDark: '/images/logo-uin-dark.webp',
      url: 'https://uinsgd.ac.id/',
    };
  }
  return null;
}

interface TechIconItem {
  src: string;
  alt: string;
  invertDark?: boolean;
}

function getTechIcons(stack: string): TechIconItem[] {
  const lower = stack.toLowerCase();
  const icons: TechIconItem[] = [];

  if (lower.includes('typescript')) {
    icons.push({ src: '/images/tech/typescript.svg', alt: 'TypeScript' });
  }
  if (lower.includes('c#') || lower.includes('csharp')) {
    icons.push({ src: '/images/tech/csharp.svg', alt: 'C#' });
  }
  if (lower.includes('.net') || lower.includes('dotnet')) {
    icons.push({ src: '/images/tech/dotnet.svg', alt: '.NET' });
  }
  if (lower.includes('nest')) {
    icons.push({ src: '/images/tech/nestjs.svg', alt: 'NestJS' });
  }
  if (lower.includes('express')) {
    icons.push({ src: '/images/tech/express.svg', alt: 'ExpressJS', invertDark: true });
  }
  if (lower.includes('next')) {
    icons.push({ src: '/images/tech/nextjs.svg', alt: 'Next.js', invertDark: true });
  }
  if (lower.includes('postgres')) {
    icons.push({ src: '/images/tech/postgresql.svg', alt: 'PostgreSQL' });
  }
  if (lower.includes('docker')) {
    icons.push({ src: '/images/tech/docker.svg', alt: 'Docker' });
  }

  return icons;
}

async function AboutContent() {
  const profile = await getPublicProfile();

  if (!profile) {
    return (
      <div className="orbital-card p-8 max-w-2xl mx-auto w-full space-y-3 my-auto">
        <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--accent-orange)' }}>
          SECTOR 01 // OFFLINE TELEMETRY
        </p>
        <h1 className="text-2xl font-bold tracking-tight">Backend API Belum Terhubung</h1>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          Pastikan server NestJS (portfolio-be) berjalan di http://localhost:4003/api lalu refresh halaman ini.
        </p>
      </div>
    );
  }

  const avatarSrc =
    profile.avatar_url?.trim() || '/images/T028KRX62-U0BJBSGA6VB-fd79d2d4d63c-512.jpg';

  return (
    <div className="flex flex-col items-center justify-center gap-6 w-full my-auto">
      {/* Row 1: Profile Sidebar + Personnel Brief */}
      <div className="flex flex-col lg:flex-row items-stretch justify-center w-full gap-6">
        <aside className="orbital-card flex flex-col items-center justify-between lg:w-[300px] px-6 py-8 shrink-0">
          <div
            className="w-full flex items-center justify-between font-mono text-[10px] pb-3 border-b"
            style={{ color: 'var(--text-muted)', borderColor: 'var(--border-subtle)' }}
          >
            <span>{profile.brand_name}</span>
            {profile.is_available ? (
              <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-500">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                OPEN FOR HIRE
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5" style={{ color: 'var(--text-muted)' }}>
                <span className="h-2 w-2 rounded-full bg-current opacity-60" />
                BUSY
              </span>
            )}
          </div>

          <div className="flex flex-col gap-4 items-center my-6">
            <img
              src={avatarSrc}
              alt={profile.full_name}
              className="w-[155px] h-[155px] rounded-full object-cover border-2"
              style={{ borderColor: 'var(--accent-orange)' }}
            />

            <div className="text-center">
              <p className="font-bold text-sm uppercase tracking-wider mb-1.5">
                {profile.full_name}
              </p>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                {profile.role_tagline}
              </p>
            </div>
          </div>

          <div
            className="flex items-center justify-center gap-5 w-full pt-4 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {profile.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                title="GitHub"
                aria-label="GitHub"
                className="text-[var(--text-muted)] transition-all duration-200 ease-out hover:scale-125 hover:text-[var(--accent-orange)]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 0.5C5.37 0.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.06-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.84 2.81 1.31 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.62-5.48 5.92.43.37.81 1.1.81 2.22 0 1.6-.01 2.9-.01 3.29 0 .32.22.7.82.58C20.57 22.3 24 17.8 24 12.5 24 5.87 18.63 0.5 12 0.5z" />
                </svg>
              </a>
            )}
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                title="LinkedIn"
                aria-label="LinkedIn"
                className="text-[var(--text-muted)] transition-all duration-200 ease-out hover:scale-125 hover:text-[var(--accent-orange)]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
                </svg>
              </a>
            )}
            {profile.instagram_url && (
              <a
                href={profile.instagram_url}
                target="_blank"
                rel="noreferrer"
                title="Instagram (eNACode)"
                aria-label="Instagram eNACode"
                className="text-[var(--text-muted)] transition-all duration-200 ease-out hover:scale-125 hover:text-[var(--accent-orange)]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.43.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.43.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.72 3.72 0 0 1-1.38-.9 3.72 3.72 0 0 1-.9-1.38c-.16-.43-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.43-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16M12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63a5.88 5.88 0 0 0-2.12 1.38A5.88 5.88 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.31.79.72 1.46 1.38 2.12a5.88 5.88 0 0 0 2.12 1.38c.76.3 1.64.5 2.91.56 1.28.06 1.69.07 4.95.07s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.88 5.88 0 0 0 2.12-1.38 5.88 5.88 0 0 0 1.38-2.12c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.88 5.88 0 0 0-1.38-2.12A5.88 5.88 0 0 0 19.86.63c-.76-.3-1.64-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.41a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z" />
                </svg>
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                title={`Email (${profile.email})`}
                aria-label={`Email ${profile.email}`}
                className="text-[var(--text-muted)] transition-all duration-200 ease-out hover:scale-125 hover:text-[var(--accent-orange)]"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </a>
            )}
          </div>
        </aside>

        <section className="orbital-card flex flex-col justify-center flex-1 gap-5 px-7 md:px-10 py-9">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="tracking-widest uppercase" style={{ color: 'var(--accent-orange)' }}>
              ABOUT
            </span>
            <span className="uppercase" style={{ color: 'var(--text-muted)' }}>
              {profile.location}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            {profile.intro_title}
          </h1>

          <MarkdownRenderer content={profile.intro_body_markdown} />

          {profile.is_available && profile.availability_note?.trim() && (
            <div className="flex items-center gap-2 font-mono text-xs text-emerald-500">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shrink-0" />
              <span>{profile.availability_note.trim()}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-1 font-mono text-xs">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition-opacity duration-200 hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-orange-btn)',
                color: 'var(--accent-contrast)',
              }}
            >
              <span>View Projects</span>
              <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
            {profile.is_available && profile.email && (
              <a
                href={`mailto:${profile.email}?subject=${encodeURIComponent(`Hiring / Project Inquiry — ${profile.full_name}`)}`}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium orbital-subcard transition-colors duration-200 hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Hire Me</span>
              </a>
            )}
            {profile.resume_url?.trim() && (
              <a
                href={profile.resume_url.trim()}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium orbital-subcard transition-colors duration-200 hover:border-[var(--accent-orange)] hover:text-[var(--accent-orange)]"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="16" y1="13" x2="8" y2="13" />
                  <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
                <span>Resume / CV</span>
              </a>
            )}
          </div>
        </section>
      </div>

      {/* Row 2: Education + Core Systems & Stack */}
      <div className="flex flex-col lg:flex-row items-stretch w-full gap-6">
        <section className="orbital-card flex flex-col flex-1 px-6 py-6">
          <div
            className="flex items-center justify-between font-mono text-[11px] mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            <span className="uppercase tracking-widest" style={{ color: 'var(--accent-orange)' }}>
              01. Education
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-around gap-6 w-full my-auto py-2">
            {profile.educations.map((edu, idx) => {
              const asset = getEducationAsset(edu.name);
              const label = `${edu.name} — ${edu.sub}`;

              if (!asset) {
                return (
                  <span
                    key={`${edu.name}-${idx}`}
                    className="text-sm font-semibold transition-transform duration-200 ease-out hover:scale-105"
                    title={label}
                  >
                    {edu.name}
                  </span>
                );
              }

              return (
                <a
                  key={`${edu.name}-${idx}`}
                  href={asset.url}
                  target="_blank"
                  rel="noreferrer"
                  title={label}
                  aria-label={label}
                  className="inline-flex items-center justify-center transition-transform duration-200 ease-out hover:scale-110"
                >
                  <img
                    src={asset.logoDark}
                    alt={edu.name}
                    className="theme-dark-only h-11 w-auto max-w-[165px] object-contain"
                  />
                  <img
                    src={asset.logoLight}
                    alt={edu.name}
                    className="theme-light-only h-11 w-auto max-w-[165px] object-contain"
                  />
                </a>
              );
            })}
          </div>
        </section>

        <section className="orbital-card flex flex-col lg:flex-[1.8] px-6 py-6">
          <div
            className="flex items-center justify-between font-mono text-[11px] mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            <span className="uppercase tracking-widest" style={{ color: 'var(--accent-orange)' }}>
              02. Tech Stack
            </span>
          </div>

          <div className="flex flex-wrap gap-6 items-center my-auto py-2">
            {profile.tech_stacks.map((stack) => {
              const icons = getTechIcons(stack);

              if (icons.length === 0) {
                return (
                  <span
                    key={stack}
                    title={stack}
                    className="text-xs font-mono transition-transform duration-200 ease-out hover:scale-110"
                  >
                    {stack}
                  </span>
                );
              }

              return (
                <div
                  key={stack}
                  title={stack}
                  aria-label={stack}
                  className="inline-flex items-center gap-2 transition-transform duration-200 ease-out hover:scale-125 cursor-default"
                >
                  {icons.map((icon) => (
                    <img
                      key={icon.src}
                      src={icon.src}
                      alt={icon.alt}
                      className={`w-8 h-8 object-contain${icon.invertDark ? ' logo-invert-dark' : ''}`}
                    />
                  ))}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense
      fallback={
        <div className="orbital-card p-8 font-mono text-xs my-auto" style={{ color: 'var(--text-muted)' }}>
          LOADING PERSONNEL TELEMETRY...
        </div>
      }
    >
      <AboutContent />
    </Suspense>
  );
}
