const ITEMS = [
  { icon: '🤫', text: 'Hidden messages' },
  { icon: '✦',  text: '100% Organic Cotton' },
  { icon: '😂', text: 'Jokes, roasts & confessions' },
  { icon: '✦',  text: 'Ships in 5–7 days' },
  { icon: '❤️', text: 'Love notes & surprises' },
  { icon: '✦',  text: 'Free returns' },
  { icon: '📍', text: 'Secret coordinates' },
  { icon: '✦',  text: 'Unisex XS–3XL' },
  { icon: '🎵', text: 'Playlist links' },
]

export default function ProofStrip() {
  // Duplicate for seamless loop
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="bg-forest py-4 overflow-hidden relative z-10">
      <div className="strip-track">
        {doubled.map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase text-white/80 whitespace-nowrap">
            <b className="text-sun">{item.icon}</b>
            {item.text}
          </div>
        ))}
      </div>
    </div>
  )
}
