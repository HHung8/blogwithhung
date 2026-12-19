
export default function Footer() {
  return (
    <footer className="mt-24 border-t border-neutral-200">
      <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-10 text-sm text-neutral-500 sm:px-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} Hưng</span>
          {/* <a href="https://www.youtube.com/@with_nhhung" className="hover:text-neutral-900">
            YouTube
          </a> */}
        </div>
      </div>
    </footer>
  )
}