import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { getPublicProjectBySlug } from '@/lib/api';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublicProjectBySlug(slug);
  if (!project) {
    return { title: 'Project Tidak Ditemukan' };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | eNACode`,
      description: project.summary,
      type: 'article',
      ...(project.thumbnail_url ? { images: [{ url: project.thumbnail_url }] } : {}),
    },
  };
}

async function ProjectDetailContent({ paramsPromise }: { paramsPromise: Promise<{ slug: string }> }) {
  const { slug } = await paramsPromise;
  const project = await getPublicProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="orbital-card p-6 md:p-10 max-w-4xl mx-auto w-full space-y-6">
      <Link
        href="/projects"
        className="inline-block text-xs font-mono hover:underline"
        style={{ color: 'var(--accent-orange)' }}
      >
        &lt;- RETURN TO PROJECTS
      </Link>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
          <span
            className="px-2.5 py-0.5 rounded border"
            style={{
              backgroundColor: 'var(--accent-orange-soft)',
              borderColor: 'var(--border-hover)',
              color: 'var(--accent-orange)',
            }}
          >
            {project.status_badge}
          </span>
          {project.is_featured && (
            <span className="px-2.5 py-0.5 rounded orbital-subcard" style={{ color: 'var(--accent-orange)' }}>
              FEATURED
            </span>
          )}
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight pt-1">{project.title}</h1>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {project.summary}
        </p>

        {project.tech_tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {project.tech_tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded orbital-subcard font-mono text-[11px]">
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono">
          {project.demo_url && (
            <a
              href={project.demo_url}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-md font-semibold hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-orange-btn)',
                color: 'var(--accent-contrast)',
              }}
            >
              Launch Demo -&gt;
            </a>
          )}
          {project.github_url ? (
            <a
              href={project.github_url}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-md orbital-subcard hover:opacity-90"
            >
              Repository
            </a>
          ) : (
            <span className="px-4 py-2 rounded-md orbital-subcard" style={{ color: 'var(--text-muted)' }}>
              Private Repo
            </span>
          )}
        </div>
      </header>

      {project.thumbnail_url && (
        <div className="rounded-lg overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
          <img
            src={project.thumbnail_url}
            alt={project.title}
            className="w-full max-h-[420px] object-cover"
          />
        </div>
      )}

      {project.content_markdown.trim() && (
        <div className="pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
          <MarkdownRenderer content={project.content_markdown} />
        </div>
      )}
    </article>
  );
}

export default function ProjectDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="orbital-card p-8 max-w-4xl mx-auto w-full font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          LOADING PROJECT TELEMETRY...
        </div>
      }
    >
      <ProjectDetailContent paramsPromise={params} />
    </Suspense>
  );
}
