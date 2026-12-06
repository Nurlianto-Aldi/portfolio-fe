import type { Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';
import { formatShortDate, getPublicPosts } from '@/lib/api';

export const metadata: Metadata = {
  title: 'LinkedIn Articles',
  description: 'Kumpulan artikel teknis, pengalaman software engineering, dan esai yang dipublikasikan Nurlianto Aldi di LinkedIn.',
};

async function ArticlesList() {
  const posts = await getPublicPosts('article');

  return (
    <div className="space-y-6 w-full max-w-4xl mx-auto">
      <div
        className="flex items-end justify-between border-b pb-4"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-widest" style={{ color: 'var(--accent-orange)' }}>
            SECTOR 04 // TRANSMISSIONS
          </p>
          <h1 className="text-2xl font-bold tracking-tight mt-1">LinkedIn Articles</h1>
        </div>
        <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          {posts.length} ARTICLES
        </span>
      </div>

      {posts.length === 0 ? (
        <div className="orbital-card p-8 text-center space-y-2">
          <p className="font-mono text-xs" style={{ color: 'var(--accent-orange)' }}>
            NO TRANSMISSIONS PUBLISHED YET
          </p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
            Tulis dan publikasikan LinkedIn Article melalui Admin Dashboard CMS untuk menampilkannya di sini.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {posts.map((post, index) => (
            <Link
              key={post.id}
              href={`/articles/${post.slug}`}
              className="orbital-card p-6 block"
            >
              <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-2.5 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span style={{ color: 'var(--accent-orange)' }}>
                      ART-{String(posts.length - index).padStart(2, '0')} // {formatShortDate(post.published_at ?? post.created_at)} // {post.reading_time_minutes} MIN
                    </span>
                    {post.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {post.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded orbital-subcard"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <h2 className="text-lg font-bold tracking-tight">{post.title}</h2>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {post.excerpt}
                  </p>
                </div>

                {post.cover_url && (
                  <div
                    className="w-full sm:w-44 md:w-52 aspect-video rounded-lg overflow-hidden border shrink-0 flex items-center justify-center"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-surface-alt)',
                    }}
                  >
                    <img
                      src={post.cover_url}
                      alt={post.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ArticlesPage() {
  return (
    <Suspense
      fallback={
        <div className="orbital-card p-8 max-w-4xl mx-auto w-full font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
          LOADING TRANSMISSIONS...
        </div>
      }
    >
      <ArticlesList />
    </Suspense>
  );
}
