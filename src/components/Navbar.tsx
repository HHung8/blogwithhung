import { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'
import { NAV_LINKS, type NavItem } from '../data/links'

const BREAKPOINT = 640 // trùng breakpoint `sm` của Tailwind

const desktopItem =
  'rounded-full border border-transparent px-3.5 py-2 transition-colors hover:border-neutral-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900'
const mobileItem = 'text-2xl font-semibold py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-900'

function Item({ l, cls, activeCls, onClick }: { l: NavItem; cls: string; activeCls: string; onClick?: () => void }) {
  if (l.external) {
    return (
      <a href={l.href} className={cls}>
        {l.label}
      </a>
    )
  }
  return (
    <NavLink to={l.href} end onClick={onClick} className={({ isActive }) => `${cls} ${isActive ? activeCls : ''}`}>
      {l.label}
    </NavLink>
  )
}

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  // Khóa cuộn trang khi menu mở, đóng bằng phím Esc, tự đóng khi phóng to cửa sổ
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onResize = () => window.innerWidth >= BREAKPOINT && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <>
      <header className="relative z-50 mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-5 sm:py-4">
        <NavLink to="/" onClick={close} className="text-lg font-bold">
          WithHHung
        </NavLink>

        {/* Menu ngang: máy tính và máy tính bảng */}
        <nav aria-label="Menu chính" className="hidden sm:flex sm:justify-center sm:gap-1">
          {NAV_LINKS.map((l) => (
            <Item key={l.label} l={l} cls={desktopItem} activeCls="border-neutral-900" />
          ))}
        </nav>

        {/* Nút mở/đóng: điện thoại */}
        <button
          type="button"
          aria-label={open ? 'Đóng menu' : 'Mở menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
          className="-mr-2 rounded-lg p-2 focus-visible:outline-2 focus-visible:outline-neutral-900 sm:hidden"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </header>

      {/* Menu toàn màn hình, các mục nằm giữa: điện thoại */}
      {open && (
        <div id="mobile-menu" className="fixed inset-0 z-40 flex bg-white sm:hidden">
          <nav aria-label="Menu chính" className="flex flex-1 flex-col items-center justify-center gap-5">
            {NAV_LINKS.map((l) => (
              <Item key={l.label} l={l} cls={mobileItem} activeCls="underline underline-offset-8" onClick={close} />
            ))}
          </nav>
        </div>
      )}
    </>
  )
}