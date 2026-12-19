import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Footer from './components/Footer'
// Trang bài viết nặng hơn (Markdown + tô màu code) nên chỉ tải khi cần
const Post = lazy(() => import('./pages/Post'))

export default function App() {
  return (
    <div className="flex min-h-dvh flex-col">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog/:slug" element={<Suspense fallback={null}><Post /></Suspense>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}