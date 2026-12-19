import { Link } from 'react-router-dom'
import { useTitle } from '../lib/useTitle'

export default function NotFound() {
  useTitle('Không tìm thấy trang')
  return (
    <main className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-3xl font-bold">Không tìm thấy trang này</h1>
      <p className="mt-3 text-neutral-500">Đường dẫn có thể đã sai hoặc bài viết đã bị xóa.</p>
      <Link to="/" className="mt-8 inline-block rounded-full border border-neutral-300 px-5 py-2.5 hover:border-neutral-900">
        Về trang chủ
      </Link>
    </main>
  )
}