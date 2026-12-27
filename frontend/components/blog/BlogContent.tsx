import { assetUrl } from '@/lib/assets';
import type { ContentBlock } from '@/lib/types';

export function BlogContent({
  blocks,
  html,
}: {
  blocks: ContentBlock[];
  html?: string;
}) {
  if (html && html.trim()) {
    return (
      <div
        className="blog-prose"
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return (
    <div className="space-y-6">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return block.level === 2 ? (
              <h2 key={index} className="mt-10 scroll-mt-28 break-words text-xl font-bold sm:text-3xl">
                {block.text}
              </h2>
            ) : (
              <h3 key={index} className="mt-8 scroll-mt-28 break-words text-lg font-bold sm:text-2xl">
                {block.text}
              </h3>
            );

          case 'paragraph':
            return (
              <p key={index} className="break-words text-base leading-relaxed text-gray-400 sm:text-lg">
                {block.text}
              </p>
            );

          case 'list':
            return block.ordered ? (
              <ol
                key={index}
                className="list-decimal space-y-2 break-words pl-5 text-base leading-relaxed text-gray-400 marker:text-brand-400 sm:pl-6 sm:text-lg"
              >
                {block.items.map((item) => (
                  <li key={item} className="break-words">
                    {item}
                  </li>
                ))}
              </ol>
            ) : (
              <ul
                key={index}
                className="list-disc space-y-2 break-words pl-5 text-base leading-relaxed text-gray-400 marker:text-brand-400 sm:pl-6 sm:text-lg"
              >
                {block.items.map((item) => (
                  <li key={item} className="break-words">
                    {item}
                  </li>
                ))}
              </ul>
            );

          case 'code':
            return (
              <div
                key={index}
                className="overflow-hidden rounded-xl border border-white/10 bg-slate-900/70"
              >
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs text-gray-400">
                  <span className="font-mono">{block.language}</span>
                  <i className="fas fa-code" />
                </div>
                <pre className="overflow-x-auto p-4">
                  <code className="font-mono text-sm text-cyan-300">{block.code}</code>
                </pre>
              </div>
            );

          case 'quote':
            return (
              <blockquote
                key={index}
                className="rounded-r-xl border-l-4 border-brand-500 bg-white/5 py-3 pl-5 pr-4 italic text-gray-300"
              >
                <p className="break-words">{block.text}</p>
                {block.cite ? (
                  <footer className="mt-2 break-words text-sm not-italic text-gray-500">
                    — {block.cite}
                  </footer>
                ) : null}
              </blockquote>
            );

          case 'image':
            return (
              <figure key={index} className="space-y-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={assetUrl(block.src)}
                  alt={block.alt ?? ''}
                  loading="lazy"
                  className="w-full rounded-2xl border border-white/10 object-cover"
                />
                {block.caption ? (
                  <figcaption className="break-words text-center text-sm text-gray-500">
                    {block.caption}
                  </figcaption>
                ) : null}
              </figure>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}
