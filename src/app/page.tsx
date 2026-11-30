import Link from 'next/link';
import { Suspense } from 'react';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { getPublicProfile } from '@/lib/api';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'NA';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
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

  const initials = getInitials(profile.full_name);

  return (
    <div className="flex flex-col items-center justify-center gap-6 w-full my-auto">
      {/* Row 1: Profile Sidebar + Personnel Brief */}
      <div className="flex flex-col lg:flex-row items-stretch justify-center w-full gap-6">
        <aside className="orbital-card flex flex-col items-center justify-between lg:w-[300px] px-6 py-8 shrink-0">
          <div
            className="w-full flex items-center justify-between font-mono text-[10px] pb-3 border-b"
            style={{ color: 'var(--text-muted)', borderColor: 'var(--border-subtle)' }}
          >
            <span>UNIT // {profile.brand_name}</span>
            <span style={{ color: 'var(--accent-orange)' }}>
              {profile.is_available ? 'ACTIVE' : 'BUSY'}
            </span>
          </div>

          <div className="flex flex-col gap-4 items-center my-6">
            {profile.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={profile.full_name}
                className="w-[155px] h-[155px] rounded-full object-cover border-2"
                style={{ borderColor: 'var(--accent-orange)' }}
              />
            ) : (
              <div
                className="w-[155px] h-[155px] rounded-full border-2 flex items-center justify-center font-mono text-3xl font-bold orbital-subcard"
                style={{ borderColor: 'var(--accent-orange)', color: 'var(--accent-orange)' }}
              >
                {initials}
              </div>
            )}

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
            className="flex flex-wrap gap-2 w-full justify-center font-mono text-[11px] pt-3 border-t"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            {profile.github_url && (
              <a
                href={profile.github_url}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 rounded orbital-subcard hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
              >
                GitHub
              </a>
            )}
            {profile.linkedin_url && (
              <a
                href={profile.linkedin_url}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 rounded orbital-subcard hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
              >
                LinkedIn
              </a>
            )}
            {profile.instagram_url && (
              <a
                href={profile.instagram_url}
                target="_blank"
                rel="noreferrer"
                className="px-2.5 py-1 rounded orbital-subcard hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
              >
                IG
              </a>
            )}
            {profile.email && (
              <a
                href={`mailto:${profile.email}`}
                className="px-2.5 py-1 rounded orbital-subcard hover:opacity-80"
                style={{ color: 'var(--text-muted)' }}
              >
                Email
              </a>
            )}
          </div>
        </aside>

        <section className="orbital-card flex flex-col justify-center flex-1 gap-5 px-7 md:px-10 py-9">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
            <span className="tracking-widest uppercase" style={{ color: 'var(--accent-orange)' }}>
              SECTOR 01 // PERSONNEL BRIEF
            </span>
            <span className="uppercase" style={{ color: 'var(--text-muted)' }}>
              {profile.location}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
            {profile.intro_title}
          </h1>

          <MarkdownRenderer content={profile.intro_body_markdown} />

          <div className="flex flex-wrap gap-3 pt-1 font-mono text-xs">
            <Link
              href="/projects"
              className="px-4 py-2.5 rounded-md font-semibold hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-orange-btn)',
                color: 'var(--accent-contrast)',
              }}
            >
              Access Projects -&gt;
            </Link>
            <Link
              href="/blog"
              className="px-4 py-2.5 rounded-md orbital-subcard hover:opacity-90"
            >
              Mission Devlog
            </Link>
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
            <span>VERIFIED</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
            {profile.educations.map((edu, idx) => (
              <div key={`${edu.name}-${idx}`} className="p-3.5 rounded-md orbital-subcard">
                <div className="text-sm font-semibold">{edu.name}</div>
                <div className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
                  {edu.sub}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="orbital-card flex flex-col lg:flex-[1.8] px-6 py-6">
          <div
            className="flex items-center justify-between font-mono text-[11px] mb-4"
            style={{ color: 'var(--text-muted)' }}
          >
            <span className="uppercase tracking-widest" style={{ color: 'var(--accent-orange)' }}>
              02. Core Systems &amp; Stack
            </span>
            <span>{profile.tech_stacks.length} MODULES</span>
          </div>

          <div className="flex flex-wrap gap-2 items-center">
            {profile.tech_stacks.map((stack) => (
              <span
                key={stack}
                className="px-3 py-1.5 rounded orbital-subcard text-xs font-mono"
              >
                {stack}
              </span>
            ))}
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
