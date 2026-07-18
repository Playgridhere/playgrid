import ReactMarkdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

// Server-rendered markdown with PlayGrid's dark editorial styling.
// `node` is stripped from each override so it never lands on a DOM element.
const components: Components = {
  h1: ({ node, ...p }) => (
    <h1 className="display mt-12 mb-4 text-3xl text-paper" {...p} />
  ),
  h2: ({ node, ...p }) => (
    <h2
      className="mt-11 mb-4 font-display text-[26px] font-semibold tracking-[-0.01em] text-paper"
      {...p}
    />
  ),
  h3: ({ node, ...p }) => (
    <h3
      className="mt-8 mb-3 font-display text-[20px] font-semibold text-paper"
      {...p}
    />
  ),
  p: ({ node, ...p }) => (
    <p className="my-5 text-[17px] leading-[1.75] text-paper/85 text-pretty" {...p} />
  ),
  a: ({ node, ...p }) => (
    <a
      className="font-medium text-[var(--sport)] underline decoration-[var(--sport)]/40 underline-offset-4 transition-colors hover:decoration-[var(--sport)]"
      target="_blank"
      rel="noopener noreferrer"
      {...p}
    />
  ),
  ul: ({ node, ...p }) => (
    <ul
      className="my-5 flex list-disc flex-col gap-2 pl-6 text-[17px] leading-relaxed text-paper/85 marker:text-[var(--sport)]"
      {...p}
    />
  ),
  ol: ({ node, ...p }) => (
    <ol
      className="my-5 flex list-decimal flex-col gap-2 pl-6 text-[17px] leading-relaxed text-paper/85 marker:text-muted"
      {...p}
    />
  ),
  li: ({ node, ...p }) => <li className="pl-1.5 text-pretty" {...p} />,
  blockquote: ({ node, ...p }) => (
    <blockquote
      className="my-6 rounded-r-xl border-l-2 border-[var(--sport)] bg-white/[0.03] py-1 pl-5 pr-4 text-[17px] italic text-paper/80"
      {...p}
    />
  ),
  strong: ({ node, ...p }) => (
    <strong className="font-semibold text-paper" {...p} />
  ),
  hr: () => <hr className="my-10 border-white/10" />,
  code: ({ node, ...p }) => (
    <code
      className="rounded-md bg-white/[0.06] px-1.5 py-0.5 font-mono text-[14px] text-[var(--sport)]"
      {...p}
    />
  ),
  pre: ({ node, ...p }) => (
    <pre
      className="my-6 overflow-x-auto rounded-xl border border-white/10 bg-ink-2 p-4 font-mono text-[13.5px] text-paper/90"
      {...p}
    />
  ),
  table: ({ node, ...p }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full border-collapse text-[15px]" {...p} />
    </div>
  ),
  th: ({ node, ...p }) => (
    <th
      className="border-b border-white/10 bg-white/[0.03] px-4 py-2.5 text-left font-semibold text-paper"
      {...p}
    />
  ),
  td: ({ node, ...p }) => (
    <td className="border-b border-white/5 px-4 py-2.5 text-paper/80" {...p} />
  ),
};

export function Prose({ markdown }: { markdown: string }) {
  return (
    <div className="blog-prose max-w-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {markdown}
      </ReactMarkdown>
    </div>
  );
}
