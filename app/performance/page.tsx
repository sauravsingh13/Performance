export const revalidate = 120

export default async function PerformancePage() {
  const tips = [
    'Use next/font for CLS-free text rendering (display=swap, preloaded)',
    'Set explicit width/height on <Image/> and define sizes',
    'Defer non-critical scripts (strategy=afterInteractive or lazyOnload)',
    'Analyze bundle: npm run analyze',
    'Cache static assets aggressively (immutable), use ISR/SSG for content'
  ]
  return (
    <section className="space-y-6">
      <h2 className="text-3xl font-semibold">Performance tips</h2>
      <p className="text-gray-300">This page is statically regenerated with <code>revalidate=120</code>.</p>
      <ol className="list-decimal pl-6 text-gray-300 space-y-2">
        {tips.map((t, i) => <li key={i}>{t}</li>)}
      </ol>
    </section>
  )
}
