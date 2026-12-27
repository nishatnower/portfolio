import { assetUrl } from './assets';
import type { ContentBlock } from './types';

const HTML_ENTITIES: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => HTML_ENTITIES[character] ?? character);
}

function paragraph(text: string): string {
  return `<p>${escapeHtml(text).replace(/\n/g, '<br />')}</p>`;
}

/**
 * Converts legacy structured content blocks into HTML so existing articles can
 * be opened in the rich text editor without losing their content.
 */
export function blocksToHtml(blocks: ContentBlock[]): string {
  return blocks
    .map((block) => {
      switch (block.type) {
        case 'paragraph':
          return paragraph(block.text);
        case 'heading':
          return `<h${block.level}>${escapeHtml(block.text)}</h${block.level}>`;
        case 'list': {
          const tag = block.ordered ? 'ol' : 'ul';
          const items = block.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
          return `<${tag}>${items}</${tag}>`;
        }
        case 'code':
          return `<pre class="ql-syntax" spellcheck="false">${escapeHtml(block.code)}</pre>`;
        case 'quote': {
          const cite = block.cite
            ? `<p><em>— ${escapeHtml(block.cite)}</em></p>`
            : '';
          return `<blockquote>${paragraph(block.text)}${cite}</blockquote>`;
        }
        case 'image': {
          if (!block.src) return '';
          const image = `<p><img src="${escapeHtml(assetUrl(block.src))}" alt="${escapeHtml(
            block.alt ?? '',
          )}" loading="lazy"></p>`;
          const caption = block.caption
            ? `<p><em>${escapeHtml(block.caption)}</em></p>`
            : '';
          return `${image}${caption}`;
        }
        default:
          return '';
      }
    })
    .join('');
}

/**
 * Quill represents an empty document as `<p><br></p>`, which is not empty as a
 * string. Treat that, whitespace and empty formatting wrappers as no content.
 */
export function isRichTextEmpty(html: string): boolean {
  const text = html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  if (text.length > 0) return false;
  return !/<(?:img|pre|blockquote|ul|ol)\b/i.test(html);
}
