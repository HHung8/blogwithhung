export type NavItem = {
  label: string
  /** Đường dẫn trong app (vd '/') hoặc URL ngoài (vd 'https://...') */
  href: string
  external?: boolean
}

export const NAV_LINKS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About me', href: 'https://withhunglitterworld.vercel.app/', external: true },
  { label: 'Lingo app', href: 'http://lingoodaily.vercel.app/', external: true },
  { label: 'YouTube', href: 'https://www.youtube.com/@with_nhhung', external: true },
]
