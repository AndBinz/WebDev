import Link from 'next/link'

export default function SuccessPage() {
  return (
    <main
      className="min-h-screen bg-bg flex flex-col items-center justify-center px-6 text-center"
      style={{
        backgroundImage:
          'radial-gradient(circle at 20% 30%, rgba(249,224,59,.28) 0%, transparent 40%), radial-gradient(circle at 80% 70%, rgba(129,212,250,.22) 0%, transparent 38%)',
      }}
    >
      {/* Big emoji */}
      <div className="text-7xl mb-6 animate-bounce">🤫</div>

      <div className="bg-white rounded-3xl border-[2.5px] border-forest shadow-[8px_8px_0_#2B82C9] px-10 py-12 max-w-md w-full">
        <div className="text-[10px] tracking-widest uppercase text-forest font-extrabold mb-4">
          Order confirmed ✦
        </div>

        <h1 className="font-serif text-4xl font-black text-ink leading-tight tracking-tight mb-4">
          Your secret is <i className="text-forest">safe</i> with us.
        </h1>

        <p className="text-[14px] text-ink/65 font-semibold leading-relaxed mb-8">
          We&rsquo;ve received your order and your secret is heading to production.
          Expect delivery in <strong className="text-ink">5–7 business days</strong>.
          <br /><br />
          Remember: only you (and whoever scans) will know 🎉
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="bg-forest text-white rounded-full font-extrabold text-[13px] px-8 py-4 no-underline shadow-[3px_3px_0_#0D2A4A] hover:bg-ink hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_#2B82C9] transition-all text-center"
          >
            🛍️ Order another shirt
          </Link>
          <Link
            href="/"
            className="text-[12px] font-bold text-forest/70 no-underline hover:text-forest transition-colors"
          >
            ← Back to home
          </Link>
        </div>
      </div>

      <p className="mt-8 text-[11px] opacity-40 font-bold">Woven · Your secret, printed.</p>
    </main>
  )
}
