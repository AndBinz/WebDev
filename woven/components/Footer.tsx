export default function Footer() {
  return (
    <footer className="bg-ink text-white px-6 md:px-12 pt-12 pb-7 relative z-10">
      <div className="flex flex-wrap justify-between items-start gap-7 pb-9 border-b border-white/10">
        {/* Brand */}
        <div>
          <div className="font-serif text-3xl font-black italic">
            Wo<span className="text-sun">ven</span> 🤫
          </div>
          <div className="text-xs opacity-40 mt-1 font-bold">Your secret, printed.</div>
        </div>

        {/* Shop */}
        <div>
          <h4 className="text-[10px] tracking-widest uppercase opacity-40 mb-3.5 font-extrabold">Shop</h4>
          {['Create a shirt', 'Gift cards', 'Bulk / events'].map((l) => (
            <a key={l} href="#" className="block text-[13px] text-white/60 no-underline mb-1.5 font-semibold hover:text-white transition-colors">
              {l}
            </a>
          ))}
        </div>

        {/* Info */}
        <div>
          <h4 className="text-[10px] tracking-widest uppercase opacity-40 mb-3.5 font-extrabold">Info</h4>
          {['About us', 'Sustainability', 'Sizing guide'].map((l) => (
            <a key={l} href="#" className="block text-[13px] text-white/60 no-underline mb-1.5 font-semibold hover:text-white transition-colors">
              {l}
            </a>
          ))}
        </div>

        {/* Help */}
        <div>
          <h4 className="text-[10px] tracking-widest uppercase opacity-40 mb-3.5 font-extrabold">Help</h4>
          {['FAQ', 'Shipping & returns', 'Contact'].map((l) => (
            <a key={l} href="#" className="block text-[13px] text-white/60 no-underline mb-1.5 font-semibold hover:text-white transition-colors">
              {l}
            </a>
          ))}
        </div>
      </div>

      <div className="flex flex-wrap justify-between items-center pt-6 gap-2.5">
        <span className="text-[10px] opacity-30 font-bold">
          © 2026 Woven. Your secret is safe with us 🤫
        </span>
        <div className="flex gap-3.5">
          {['Instagram', 'TikTok', 'Pinterest'].map((s) => (
            <a key={s} href="#" className="text-[12px] text-white/35 no-underline font-bold hover:text-white transition-colors">
              {s}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
