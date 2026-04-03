import Image from 'next/image'
import SecretComposer from './SecretComposer'

const PILLS = [
  '😂 Hidden jokes',
  '❤️ Love messages',
  '📍 Secret coords',
  '🎵 Playlist links',
  '🎁 Surprise reveals',
]

/* Real Unsplash photos for the hero person-cards */
const PERSON_CARDS = [
  {
    src: 'https://images.unsplash.com/photo-1502685104226-ee32379fefbe?w=600&h=900&fit=crop&q=80',
    alt: 'Woman laughing, wearing a solid tee',
    tag: '@maya_w 🤫 "try scanning my shirt"',
    dot: '#2B82C9',
    sticker: 'MY\nSECRET',
    tall: true,
    delay: '.25s',
  },
  {
    src: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=400&fit=crop&q=80',
    alt: 'Man smiling in a casual shirt',
    tag: '@carlos.v 😂 "joke inside"',
    dot: '#0288D1',
    sticker: 'SCAN\nME!',
    tall: false,
    delay: '.40s',
  },
  {
    src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=400&fit=crop&q=80',
    alt: 'Woman laughing with a bright smile',
    tag: '@lena.m ❤️ "love note inside"',
    dot: '#F9A825',
    sticker: 'TOP\nSECRET',
    tall: false,
    delay: '.55s',
  },
]

export default function Hero() {
  return (
    <section className="relative z-10 min-h-screen grid grid-cols-1 md:grid-cols-2 items-center pt-20 overflow-hidden">
      {/* ── LEFT – headline + composer ── */}
      <div className="flex flex-col px-6 md:px-14 py-16">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 bg-sun text-ink rounded-full px-4 py-2 text-[11px] font-extrabold tracking-widest uppercase w-fit mb-6 border-2 border-black/10 shadow-[3px_3px_0_rgba(0,0,0,.12)] animate-popIn"
          style={{ animationDelay: '.2s' }}
        >
          <span className="animate-wiggle inline-block">🤫</span>
          Your secret is safe with us
        </div>

        {/* Headline */}
        <h1
          className="font-serif text-5xl md:text-6xl lg:text-7xl font-black leading-[1.02] tracking-tight mb-2 animate-slideUp opacity-0"
          style={{ animationDelay: '.35s', animationFillMode: 'forwards' }}
        >
          Hide a{' '}
          <span className="italic text-forest">secret</span>
          <br />
          inside your
          <br />
          <span className="h-sun">shirt.</span>
        </h1>

        {/* Squiggle */}
        <div
          className="mb-5 animate-slideUp opacity-0"
          style={{ animationDelay: '.48s', animationFillMode: 'forwards' }}
        >
          <svg viewBox="0 0 200 12" fill="none" className="w-48 h-3 squiggle">
            <path
              d="M0 6 Q10 0 20 6 Q30 12 40 6 Q50 0 60 6 Q70 12 80 6 Q90 0 100 6 Q110 12 120 6 Q130 0 140 6 Q150 12 160 6 Q170 0 180 6 Q190 12 200 6"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Description */}
        <p
          className="text-[15px] leading-relaxed max-w-sm mb-7 font-semibold animate-slideUp opacity-0"
          style={{ animationDelay: '.54s', animationFillMode: 'forwards' }}
        >
          Type a joke, a love note, a life motto — anything. We encode it as a QR code and print it invisibly on your shirt.{' '}
          <strong className="text-forest">Only scanners know what it says.</strong>
        </p>

        {/* Pills */}
        <div
          className="flex flex-wrap gap-2.5 mb-9 animate-slideUp opacity-0"
          style={{ animationDelay: '.64s', animationFillMode: 'forwards' }}
        >
          {PILLS.map((p) => (
            <div
              key={p}
              className="flex items-center gap-1.5 bg-white rounded-full px-3.5 py-1.5 text-[11px] font-bold text-ink border border-forest/20 shadow-[2px_2px_0_rgba(43,130,201,.1)] hover:-translate-y-0.5 hover:shadow-[3px_5px_0_rgba(43,130,201,.15)] transition-all cursor-default"
            >
              {p}
            </div>
          ))}
        </div>

        {/* Stats */}
        <div
          className="flex gap-8 mb-10 animate-slideUp opacity-0"
          style={{ animationDelay: '.72s', animationFillMode: 'forwards' }}
        >
          {[
            { n: '12k+', label: 'Secrets worn' },
            { n: '98%',  label: 'Smiles caused' },
            { n: '∞',    label: 'Possible secrets' },
          ].map((s) => (
            <div key={s.label}>
              <div className="font-serif text-3xl font-black leading-none text-forest">{s.n}</div>
              <div className="text-[10px] font-bold opacity-50 mt-1 uppercase tracking-widest">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Composer – client component */}
        <div
          className="animate-slideUp opacity-0"
          style={{ animationDelay: '.82s', animationFillMode: 'forwards' }}
        >
          <SecretComposer />
        </div>
      </div>

      {/* ── RIGHT – real person photos ── */}
      <div className="hidden md:grid grid-cols-2 grid-rows-2 gap-2.5 h-screen px-3 pb-7 pt-[86px]">
        {PERSON_CARDS.map((card) => (
          <div
            key={card.tag}
            className={`relative rounded-3xl overflow-hidden cursor-pointer border-2 border-forest/15 shadow-[5px_5px_0_rgba(43,130,201,.25)] hover:scale-[1.04] hover:-rotate-[.5deg] hover:-translate-y-1 hover:shadow-[8px_10px_0_rgba(43,130,201,.3)] transition-all duration-300 person-card animate-cardIn group ${card.tall ? 'row-span-2' : ''}`}
            style={{ animationDelay: card.delay }}
          >
            <Image
              src={card.src}
              alt={card.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 0px, 25vw"
              priority={card.tall}
            />

            {/* QR badge overlay */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white/90 rounded-xl shadow-lg flex flex-col items-center justify-center gap-0.5 opacity-80">
              <div className="grid grid-cols-3 gap-0.5 w-10 h-10 p-1 bg-white rounded">
                {Array.from({ length: 9 }).map((_, i) => (
                  <div
                    key={i}
                    className="rounded-[1px]"
                    style={{ background: [0,2,6,8].includes(i) ? '#0D2A4A' : [4].includes(i) ? '#0D2A4A' : 'transparent' }}
                  />
                ))}
              </div>
              <span className="text-[6px] font-black tracking-wider text-ink/50 uppercase">scan me</span>
            </div>

            {/* Spinning sticker */}
            <div className="absolute top-2.5 right-2.5 bg-sun rounded-full w-11 h-11 flex items-center justify-center text-[9px] font-black uppercase tracking-wider text-ink text-center leading-tight border-2 border-black/10 shadow-[2px_2px_0_rgba(0,0,0,.12)] animate-spinSlow">
              {card.sticker.split('\n').map((line, i) => (
                <span key={i}>{line}{i === 0 && <br />}</span>
              ))}
            </div>

            {/* Colour pill */}
            <div
              className="absolute top-3 left-3 w-6 h-6 rounded-full border-[2.5px] border-white/90"
              style={{ background: card.dot }}
            />

            {/* Hover tag */}
            <div className="card-tag absolute bottom-3 left-3 bg-white/95 rounded-full px-3 py-1 text-[10px] font-extrabold text-ink opacity-0 transition-opacity border border-forest/20">
              {card.tag}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
