import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'

export default function Markdown({ children }: { children: string }) {
  return (
  <div className="prose prose-neutral max-w-none prose-headings:scroll-mt-20 prose-img:rounded-xl prose-pre:border prose-pre:border-neutral-200 prose-pre:bg-neutral-50 prose-pre:text-neutral-900 prose-blockquote:border-l-4 prose-blockquote:border-amber-300 prose-blockquote:text-xl prose-blockquote:font-semibold prose-blockquote:not-italic prose-blockquote:text-neutral-800 [&_blockquote_p]:before:content-none [&_blockquote_p]:after:content-none">
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeHighlight]}>
        {children}
      </ReactMarkdown>
    </div>
  )
}