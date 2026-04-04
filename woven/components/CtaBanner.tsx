export default function CtaBanner() {
  return (
    <div className="relative z-10 bg-bg-deep flex flex-col md:flex-row justify-between items-center gap-8 px-6 md:px-12 py-20 overflow-hidden border-t-4 border-forest/20">
      {/* decorative emojis */}
      <span aria-hidden className="absolute right-20 top-5 text-[8rem] opacity-[.12] animate-floatEmoji select-none pointer-events-none">🎉</span>
      <span aria-hidden className="absolute left-[40%] bottom-2.5 text-[5rem] opacity-10 pointer-events-none select-none" style={{ animation: 'floatEmoji 5s ease-in-out infinite alternate-reverse' }}>✨</span>

      <div className="relative z-10 text-center md:text-left">
        <h2 className="font-serif text-4xl md:text-5xl font-black text-ink leading-tight tracking-tight mb-2">
          What&rsquo;s your <i className="text-forest">secret?</i>
        </h2>
        <p className="text-sm opacity-65 font-bold">From €34 · Free returns · Ships in 5–7 days · Organic cotton</p>
      </div>

      <a
        href="#create"
        className="relative z-10 bg-forest text-white border-[2.5px] border-ink rounded-full font-extrabold text-sm px-11 py-5 shadow-[5px_5px_0_#0D2A4A] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_#0D2A4A] transition-all whitespace-nowrap"
      >
        🤫 Hide a secret now →
      </a>
    </div>
  )
}
