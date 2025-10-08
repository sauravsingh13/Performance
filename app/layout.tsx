import type { Metadata } from 'next'
import './globals.css'
import { Inter } from 'next/font/google'
import Script from 'next/script'

const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Next.js Performance Demo',
  description: 'App Router + Tailwind + perf best practices',
  metadataBase: new URL('http://localhost:3000'),
  other: { 'theme-color': '#0b0f19' }
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className="min-h-screen antialiased">
        <div className="container mx-auto px-4 py-6">
          <header className="flex items-center justify-between">
            <a href="/" className="text-xl font-semibold">Perf Demo</a>
            <nav className="flex gap-4 text-sm text-gray-300">
              <a className="hover:underline" href="/performance">Performance</a>
              <a className="hover:underline" href="/api/hello">API</a>
            </nav>
          </header>
          <main className="py-8">{children}</main>
          <footer className="py-10 text-sm text-gray-400">Optimized with Next best practices.</footer>
        </div>
        <Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" strategy="afterInteractive" />
        <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);} gtag('js',new Date()); gtag('config','GA_MEASUREMENT_ID');`}</Script>
      </body>
    </html>
  )
}
