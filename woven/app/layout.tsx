import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: "WOVEN — What's your secret? 🤫",
  description:
    'Hide a secret message inside your shirt. QR-encoded secrets printed on premium organic cotton.',
  openGraph: {
    title: "WOVEN — What's your secret?",
    description:
      'Type a joke, a love note, a life motto — encoded as a QR code and printed invisibly on your shirt.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,400;0,700;0,900;1,400;1,700;1,900&family=Nunito:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans bg-bg text-ink overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
