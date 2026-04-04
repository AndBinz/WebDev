import Image from 'next/image'

/* Real Unsplash photos – laughing, casual fashion */
const PHOTOS = [
  {
    id: 'tall',
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=720&q=80',
    alt: 'Friends laughing together',
    caption: '@sofia_w — "scanned it at Christmas 😭❤️"',
    dot: '#A5D6A7',
    tall: true,
    aspect: '360/680',
  },
  {
    id: 'mid',
    src: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&q=80',
    alt: 'Man smiling in casual shirt',
    caption: '@kai — "my dad cried 😂"',
    dot: '#F9E03B',
    tall: false,
    aspect: '320/330',
  },
  {
    id: 'bot',
    src: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&q=80',
    alt: 'Woman laughing',
    caption: '@lena — "love note from 2019 💜"',
    dot: '#7B5EA7',
    tall: false,
    aspect: '320/330',
  },
]

export default function Gallery() {
  return (
    <section id="gallery" className="relative z-10 px-6 md:px-12 py-24 bg-bg-light">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
        <div>
          <p className="text-[10px] tracking-[.2em] uppercase text-forest font-extrabold mb-2">Community gallery</p>
          <h2 className="font-serif text-4xl md:text-5xl font-black tracking-tight leading-tight">
            Real secrets,<br /><i className="text-forest">real smiles.</i>
          </h2>
        </div>
        <a href="#" className="text-[13px] font-extrabold text-forest no-underline hover:underline">
          View all →
        </a>
      </div>

      <div className="gal-grid">
        {PHOTOS.map((p) => (
          <div
            key={p.id}
            className={`relative rounded-[22px] overflow-hidden cursor-pointer border-2 border-forest/15 shadow-[4px_4px_0_rgba(43,130,201,.15)] hover:shadow-[7px_7px_0_rgba(43,130,201,.25)] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all group ${p.tall ? 'gal-tall' : ''}`}
          >
            <Image
              src={p.src}
              alt={p.alt}
              width={p.tall ? 360 : 320}
              height={p.tall ? 680 : 330}
              className="w-full h-full object-cover"
              sizes="(max-width: 768px) 50vw, 33vw"
            />

            {/* colour dot */}
            <div
              className="absolute top-3 left-3 w-5 h-5 rounded-full border-2 border-white"
              style={{ background: p.dot }}
            />

            {/* hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <span className="text-white text-[13px] font-bold">{p.caption}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
