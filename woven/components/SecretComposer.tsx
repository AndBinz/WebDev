'use client'

import { useState, useRef, useCallback } from 'react'

/* ── Shirt colour palette ── */
const COLORS = [
  { id: 'navy',   label: 'Navy',     hex: '#0D2A4A', qrDark: '#C8E6C9', qrLight: '#0D2A4A' },
  { id: 'white',  label: 'White',    hex: '#eeeeee', qrDark: '#0D2A4A', qrLight: '#eeeeee' },
  { id: 'sage',   label: 'Sage',     hex: '#A5D6A7', qrDark: '#0D2A4A', qrLight: '#A5D6A7' },
  { id: 'violet', label: 'Violet',   hex: '#7B5EA7', qrDark: '#ffffff', qrLight: '#7B5EA7' },
  { id: 'yellow', label: 'Yellow',   hex: '#F9E03B', qrDark: '#0D2A4A', qrLight: '#F9E03B' },
  { id: 'sky',    label: 'Sky Blue', hex: '#81D4FA', qrDark: '#0D2A4A', qrLight: '#81D4FA' },
]

const IDEAS = [
  { label: 'WiFi password 😈',    text: 'My WiFi password is hunter2 😈' },
  { label: 'Food confession 🧀',  text: 'I put extra cheese on everything. No regrets. 🧀' },
  { label: 'Classic joke 😂',     text: "If you can read this, you're standing too close 😂" },
  { label: 'Savage 💅',           text: 'This shirt costs more than your opinion of it 💅' },
]

const MAX = 300

/* ── tiny floating emoji burst helper ── */
function spawnEmoji(x: number, y: number, emoji: string) {
  const el = document.createElement('div')
  el.className = 'emoji-float'
  el.textContent = emoji
  el.style.left = `${x - 14}px`
  el.style.top  = `${y - 10}px`
  document.body.appendChild(el)
  setTimeout(() => el.remove(), 900)
}

function spawnEmojiFromEl(el: HTMLElement | null, emoji: string) {
  if (!el) return
  const r = el.getBoundingClientRect()
  spawnEmoji(r.left + r.width / 2, r.top + window.scrollY, emoji)
}

/* ── Shirt SVG mockup ── */
function ShirtMock({ fill, qrRef }: { fill: string; qrRef: React.RefObject<HTMLCanvasElement> }) {
  return (
    <div className="relative w-28">
      <svg viewBox="0 0 200 220" xmlns="http://www.w3.org/2000/svg" className="w-full block">
        <path
          d="M60 10 C60 10 75 30 100 30 C125 30 140 10 140 10 L180 40 L160 60 L155 55 L155 210 L45 210 L45 55 L40 60 L20 40 Z"
          fill={fill}
          stroke="rgba(0,0,0,.08)"
          strokeWidth="1.5"
        />
      </svg>
      {/* QR canvas sits at chest position */}
      <div className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-9 h-9">
        <canvas ref={qrRef} className="shirt-qr-canvas w-full h-full" />
      </div>
    </div>
  )
}

