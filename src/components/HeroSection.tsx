import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, Sparkles } from 'lucide-react'
import type { ScrollState } from './three/GoldNecklaceModel'

gsap.registerPlugin(ScrollTrigger)

const HeroCanvas = lazy(() => import('./three/HeroCanvas'))

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl')),
    )
  } catch {
    return false
  }
}

const SCROLL_SCENES = [
  {
    title: 'Sculpted in Pure Radiance',
    caption: 'Suspended in warm studio light, every link reflects generations of goldsmithing poise.',
  },
  {
    title: 'Fluid Collar Architecture',
    caption: 'Hand-aligned gold links drape naturally along the neckline with effortless balance.',
  },
  {
    title: 'Intricate Filigree & Setting',
    caption: 'A lotus-inspired medallion framed in micro-granulation and deep crimson cabochon warmth.',
  },
  {
    title: 'Lustre That Endures',
    caption: 'Brushed antique recesses meet mirror-polished champagne gold highlights.',
  },
]

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const scrollState = useRef<ScrollState>({ progress: 0 })
  const [activeScene, setActiveScene] = useState(0)
  const [webglReady, setWebglReady] = useState(true)
  const [reducedMotion, setReducedMotion] = useState(false)

  useEffect(() => {
    setWebglReady(supportsWebGL())
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReducedMotion(mq.matches)
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.6,
      onUpdate: (self) => {
        scrollState.current.progress = self.progress
        if (self.progress < 0.22) setActiveScene(0)
        else if (self.progress < 0.46) setActiveScene(1)
        else if (self.progress < 0.72) setActiveScene(2)
        else setActiveScene(3)
      },
    })

    return () => {
      trigger.kill()
    }
  }, [])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative h-[300vh] md:h-[340vh] w-full bg-[#171512] text-[#F8F5EC]"
      aria-label="RJ GOLD Hero Showcase"
    >
      {/* Sticky full-screen cinematic stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Subtle studio radial ambient glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 76% 46%, rgba(197, 161, 90, 0.18) 0%, rgba(33, 26, 18, 0.72) 42%, rgba(23, 21, 18, 1) 80%)',
          }}
        />

        {/* 3D Gold Necklace Canvas or Static Fallback */}
        <div className="absolute inset-0 z-10">
          {webglReady ? (
            <Suspense
              fallback={
                <div className="flex h-full w-full items-center justify-center bg-[#171512]">
                  <div className="flex flex-col items-center gap-3 text-[#C5A15A]">
                    <Sparkles className="h-5 w-5 animate-pulse" />
                    <span className="text-[11px] uppercase tracking-[0.28em]">
                      Preparing Studio
                    </span>
                  </div>
                </div>
              }
            >
              <HeroCanvas scrollState={scrollState} reducedMotion={reducedMotion} />
            </Suspense>
          ) : (
            <img
              src="/images/hero-fallback.jpg"
              alt="RJ GOLD handcrafted fine gold necklace"
              className="h-full w-full object-cover opacity-85"
            />
          )}
        </div>

        {/* Editorial Foreground Layer */}
        <div className="rj-container relative z-20 flex h-full flex-col justify-between pt-28 pb-10 md:pt-32 md:pb-12 pointer-events-none">
          {/* Scene 01 Main Hero Copy */}
          <div
            className={`max-w-xl transition-all duration-700 ease-out ${
              activeScene === 0
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-6 pointer-events-none'
            }`}
          >
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.32em] text-[#C5A15A]">
              <span className="h-px w-8 bg-[#C5A15A]/70" />
              Coimbatore &middot; Tamil Nadu
            </p>

            <h1 className="font-serif text-5xl font-normal leading-[1.04] tracking-tight text-[#FFFDF7] sm:text-6xl lg:text-[4.5rem]">
              <span className="block text-sm font-sans font-medium uppercase tracking-[0.38em] text-[#D4AF37] mb-3">
                RJ GOLD
              </span>
              Timeless Elegance.
              <span className="block italic font-normal text-[#E5C97B]">
                Crafted to Last Forever.
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#F8F5EC]/80 sm:text-base">
              Discover the beauty of fine gold jewellery, where timeless craftsmanship meets elegant design.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4 pointer-events-auto">
              <a
                href="#collections"
                className="group inline-flex items-center gap-3 bg-[#C5A15A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#171512] transition-colors duration-300 hover:bg-[#D4AF37]"
              >
                Explore Collection
                <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 border border-[#C5A15A]/50 bg-[#171512]/40 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F5EC] transition-colors duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37]"
              >
                Contact Us
              </a>
            </div>
          </div>

          {/* Scroll-driven Editorial Captions */}
          {activeScene > 0 && (
            <div className="max-w-md transition-all duration-500 ease-out">
              <p className="mb-3 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.28em] text-[#C5A15A]">
                <span className="h-px w-6 bg-[#C5A15A]/70" />
                RJ GOLD Craft
              </p>
              <h2 className="font-serif text-3xl font-normal text-[#FFFDF7] sm:text-4xl">
                {SCROLL_SCENES[activeScene].title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#F8F5EC]/75">
                {SCROLL_SCENES[activeScene].caption}
              </p>
            </div>
          )}

          {/* Subtle Bottom Scroll Hint */}
          <div className="flex items-end justify-end pt-5">
            <div className="hidden sm:flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-[#F8F5EC]/55">
              <span>Scroll to explore</span>
              <span className="h-4 w-px bg-[#C5A15A]/50" />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
