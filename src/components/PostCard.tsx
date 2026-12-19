import { Link } from 'react-router-dom'
import { formatDate, type Post } from '../lib/posts'

export default function PostCard({ post, large = false }: { post: Post; large?: boolean }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900"
    >
      {post.cover && (
        <img
          src={post.cover}
          alt=""
          loading="lazy"
          className="mb-4 aspect-[16/9] w-full rounded-xl object-cover transition-opacity group-hover:opacity-90"
        />
      )}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-neutral-500">
        {post.tags[0] && (
          <span className="rounded-full bg-neutral-100 px-2.5 py-0.5 text-xs font-medium text-neutral-700">{post.tags[0]}</span>
        )}
        <time dateTime={post.date}>{formatDate(post.date)}</time>
        <span>· {post.minutes} phút đọc</span>
      </div>
      <h3 className={`mt-2 font-semibold leading-snug group-hover:underline group-hover:underline-offset-4 ${large ? 'text-2xl sm:text-3xl' : 'text-xl'}`}>
        {post.title}
      </h3>
      {post.excerpt && <p className="mt-2 text-neutral-500">{post.excerpt}</p>}
      <span className="mt-3 inline-block text-sm font-medium text-neutral-900 group-hover:underline group-hover:underline-offset-4">
        Đọc tiếp →
      </span>
    </Link>
  )
}