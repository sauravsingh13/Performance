import Image from 'next/image'
import dynamic from 'next/dynamic'

const HeavyWidget = dynamic(() => import('@/components/HeavyWidget'), { ssr: false, loading: () => <div className="text-gray-300">Loading widget…</div> })

export default function Home() {
  return (
    <section className="grid gap-10 md:grid-cols-2 items-center">
      <div className="space-y-6">
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">Next.js Performance Optimization Demo</h1>
        <p className="text-gray-300">Using next/font, image optimization, dynamic imports, caching headers, and ISR.</p>
        <ul className="list-disc pl-6 text-gray-300 space-y-2">
          <li>Core Web Vitals friendly font loading</li>
          <li>Optimized images with width/height</li>
          <li>Deferring non-critical scripts</li>
          <li>Bundle analysis via @next/bundle-analyzer</li>
        </ul>
      </div>
      <div className="justify-self-center">
        <Image
          src="https://images.unsplash.com/photo-1526498460520-4c246339dccb?q=80&w=1200&auto=format&fit=crop"
          alt="Laptop"
          width={520}
          height={360}
          sizes="(max-width: 768px) 100vw, 520px"
          className="rounded-2xl shadow-2xl"
          priority
        />
      </div>
      <div className="md:col-span-2">
        <HeavyWidget />
      </div>
    </section>
  )
}
