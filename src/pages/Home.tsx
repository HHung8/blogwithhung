import { useEffect, useState } from 'react'
import PostCard from '../components/PostCard'
import { POSTS } from '../lib/posts'
import { useTitle } from '../lib/useTitle'

const GREETING = 'Xin chào, mình là Hưng'
const TYPE_SPEED_MS = 70 // tốc độ gõ mỗi ký tự
const START_DELAY_MS = 300

/** Hiệu ứng gõ chữ. Tự bỏ qua nếu người dùng bật "giảm chuyển động". */
function useTypewriter(text: string) {
  const reduce =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [n, setN] = useState(reduce ? text.length : 0)

  useEffect(() => {
    if (reduce) return
    let timer: number
    const start = window.setTimeout(() => {
      timer = window.setInterval(() => {
        setN((v) => {
          if (v >= text.length) { window.clearInterval(timer); return v }
          return v + 1
        })
      }, TYPE_SPEED_MS)
    }, START_DELAY_MS)
    return () => { window.clearTimeout(start); window.clearInterval(timer) }
  }, [text, reduce])

  return n
}

export default function Home() {
  useTitle()
  const n = useTypewriter(GREETING)
  const done = n >= GREETING.length
  return (
    <main>
      {/* Đầu trang */}
      <section className="relative isolate px-4 py-14 text-center sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-pink-200 via-amber-100 to-sky-200 opacity-70 blur-3xl sm:h-72 sm:w-72"
        />
        <h1 aria-label={GREETING} className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
          <span aria-hidden="true">
            {GREETING.slice(0, n)}
            {!done && <span className="ml-0.5 inline-block h-[0.9em] w-0.5 translate-y-[0.1em] bg-neutral-900 motion-safe:animate-blink" />}
            <span className="invisible">{GREETING.slice(n)}</span>
          </span>{' '}
          <span
            aria-hidden="true"
            className={`inline-block origin-[70%_70%] transition-opacity duration-300 motion-safe:animate-wave ${done ? 'opacity-100' : 'opacity-0'}`}
          >
            👋
          </span>
        </h1>
        <div aria-hidden="true" className="mx-auto mt-8 h-1 w-16 rounded-full bg-gradient-to-r from-pink-300 via-amber-300 to-sky-300" />
      </section>

      {/* Bài viết */}
      <section aria-label="Bài viết" className="mx-auto max-w-5xl px-4 pb-16 sm:px-5 sm:pb-24">
        <div className="grid gap-10 sm:grid-cols-2">
          {POSTS.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </main>
  )
}