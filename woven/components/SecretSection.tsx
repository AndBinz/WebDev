const EXAMPLES = [
  {
    emoji: '😂',
    text: '"I googled every single thing I said at that meeting"',
    sub: 'Great for work shirts',
  },
  {
    emoji: '❤️',
    text: 'The GPS coordinates of your first date',
    sub: 'Perfect anniversary gift',
  },
  {
    emoji: '🎵',
    text: 'A Spotify link to a playlist you made for them',
    sub: 'For the music lover',
  },
  {
    emoji: '🔥',
    text: '"If you scanned this, you\'re officially nosy 😏"',
    sub: 'For the bold ones',
  },
]

/* 7×7 fake QR pattern */
const PATTERN = [
  1,1,1,0,1,1,1,
  1,0,1,0,1,0,1,
  1,0,1,0,1,0,1,
  0,0,0,1,0,0,0,
  1,1,1,0,0,1,0,
  1,0,0,0,1,0,1,
  1,1,1,0,1,1,1,
]

export default function SecretSection() {
  return (
    <section id="secret" className="relative z-10 px-6 md:px-12 py-24 bg-ink overflow-hidden">
      <span aria-hidden className="secret-watermark">🤫</span>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left – text */}
        <div>
          <p className="text-[10px] tracking-[.2em] uppercase text-sun font-extrabold mb-3.5">Why it&rsquo;s magical ✨</p>
          <h2 className="font-serif text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-5">
            Only <i className="text-sun">scanners</i><br />know the truth.
          </h2>
          <p className="text-[15px] leading-relaxed text-white/65 font-semibold max-w-sm mb-8">
            Your shirt looks completely normal. But anyone with a phone discovers your hidden message — a joke, a memory, a challenge, a confession.{' '}
            <strong className="text-sun">You control what they find.</strong>
          </p>

          <div className="flex flex-col gap-3">
            {EXAMPLES.map((ex) => (
              <div
                key={ex.emoji}
                className="flex items-center gap-3.5 bg-white/[.06] border border-white/10 rounded-2xl px-5 py-3.5 hover:bg-sun/[.08] hover:translate-x-1.5 transition-all"
              >
                <span className="text-[1.6rem] shrink-0">{ex.emoji}</span>
                <div>
                  <div className="text-[14px] font-semibold text-white/80">{ex.text}</div>
                  <div className="text-[12px] text-white/40 mt-0.5">{ex.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right – fake QR reveal card */}
        <div className="flex flex-col items-center gap-5">
          <div
            className="relative bg-white rounded-3xl p-8 w-full max-w-xs text-center border-[2.5px] border-sun shadow-[6px_6px_0_#F9E03B] overflow-hidden"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 14px, rgba(249,224,59,.06) 14px, rgba(249,224,59,.06) 15px)',
            }}
          >
            {/* fake QR */}
            <div className="w-32 h-32 mx-auto mb-4 bg-ink rounded-xl grid place-items-center">
              <div className="fqr">
                {PATTERN.map((v, i) => (
                  <div
                    key={i}
                    className="rounded-[1px]"
                    style={{ background: v ? '#0D2A4A' : 'white' }}
                  />
                ))}
              </div>
            </div>
            <div className="font-serif text-lg font-black text-ink mb-1.5">🤫 Scan to reveal</div>
            <div className="text-[13px] text-ink/55 font-semibold">Only 1 person knows what this says…</div>
          </div>

          <div className="text-[12px] font-extrabold text-sun flex items-center gap-1.5 tracking-wider uppercase">
            <span>→</span> What will yours say? <span>→</span>
          </div>
        </div>
      </div>
    </section>
  )
}
