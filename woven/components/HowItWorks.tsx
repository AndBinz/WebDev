const STEPS = [
  {
    icon: '✍️',
    n: '01',
    title: 'Write your secret',
    body: 'A joke, a love note, GPS coords, a roast, a URL, your WiFi password — anything up to 300 characters.',
    barClass: 'step-bar-blue',
  },
  {
    icon: '🔐',
    n: '02',
    title: 'We encode it',
    body: 'Your message is turned into a QR code and printed on 100% organic cotton. The shirt looks totally normal to the naked eye.',
    barClass: 'step-bar-yellow',
  },
  {
    icon: '😱',
    n: '03',
    title: 'Watch reactions',
    body: 'Anyone who scans discovers your secret. Laughs, tears, gasps — all guaranteed. Every shirt starts a story.',
    barClass: 'step-bar-sky',
  },
]

export default function HowItWorks() {
  return (
    <section id="how" className="relative z-10 px-6 md:px-12 py-24 bg-bg-deep overflow-hidden">
      {/* decorative glow */}
      <div
        aria-hidden
        className="absolute -top-24 -right-20 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F9E03B, transparent 70%)', opacity: .2, filter: 'blur(40px)' }}
      />

      <p className="text-[10px] tracking-[.2em] uppercase text-forest font-extrabold mb-2">How it works</p>
      <h2 className="font-serif text-4xl md:text-5xl font-black tracking-tight leading-tight">
        Three steps to<br />hide your <i className="text-forest">secret.</i>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
        {STEPS.map((s) => (
          <div
            key={s.n}
            className="relative bg-white rounded-3xl p-9 overflow-hidden border-2 border-forest/15 shadow-[5px_5px_0_rgba(43,130,201,.18)] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[8px_8px_0_rgba(43,130,201,.25)] transition-all"
          >
            <div className="w-14 h-14 rounded-2xl grid place-items-center text-2xl mb-5 bg-bg-light border-2 border-forest/15">
              {s.icon}
            </div>
            <div className="absolute top-5 right-5 font-serif text-[4.8rem] font-black opacity-[.06] leading-none text-forest select-none">
              {s.n}
            </div>
            <h3 className="font-serif text-xl font-black mb-2.5">{s.title}</h3>
            <p className="text-[13px] leading-relaxed opacity-60 font-semibold">{s.body}</p>
            <div className={`absolute bottom-0 left-0 right-0 h-1.5 rounded-b-3xl ${s.barClass}`} />
          </div>
        ))}
      </div>
    </section>
  )
}
