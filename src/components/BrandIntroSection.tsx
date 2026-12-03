import { motion } from 'framer-motion'

export function BrandIntroSection() {
  return (
    <section id="about" className="bg-[#F8F5EC] text-[#211A12] py-20 lg:py-28">
      <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6"
        >
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#9C762E] mb-4">
            About RJ GOLD
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal leading-[1.15] text-[#211A12]">
            An Expression of Timeless Beauty
          </h2>
          <div className="w-14 h-px bg-[#C5A15A] my-7" />
          <p className="text-base leading-relaxed text-[#211A12]/80 font-light">
            Rooted in Coimbatore, Tamil Nadu, RJ GOLD brings together heritage
            South Indian artistry and contemporary elegance. Every piece is
            thoughtfully curated to celebrate life&apos;s cherished milestones
            with enduring grace.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#211A12]/80 font-light">
            From intricate traditional ornaments to refined everyday designs,
            our collection reflects a quiet dedication to proportion, finish,
            and lasting value.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6"
        >
          <div className="relative aspect-[4/3] overflow-hidden border border-[#C5A15A]/25 bg-[#FFFDF7]">
            <img
              src="/images/brand-intro.jpg"
              alt="RJ GOLD fine gold necklaces and bangles on warm ivory travertine"
              loading="lazy"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
