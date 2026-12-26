import { Marked } from 'marked';

const marked = new Marked({
  renderer: {
    link({ href, tokens }) {
      return `<a href="${href}" target="_blank" rel="noopener noreferrer" class="text-primary hover:underline hover:underline-offset-4">${this.parser.parseInline(tokens)}</a>`;
    },
    codespan({ text }) {
      return `<code class="border bg-gray-8 px-1.5 py-0.5 font-mono text-[0.8125rem] [overflow-wrap:anywhere] text-gray-90">${text}</code>`;
    },
    list({ items }) {
      return `<ul class="flex flex-col gap-2">${items.map((item) => this.listitem(item)).join('')}</ul>`;
    },
  },
});

export const renderMarkdown = (source: string) => marked.parse(source, { async: false });
