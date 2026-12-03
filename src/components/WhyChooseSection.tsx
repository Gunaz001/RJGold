import { motion } from 'framer-motion'
import { Gem, HeartHandshake, ShieldCheck, Sparkles } from 'lucide-react'

const TRUST_HIGHLIGHTS = [
  {
    icon: Sparkles,
    title: 'Quality Craftsmanship',
    description:
      'Every piece is finished with care, celebrating clean proportions, refined detailing, and enduring beauty.',
  },
  {
    icon: Gem,
    title: 'Elegant Collections',
    description:
      'A thoughtfully curated range spanning bridal necklaces, everyday chains, bangles, earrings, rings, and traditional pieces.',
  },
  {
    icon: HeartHandshake,
    title: 'Customer-First Service',
    description:
      'Personalised guidance in a welcoming environment so you can choose each piece with complete confidence.',
  },
  {
    icon: ShieldCheck,
    title: 'Trusted Jewellery Experience',
    description:
      'Built on transparency, warmth, and lasting relationships with families across Coimbatore and Tamil Nadu.',
  },
]

export function WhyChooseSection() {
  return (
    <section
      className="bg-[#F8F5EC] py-24 md:py-32 text-[#211A12]"
      aria-labelledby="why-choose-heading"
    >
      <div className="rj-container">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C762E]">
            <span className="h-px w-8 bg-[#C5A15A]" />
            The RJ GOLD Promise
            <span className="h-px w-8 bg-[#C5A15A]" />
          </p>
          <h2
            id="why-choose-heading"
            className="font-serif text-4xl font-normal leading-tight text-[#211A12] sm:text-5xl"
          >
            Why Families Choose{' '}
            <span className="italic text-[#9C762E]">RJ GOLD</span>
          </h2>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.65,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col border border-[#C5A15A]/30 bg-[#FFFDF7] p-8 transition-colors duration-300 hover:border-[#C5A15A]"
              >
                <div className="mb-6 flex h-11 w-11 items-center justify-center border border-[#C5A15A]/40 text-[#9C762E]">
                  <Icon className="h-5 w-5 stroke-[1.5]" />
                </div>
                <h3 className="font-serif text-2xl font-normal text-[#211A12]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#211A12]/70">
                  {item.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
