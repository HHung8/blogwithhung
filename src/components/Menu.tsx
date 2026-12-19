import { NavLink } from 'react-router-dom'
import { NAV_LINKS } from '../data/links'

const item =
  'rounded-full border border-neutral-300 px-5 py-2.5 text-neutral-900 transition-colors hover:border-neutral-900 hover:bg-neutral-900 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900'

/** Menu nằm giữa màn hình. Tự xuống dòng trên màn hình hẹp. */
export default function Menu() {
  return (
    <nav aria-label="Menu chính" className="flex flex-wrap justify-center gap-3">
      {NAV_LINKS.map((l) =>
        l.external ? (
          <a key={l.label} href={l.href} className={item}>
            {l.label}
          </a>
        ) : (
          <NavLink
            key={l.label}
            to={l.href}
            end
            className={({ isActive }) => `${item} ${isActive ? 'border-neutral-900' : ''}`}
          >
            {l.label}
          </NavLink>
        ),
      )}
    </nav>
  )
}