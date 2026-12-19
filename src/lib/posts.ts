export type Post = {
  slug: string
  title: string
  date: string // 'YYYY-MM-DD'
  excerpt: string
  tags: string[]
  cover?: string
  featured: boolean
  content: string // Markdown (không gồm phần frontmatter)
  minutes: number // thời gian đọc ước tính
}

/** Mỗi file .md trong src/posts là một bài viết. Tên file = đường dẫn bài (slug). */
const files = import.meta.glob('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

/** Ảnh bìa nằm trong src/assets/covers. Trong frontmatter chỉ cần ghi tên file (vd cover: ten-anh.png). */
const covers = import.meta.glob('../assets/covers/*', {
  query: '?url',
  import: 'default',
  eager: true,
}) as Record<string, string>

const resolveCover = (v?: string) => {
  if (!v) return undefined
  const name = unquote(v)
  if (/^(https?:)?\/\//.test(name) || name.startsWith('/')) return name
  return covers[`../assets/covers/${name}`] ?? name
}

const unquote = (s: string) => s.trim().replace(/^["']|["']$/g, '')

/** Tách phần frontmatter (giữa hai dòng ---) và nội dung Markdown. */
function parse(raw: string): { data: Record<string, string>; content: string } {
  const text = raw.replace(/^\uFEFF/, '')
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!m) return { data: {}, content: text }
  const data: Record<string, string> = {}
  for (const line of m[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i < 0) continue
    data[line.slice(0, i).trim()] = line.slice(i + 1).trim()
  }
  return { data, content: m[2] }
}

function parseTags(v?: string): string[] {
  if (!v) return []
  const inner = v.replace(/^\[|\]$/g, '')
  return inner.split(',').map(unquote).filter(Boolean)
}

const readingMinutes = (md: string) =>
  Math.max(1, Math.ceil(md.split(/\s+/).filter(Boolean).length / 200))

export const POSTS: Post[] = Object.entries(files)
  .map(([path, raw]) => {
    const { data, content } = parse(raw)
    const slug = path.split('/').pop()!.replace(/\.md$/, '')
    return {
      draft: data.draft === 'true',
      post: {
        slug,
        title: unquote(data.title ?? slug),
        date: unquote(data.date ?? ''),
        excerpt: unquote(data.excerpt ?? ''),
        tags: parseTags(data.tags),
        cover: resolveCover(data.cover),
        featured: data.featured === 'true',
        content,
        minutes: readingMinutes(content),
      } satisfies Post,
    }
  })
  .filter((x) => !x.draft)
  .map((x) => x.post)
  .sort((a, b) => b.date.localeCompare(a.date))

export const getPost = (slug: string) => POSTS.find((p) => p.slug === slug)

export const ALL_TAGS = [...new Set(POSTS.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b))

export function formatDate(d: string) {
  if (!d) return ''
  const date = new Date(`${d}T00:00:00Z`)
  if (Number.isNaN(date.getTime())) return d
  return date.toLocaleDateString('vi-VN', { timeZone: 'UTC', day: 'numeric', month: 'long', year: 'numeric' })
}