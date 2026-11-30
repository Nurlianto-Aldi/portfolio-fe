import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { getPublicProjects } from '@/lib/api';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Daftar proyek rekayasa perangkat lunak, arsitektur backend, dan case study milik Nurlianto Aldi (eNACode).',
};

async function ProjectsList() {
  const projects = await getPublicProjects();

  return (
    <div className="space-y-6 w-full">
      <div
        className="flex items-end justify-between border-b pb-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--accent-orange)' }}>
            SECTOR 02 // DEPLOYMENTS
          </p>
          <h1 className="text-2xl font-bold tracking-tight mt-1">Projects</h1>
        </div>
        <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          {projects.length} UNITS
        </span>
      </div>

      {projects.length === 0 ? (
        <div className="orbital-card p-8 text-center space-y-2">
          <p className="font-mono text-xs" style={{ color: 'var(--accent-orange)' }}>
            NO DEPLOYMENTS PUBLISHED YET
          </p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Tambahkan dan publikasikan project melalui Admin Dashboard CMS untuk menampilkannya di sini.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((proj, index) => (
            <Link
              key={proj.id}
              href={`/projects/${proj.slug}`}
              className="orbital-card overflow-hidden flex flex-col h-full group"
            >
              {proj.thumbnail_url ? (
                <div
                  className="w-full aspect-video border-b overflow-hidden relative"
                  style={{ borderColor: 'var(--border-subtle)' }}
                >
                  <img
                    src={proj.thumbnail_url}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span
                    className="absolute top-3 left-3 px-2 py-0.5 rounded font-mono text-[10px] border"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-hover)',
                      color: 'var(--accent-orange)',
                    }}
                  >
                    {proj.status_badge}
                  </span>
                </div>
              ) : (
                <div
                  className="w-full aspect-video orbital-subcard border-b p-4 flex flex-col justify-between"
                  style={{ borderColor: 'var(--border-subtle)', borderRadius: 0 }}
                >
                  <div className="flex justify-between font-mono text-[10px]">
                    <span style={{ color: 'var(--accent-orange)' }}>
                      PRJ-{String(index + 1).padStart(2, '0')} // {proj.status_badge}
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>TELEMETRY OK</span>
                  </div>
                  <div className="font-mono text-xs truncate" style={{ color: 'var(--text-muted)' }}>
                    /{proj.slug}
                  </div>
                </div>
              )}

              <div className="p-5 flex flex-col grow">
                <h2 className="text-base font-bold line-clamp-1">{proj.title}</h2>
                {proj.tech_tags.length > 0 && (
                  <p className="text-xs italic mt-1 line-clamp-1" style={{ color: 'var(--text-muted)' }}>
                    {proj.tech_tags.join(', ')}
                  </p>
                )}
                <hr className="my-3" style={{ borderColor: 'var(--border-subtle)' }} />
                <p className="text-xs leading-relaxed line-clamp-3" style={{ color: 'var(--text-muted)' }}>
                  {proj.summary}
                </p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense
      fallback={
        <div className="orbital-card p-8 font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          LOADING DEPLOYMENTS...
        </div>
      }
    >
      <ProjectsList />
    </Suspense>
  );
}
