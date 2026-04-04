const REVIEWS = [
  {
    text: '"I put the GPS coordinates of our first date inside. My husband scanned it on our anniversary and literally cried. Worth every cent."',
    name: 'Sofia R.',
    loc: 'Amsterdam, NL 🇳🇱',
    avatarBg: '#B9F6CA',
    skinTone: '#D4956A',
    hairColor: '#2C1403',
  },
  {
    text: '"Wrote \'if you scanned this, you\'re officially too curious 😂\' — three strangers came up to me at a festival to tell me they scanned it. Amazing."',
    name: 'Kai D.',
    loc: 'Berlin, DE 🇩🇪',
    avatarBg: '#E1F5FE',
    skinTone: '#C68642',
    hairColor: '#2A1506',
  },
  {
    text: '"Gifted one to my mum with a voice note link and a hidden message in Italian. She called me sobbing. 10/10 best gift idea on the internet."',
    name: 'Marco T.',
    loc: 'Milan, IT 🇮🇹',
    avatarBg: '#F3E5F5',
    skinTone: '#F4C2A1',
    hairColor: '#8B4513',
  },
]

function Avatar({ bg, skin, hair }: { bg: string; skin: string; hair: string }) {
  return (
    <svg viewBox="0 0 40 40" className="w-full h-full">
      <rect width="40" height="40" fill={bg} />
      <ellipse cx="20" cy="28" rx="14" ry="12" fill={skin} />
      <ellipse cx="20" cy="14" rx="9"  ry="10" fill={skin} />
      <ellipse cx="20" cy="9"  rx="10" ry="7"  fill={hair} />
    </svg>
  )
}

export default function Reviews() {
  return (
    <section className="relative z-10 px-6 md:px-12 py-24 bg-ink text-white overflow-hidden">
      {/* decorative quote */}
      <span
        aria-hidden
        className="absolute top-[-30px] left-8 font-serif text-[18rem] leading-none opacity-[.04] text-sun select-none pointer-events-none"
      >
        &ldquo;
      </span>

      <p className="text-[10px] tracking-[.2em] uppercase text-sun font-extrabold mb-2">Real reactions 😭😂❤️</p>
      <h2 className="font-serif text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
        Scanned, revealed,<br /><i className="text-sun">never forgotten.</i>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
        {REVIEWS.map((r) => (
          <div
            key={r.name}
            className="bg-white/5 border border-white/10 rounded-2xl p-7 hover:bg-sun/[.07] hover:-translate-y-1 transition-all"
          >
            <div className="text-sun tracking-widest mb-3.5 text-sm">★★★★★</div>
            <p className="text-[14px] leading-relaxed opacity-75 italic mb-4 font-semibold">{r.text}</p>
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-white/20 shrink-0">
                <Avatar bg={r.avatarBg} skin={r.skinTone} hair={r.hairColor} />
              </div>
              <div>
                <div className="text-[13px] font-extrabold">{r.name}</div>
                <div className="text-[10px] opacity-40 mt-0.5 font-semibold">{r.loc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
