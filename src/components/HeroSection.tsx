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
      className="relative h-[230vh] md:h-[340vh] w-full bg-[#171512] text-[#F8F5EC]"
      aria-label="RJ GOLD Hero Showcase"
    >
      {/* Sticky full-screen cinematic stage */}
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {/* Subtle studio radial ambient glow — centered behind necklace on mobile, right-margin on desktop */}
        <div
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{
            background:
              'radial-gradient(circle at 50% 53%, rgba(197, 161, 90, 0.22) 0%, rgba(33, 26, 18, 0.72) 42%, rgba(23, 21, 18, 1) 80%)',
          }}
        />
        <div
          className="pointer-events-none absolute inset-0 hidden md:block"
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
        <div className="rj-container relative z-20 flex h-full flex-col justify-between pt-24 pb-8 sm:pt-28 md:pt-32 md:pb-12 pointer-events-none">
          {/* Main Hero Copy — on mobile, headline sits at top while supporting copy & CTAs anchor at bottom with the 3D necklace showcased between them */}
          <div
            className={`flex flex-1 flex-col justify-between md:flex-none md:justify-start max-w-xl transition-all duration-700 ease-out ${
              activeScene === 0
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 -translate-y-6 pointer-events-none'
            }`}
          >
            <div>
              <p className="mb-3 inline-flex items-center gap-2.5 text-[10px] font-medium uppercase tracking-[0.28em] text-[#C5A15A] sm:mb-4 sm:gap-3 sm:text-[11px] sm:tracking-[0.32em]">
                <span className="h-px w-6 bg-[#C5A15A]/70 sm:w-8" />
                Coimbatore &middot; Tamil Nadu
              </p>

              <h1 className="font-serif text-[2.45rem] font-normal leading-[1.05] tracking-tight text-[#FFFDF7] sm:text-6xl lg:text-[4.5rem]">
                <span className="mb-2 block font-sans text-xs font-medium uppercase tracking-[0.34em] text-[#D4AF37] sm:mb-3 sm:text-sm sm:tracking-[0.38em]">
                  RJ GOLD
                </span>
                Timeless Elegance.
                <span className="block italic font-normal text-[#E5C97B]">
                  Crafted to Last Forever.
                </span>
              </h1>
            </div>

            <div className="md:mt-6">
              <p className="max-w-md text-[13px] leading-relaxed text-[#F8F5EC]/80 sm:text-base">
                Discover the beauty of fine gold jewellery, where timeless craftsmanship meets elegant design.
              </p>

              <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4 pointer-events-auto">
                <a
                  href="#collections"
                  className="group inline-flex items-center justify-center gap-2 bg-[#C5A15A] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#171512] transition-colors duration-300 hover:bg-[#D4AF37] sm:gap-3 sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
                >
                  <span>Explore</span>
                  <span className="hidden sm:inline">Collection</span>
                  <ArrowDownRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5 sm:h-4 sm:w-4" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-2 border border-[#C5A15A]/60 bg-[#171512]/55 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F8F5EC] backdrop-blur-xs transition-colors duration-300 hover:border-[#D4AF37] hover:text-[#D4AF37] sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.2em]"
                >
                  Contact Us
                </a>
              </div>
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
