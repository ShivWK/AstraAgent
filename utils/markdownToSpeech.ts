import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';

type SpeechNode = {
  type: string;
  value?: string;
  alt?: string;
  url?: string;
  children?: SpeechNode[];
};

const processor = unified().use(remarkParse).use(remarkGfm);

const CODE_MESSAGE = 'You can see the code in the chat.';

// Remove HTML tags but preserve their readable content.
function cleanHtml(html: string): string {
  return html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, 'and ')
    .replace(/&lt;/g, 'less than ')
    .replace(/&gt;/g, 'greater than ')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'");
}

// Render inline content without inserting unnecessary spaces.
function renderInline(node: SpeechNode): string {
  switch (node.type) {
    case 'text':
    case 'inlineCode':
      return node.value ?? '';

    case 'image':
    case 'imageReference':
      return node.alt ?? '';

    case 'html':
      return cleanHtml(node.value ?? '');

    case 'break':
      return '\n';

    case 'link':
    case 'linkReference':
    case 'strong':
    case 'emphasis':
    case 'delete':
    case 'paragraph':
    case 'heading':
    case 'blockquote':
    case 'tableCell':
      return (node.children ?? []).map(renderInline).join('');

    default:
      return (node.children ?? []).map(renderInline).join('');
  }
}

// Render table rows using their column headings.
function renderTable(node: SpeechNode): string {
  const rows = node.children ?? [];

  if (rows.length < 2) return '';

  const headers = (rows[0].children ?? []).map((cell) =>
    renderInline(cell).trim(),
  );

  return rows
    .slice(1)
    .map((row) => {
      const cells = row.children ?? [];

      const parts = cells
        .map((cell, index) => {
          const value = renderInline(cell).trim();
          if (!value) return '';

          const header = headers[index];

          return header ? `${header}: ${value}` : value;
        })
        .filter(Boolean);

      return parts.length ? `${parts.join('. ')}.` : '';
    })
    .filter(Boolean)
    .join('\n');
}

// Render block-level Markdown content.
function renderNode(node: SpeechNode): string {
  const children = node.children ?? [];

  switch (node.type) {
    case 'root':
      return children.map(renderNode).filter(Boolean).join('\n\n');

    case 'heading':
      return `${children.map(renderInline).join('').trim()}.`;

    case 'paragraph':
      return children.map(renderInline).join('').trim();

    case 'code':
      return node.value?.trim() ? CODE_MESSAGE : '';

    case 'list':
      return children.map(renderNode).filter(Boolean).join('\n');

    case 'listItem':
      return `${children.map(renderNode).filter(Boolean).join(' ').trim()}`;

    case 'blockquote':
      return children.map(renderNode).filter(Boolean).join('\n');

    case 'table':
      return renderTable(node);

    case 'html':
      return cleanHtml(node.value ?? '');

    case 'thematicBreak':
    case 'definition':
      return '';

    default:
      return children.map(renderNode).filter(Boolean).join(' ');
  }
}

export function markdownToSpeech(markdown: string): string {
  if (!markdown?.trim()) return '';

  const tree = processor.parse(markdown) as unknown as SpeechNode;

  return (
    renderNode(tree)
      // Normalize spaces without destroying paragraph pauses.
      .replace(/[ \t]+/g, ' ')
      .replace(/ *\n */g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/\s+([,.!?;:])/g, '$1')
      .replace(/([,.!?;:])(?=\S)/g, '$1 ')
      .replace(/([.!?])\s*\1+/g, '$1')
      .trim()
  );
}

// Understand this all
