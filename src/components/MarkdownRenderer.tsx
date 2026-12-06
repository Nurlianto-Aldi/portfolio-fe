import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownRendererProps {
  content: string;
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
  if (!content.trim()) return null;

  return (
    <div className="space-y-4 text-sm md:text-[15px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => (
            <h1 className="text-2xl font-bold tracking-tight pt-3" style={{ color: 'var(--text-primary)' }}>
              {children}
            </h1>
          ),
          h2: ({ children }) => (
            <h2 className="text-xl font-bold tracking-tight pt-3" style={{ color: 'var(--text-primary)' }}>
              {children}
            </h2>
          ),
          h3: ({ children }) => (
            <h3 className="text-base font-bold pt-2" style={{ color: 'var(--text-primary)' }}>
              {children}
            </h3>
          ),
          p: ({ children }) => (
            <p className="leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {children}
            </p>
          ),
          ul: ({ children }) => (
            <ul className="list-disc pl-5 space-y-1.5" style={{ color: 'var(--text-muted)' }}>
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="list-decimal pl-5 space-y-1.5" style={{ color: 'var(--text-muted)' }}>
              {children}
            </ol>
          ),
          blockquote: ({ children }) => (
            <blockquote
              className="border-l-2 pl-4 italic my-3"
              style={{ borderColor: 'var(--accent-orange)', color: 'var(--text-muted)' }}
            >
              {children}
            </blockquote>
          ),
          a: ({ href, children }) => (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="underline hover:opacity-80"
              style={{ color: 'var(--accent-orange)' }}
            >
              {children}
            </a>
          ),
          code: ({ className, children }) => {
            const isBlock = Boolean(className);
            if (isBlock) {
              return <code className="font-mono text-xs">{children}</code>;
            }
            return (
              <code
                className="font-mono text-xs px-1.5 py-0.5 rounded"
                style={{ backgroundColor: 'var(--bg-surface-alt)', color: 'var(--accent-orange)' }}
              >
                {children}
              </code>
            );
          },
          pre: ({ children }) => (
            <pre
              className="p-4 rounded-lg overflow-x-auto font-mono text-xs border"
              style={{
                backgroundColor: 'var(--bg-surface-alt)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            >
              {children}
            </pre>
          ),
          hr: () => <hr style={{ borderColor: 'var(--border-subtle)' }} />,
          table: ({ children }) => (
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">{children}</table>
            </div>
          ),
          th: ({ children }) => (
            <th
              className="text-left p-2.5 border font-mono"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface-alt)',
                color: 'var(--text-primary)',
              }}
            >
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td
              className="p-2.5 border"
              style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}
            >
              {children}
            </td>
          ),
          img: ({ src, alt }) => {
            const caption = alt?.trim();
            return (
              <span
                className="my-5 block w-full sm:w-3/5 max-w-lg mx-auto rounded-xl border p-2.5"
                style={{ borderColor: 'var(--accent-orange)' }}
              >
                <span className="block w-full aspect-video rounded-lg overflow-hidden flex items-center justify-center">
                  <img
                    src={src}
                    alt={caption ?? ''}
                    loading="lazy"
                    className="w-full h-full object-contain"
                  />
                </span>
                {caption && (
                  <span
                    className="block text-center font-mono text-[11px] leading-snug mt-2 px-1"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {caption}
                  </span>
                )}
              </span>
            );
          },
        }}
      >
        {content}
      </Markdown>
    </div>
  );
}
