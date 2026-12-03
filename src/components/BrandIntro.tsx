import { motion } from 'framer-motion'

export function BrandIntro() {
  return (
    <section
      id="about"
      className="relative bg-[#F8F5EC] py-24 md:py-32 lg:py-36 text-[#211A12]"
      aria-labelledby="brand-intro-heading"
    >
      <div className="rj-container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="mb-5 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C762E]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              Our Heritage
            </p>

            <h2
              id="brand-intro-heading"
              className="font-serif text-4xl font-normal leading-[1.12] text-[#211A12] sm:text-5xl lg:text-[3.4rem]"
            >
              An Expression of{' '}
              <span className="italic text-[#9C762E]">Timeless Beauty</span>
            </h2>

            <div className="mt-8 space-y-5 text-sm leading-[1.85] text-[#211A12]/80 sm:text-base">
              <p>
                Rooted in the cultural heart of Coimbatore, Tamil Nadu,{' '}
                <strong className="font-medium text-[#211A12]">RJ GOLD</strong> is
                dedicated to fine gold jewellery that honours tradition while
                embracing quiet contemporary grace.
              </p>
              <p>
                Every creation is selected and finished with an unwavering eye for
                proportion, lustre, and wearability — designed to accompany life’s
                most cherished milestones and be passed down with pride.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-8 border-t border-[#C5A15A]/30 pt-8 sm:max-w-md">
              <div>
                <p className="font-serif text-2xl text-[#211A12]">Coimbatore</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#9C762E]">
                  Tamil Nadu, India
                </p>
              </div>
              <div>
                <p className="font-serif text-2xl text-[#211A12]">Fine Gold</p>
                <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#9C762E]">
                  Heritage &amp; Modern
                </p>
              </div>
            </div>
          </motion.div>

          {/* Editorial Photography Frame */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative border border-[#C5A15A]/35 p-3 sm:p-4 bg-[#FFFDF7]">
              <div className="aspect-[4/5] w-full overflow-hidden bg-[#211A12]">
                <img
                  src="/images/brand-intro.jpg"
                  alt="Fine handcrafted gold jewellery presented by RJ GOLD Coimbatore"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.03]"
                />
              </div>
              <div className="mt-4 flex items-center justify-between px-1 text-[11px] uppercase tracking-[0.24em] text-[#9C762E]">
                <span>Curated Fine Gold</span>
                <span>RJ GOLD &middot; Coimbatore</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
