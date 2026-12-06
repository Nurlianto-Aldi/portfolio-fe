import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Suspense } from 'react';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';
import { formatShortDate, getPublicPostBySlug } from '@/lib/api';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublicPostBySlug(slug);
  if (!post) {
    return { title: 'Artikel Tidak Ditemukan' };
  }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} | eNACode`,
      description: post.excerpt,
      type: 'article',
      ...(post.cover_url ? { images: [{ url: post.cover_url }] } : {}),
    },
  };
}

async function ArticleDetailContent({ paramsPromise }: { paramsPromise: Promise<{ slug: string }> }) {
  const { slug } = await paramsPromise;
  const post = await getPublicPostBySlug(slug);

  if (!post || post.post_type !== 'article') {
    notFound();
  }

  return (
    <article className="orbital-card p-6 md:p-10 max-w-4xl mx-auto w-full space-y-6">
      <Link
        href="/articles"
        className="inline-block text-xs font-mono hover:underline"
        style={{ color: 'var(--accent-orange)' }}
      >
        &lt;- RETURN TO ARTICLES
      </Link>

      <header className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span style={{ color: 'var(--accent-orange)' }}>
            ARTICLE // {formatShortDate(post.published_at ?? post.created_at)} // {post.reading_time_minutes} MIN READ
          </span>

          {post.linkedin_url && (
            <a
              href={post.linkedin_url}
              target="_blank"
              rel="noreferrer"
              className="px-3.5 py-1.5 rounded-md font-semibold hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-orange-btn)',
                color: 'var(--accent-contrast)',
              }}
            >
              Read on LinkedIn -&gt;
            </a>
          )}
        </div>

        <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{post.title}</h1>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
          {post.excerpt}
        </p>

        {post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {post.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 rounded orbital-subcard font-mono text-[11px]">
                #{tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {post.cover_url && (
        <div
          className="rounded-xl overflow-hidden border flex items-center justify-center p-2"
          style={{ borderColor: 'var(--accent-orange)' }}
        >
          <img
            src={post.cover_url}
            alt={post.title}
            className="w-full max-h-[260px] object-contain rounded-lg"
          />
        </div>
      )}

      <div className="pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
        <MarkdownRenderer content={post.content_markdown} />
      </div>
    </article>
  );
}

export default function ArticleDetailPage({ params }: PageProps) {
  return (
    <Suspense
      fallback={
        <div className="orbital-card p-8 max-w-4xl mx-auto w-full font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          LOADING TRANSMISSION...
        </div>
      }
    >
      <ArticleDetailContent paramsPromise={params} />
    </Suspense>
  );
}
