export default function Nav() {
  return (
    <nav className="nav-glass fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-4 border-b border-forest/10">
      <a
        href="#"
        className="font-serif text-2xl font-black italic text-forest no-underline flex items-center gap-2 tracking-tight"
      >
        <span className="not-italic animate-wobble inline-block">🤫</span>
        Woven
      </a>

      <ul className="flex gap-7 list-none items-center">
        <li className="hidden md:block">
          <a href="#secret" className="text-xs font-bold text-ink/55 no-underline hover:text-forest hover:opacity-100 transition-colors">
            The Secret
          </a>
        </li>
        <li className="hidden md:block">
          <a href="#gallery" className="text-xs font-bold text-ink/55 no-underline hover:text-forest hover:opacity-100 transition-colors">
            Gallery
          </a>
        </li>
        <li className="hidden md:block">
          <a href="#how" className="text-xs font-bold text-ink/55 no-underline hover:text-forest hover:opacity-100 transition-colors">
            How It Works
          </a>
        </li>
        <li>
          <a
            href="#create"
            className="bg-forest text-white text-xs font-extrabold px-5 py-2.5 rounded-full no-underline shadow-[0_4px_14px_rgba(43,130,201,.3)] hover:bg-ink hover:-translate-y-0.5 transition-all"
          >
            Hide a secret →
          </a>
        </li>
      </ul>
    </nav>
  )
}