/* ── Main component ── */
export default function SecretComposer() {
  const [message,   setMessage]   = useState('')
  const [colorId,   setColorId]   = useState('navy')
  const [generated, setGenerated] = useState(false)
  const [ordering,  setOrdering]  = useState(false)

  const mainQrRef  = useRef<HTMLCanvasElement>(null)
  const shirtQrRef = useRef<HTMLCanvasElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  const color = COLORS.find(c => c.id === colorId)!
  const encodeButtonRef = useRef<HTMLButtonElement>(null)

  /* Auto-grow textarea */
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const ta = e.currentTarget
    setMessage(ta.value)
    ta.style.height = 'auto'
    ta.style.height = Math.max(115, ta.scrollHeight) + 'px'
  }

  /* Select an idea chip */
  const applyIdea = (text: string, e: React.MouseEvent) => {
    setMessage(text)
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.focus()
    }
    spawnEmojiFromEl(e.currentTarget as HTMLElement, '💡')
  }

  /* Generate QR on both canvases */
  const generateQR = useCallback(async () => {
    const text = message.trim()
    if (!text) {
      textareaRef.current?.focus()
      if (textareaRef.current) textareaRef.current.style.outline = '2.5px solid #2B82C9'
      setTimeout(() => { if (textareaRef.current) textareaRef.current.style.outline = '' }, 800)
      return
    }

    const QRCode = (await import('qrcode')).default

    await Promise.all([
      QRCode.toCanvas(mainQrRef.current!, text, {
        width: 148, margin: 1,
        color: { dark: '#0D2A4A', light: '#ffffff' },
      }),
      QRCode.toCanvas(shirtQrRef.current!, text, {
        width: 34, margin: 0,
        color: { dark: color.qrDark, light: color.qrLight },
      }),
    ])

    setGenerated(true)
    spawnEmojiFromEl(encodeButtonRef.current, '🤫')
    setTimeout(() => spawnEmojiFromEl(encodeButtonRef.current, '✨'), 150)

    setTimeout(() => {
      document.getElementById('result-panel')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }, 120)
  }, [message, color])

  /* Re-render shirt QR when colour changes (if already generated) */
  const changeColor = useCallback(async (id: string) => {
    setColorId(id)
    if (!generated || !message.trim()) return
    const c = COLORS.find(x => x.id === id)!
    const QRCode = (await import('qrcode')).default
    await QRCode.toCanvas(shirtQrRef.current!, message.trim(), {
      width: 34, margin: 0,
      color: { dark: c.qrDark, light: c.qrLight },
    })
  }, [generated, message])

  /* Download main QR */
  const downloadQR = (e: React.MouseEvent) => {
    if (!mainQrRef.current) return
    const a = document.createElement('a')
    a.download = 'woven-secret-qr.png'
    a.href = mainQrRef.current.toDataURL()
    a.click()
    spawnEmojiFromEl(e.currentTarget as HTMLElement, '⬇️')
  }

  /* Reset */
  const reset = () => {
    setGenerated(false)
    textareaRef.current?.focus()
  }

  /* Stripe checkout */
  const handleOrder = async (e: React.MouseEvent) => {
    const text = message.trim()
    if (!text) return
    spawnEmojiFromEl(e.currentTarget as HTMLElement, '🎉')
    setOrdering(true)
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: text, color: color.id, colorLabel: color.label }),
      })
      const data = await res.json()
      if (data.url) {
        window.location.href = data.url
      } else {
        alert(data.error ?? 'Something went wrong. Please try again.')
        setOrdering(false)
      }
    } catch {
      alert('Network error. Please try again.')
      setOrdering(false)
    }
  }

  return (
    <div id="create">
      {/* Label */}
      <div className="flex items-center gap-2 text-[11px] font-extrabold tracking-widest uppercase text-forest mb-2.5">
        <span className="animate-bounce inline-block">👇</span> Type your secret message
      </div>

      {/* Composer card */}
      <div
        className="composer-wrap bg-white rounded-3xl border-[2.5px] border-forest shadow-[6px_6px_0_#2B82C9] overflow-hidden transition-all"
      >
        {/* Fake window chrome */}
        <div className="bg-forest px-5 py-2.5 flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-300" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-400" />
          <span className="ml-auto text-[9px] tracking-widest uppercase text-white/50 font-bold">
            Your secret ✦ encrypted in QR
          </span>
        </div>

        {/* Textarea */}
        <textarea
          ref={textareaRef}
          value={message}
          onChange={handleInput}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); generateQR() } }}
          placeholder={`e.g. "I actually hate Mondays too 😅" or your Spotify playlist link…`}
          maxLength={MAX}
          spellCheck={false}
          className="w-full min-h-[115px] resize-none border-0 outline-none bg-white font-serif text-lg italic text-ink px-6 py-5 leading-relaxed placeholder:text-ink/25 caret-forest"
          style={{ caretColor: '#2B82C9' }}
        />

        {/* Idea chips */}
        <div className="flex flex-wrap items-center gap-2 px-4 py-2.5 border-t border-dashed border-forest/20">
          <span className="text-[9px] font-extrabold opacity-40 uppercase tracking-wider shrink-0">Try:</span>
          {IDEAS.map(idea => (
            <button
              key={idea.label}
              onClick={e => applyIdea(idea.text, e)}
              className="bg-bg-light border border-forest/20 rounded-full px-2.5 py-1 text-[10px] font-bold text-leaf hover:bg-sun hover:text-ink hover:scale-105 transition-all cursor-pointer"
            >
              {idea.label}
            </button>
          ))}
        </div>

        {/* Colour picker */}
        <div className="flex items-center gap-2 px-4 py-2 border-t border-dashed border-forest/20">
          <span className="text-[9px] font-extrabold opacity-40 uppercase tracking-wider mr-1 shrink-0">Shirt colour:</span>
          {COLORS.map(c => (
            <button
              key={c.id}
              title={c.label}
              onClick={() => changeColor(c.id)}
              className={`w-5 h-5 rounded-full border-2 transition-transform shrink-0 ${
                colorId === c.id
                  ? 'scale-[1.35] border-forest'
                  : 'border-black/10 hover:scale-125'
              }`}
              style={{ background: c.hex }}
            />
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex justify-between items-center px-4 py-3 bg-card-bg border-t border-forest/10">
          <span className="text-[11px] font-bold opacity-40">{message.length} / {MAX}</span>
          <button
            ref={encodeButtonRef}
            onClick={generateQR}
            className="bg-forest text-white rounded-full font-extrabold text-[12px] tracking-wide px-6 py-3 shadow-[3px_3px_0_#0D2A4A] hover:bg-ink hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_#2B82C9] active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0_#0D2A4A] transition-all"
          >
            Encode my secret 🤫
          </button>
        </div>
      </div>

      {/* ── Result panel ── */}
      <div
        id="result-panel"
        className={`result-panel bg-gradient-to-br from-bg-light to-white border-t-2 border-dashed border-forest rounded-b-3xl px-5 py-6 flex flex-col items-center gap-4 ${generated ? 'show' : 'hidden'}`}
      >
        <p className="text-[11px] tracking-widest uppercase text-forest font-extrabold flex items-center gap-2">
          <span className="text-lg animate-popIn inline-block">🎉</span> Your secret is encoded!
        </p>

        <div className="flex flex-wrap gap-6 items-start justify-center">
          {/* Main QR */}
          <div className="bg-white rounded-2xl p-3 shadow-[4px_4px_0_#2B82C9] border-2 border-forest flex flex-col items-center gap-2">
            <canvas ref={mainQrRef} />
            <span className="text-[9px] tracking-widest uppercase opacity-50 font-bold">📱 Scan to reveal</span>
          </div>

          {/* Shirt preview */}
          <div className="flex flex-col items-center gap-2">
            <ShirtMock fill={color.hex} qrRef={shirtQrRef} />
            <span className="text-[9px] tracking-widest uppercase opacity-40 font-bold">Printed placement</span>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-wrap gap-2.5 justify-center">
          <button
            onClick={reset}
            className="font-extrabold text-[11px] rounded-full px-5 py-2.5 border-2 border-forest text-forest shadow-[2px_2px_0_#2B82C9] hover:bg-forest hover:text-white hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_#0D2A4A] transition-all"
          >
            ✏️ Change secret
          </button>
          <button
            onClick={downloadQR}
            className="font-extrabold text-[11px] rounded-full px-5 py-2.5 border-2 border-forest text-forest shadow-[2px_2px_0_#2B82C9] hover:bg-forest hover:text-white hover:-translate-x-px hover:-translate-y-px hover:shadow-[3px_3px_0_#0D2A4A] transition-all"
          >
            ⬇️ Download QR
          </button>
          <button
            onClick={handleOrder}
            disabled={ordering}
            className="font-extrabold text-[11px] rounded-full px-5 py-2.5 bg-forest text-white border-2 border-forest shadow-[3px_3px_0_#0D2A4A] hover:bg-ink hover:border-ink hover:-translate-x-px hover:-translate-y-px hover:shadow-[4px_4px_0_#2B82C9] disabled:opacity-60 disabled:cursor-wait transition-all"
          >
            {ordering ? '⏳ Redirecting…' : '🛍️ Order this shirt →'}
          </button>
        </div>
      </div>
    </div>
  )
}
