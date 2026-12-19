import { Link, useParams } from 'react-router-dom'
// import Markdown from '../components/Markdown'
import Markdown from '../components/Markdown'
import { formatDate, getPost } from '../lib/posts'
import { useTitle } from '../lib/useTitle'
import NotFound from './NotFound'

export default function Post() {
  const { slug = '' } = useParams()
  const post = getPost(slug)
  useTitle(post?.title)

  if (!post) return <NotFound />

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-5 sm:py-16">
      <Link to="/" className="text-sm text-neutral-500 hover:text-neutral-900">
        ← Trang chủ
      </Link>

      <article className="mt-6">
        <header>
          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <span key={t} className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700">{t}</span>
              ))}
            </div>
          )}
          <h1 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{post.title}</h1>
          <p className="mt-3 text-sm text-neutral-500">
            <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.minutes} phút đọc
          </p>
          {post.cover && <img src={post.cover} alt="" className="mt-6 aspect-[16/9] w-full rounded-xl object-cover" />}
        </header>

        <div className="mt-8">
          <Markdown>{post.content}</Markdown>
        </div>
      </article>
    </main>
  )
}