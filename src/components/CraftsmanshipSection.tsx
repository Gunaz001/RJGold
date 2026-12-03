import { motion } from 'framer-motion'

const PILLARS = [
  {
    number: '01',
    title: 'Fine Gold Detailing',
    description:
      'Delicate filigree, balanced contours, and luminous finishes shaped with patience and precision.',
  },
  {
    number: '02',
    title: 'Traditional Craftsmanship',
    description:
      'Inspired by enduring South Indian goldsmithing motifs that honour heritage across generations.',
  },
  {
    number: '03',
    title: 'Attention to Detail',
    description:
      'From clasp ergonomics to the drape of every link, each element is refined for lasting comfort.',
  },
  {
    number: '04',
    title: 'Timeless Jewellery Designs',
    description:
      'Silhouettes conceived beyond fleeting trends — created to feel just as graceful decades from now.',
  },
]

export function CraftsmanshipSection() {
  return (
    <section
      id="craftsmanship"
      className="bg-[#211A12] py-24 md:py-32 text-[#F8F5EC]"
      aria-labelledby="craftsmanship-heading"
    >
      <div className="rj-container">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Close-up Craftsmanship Photography */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="border border-[#C5A15A]/30 p-3 bg-[#171512]">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/images/craftsmanship.jpg"
                  alt="Close-up of fine gold jewellery detailing and craftsmanship at RJ GOLD"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-1000 ease-out hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>

          {/* Craftsmanship Pillars */}
          <div className="lg:col-span-7">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A15A]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              Signature Craftsmanship
            </p>

            <h2
              id="craftsmanship-heading"
              className="font-serif text-4xl font-normal leading-tight text-[#FFFDF7] sm:text-5xl"
            >
              Where Patience Meets{' '}
              <span className="italic text-[#D4AF37]">Pure Artistry</span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#F8F5EC]/75 sm:text-base">
              True luxury reveals itself up close — in the weight of a clasp, the
              symmetry of a motif, and the quiet glow of meticulously finished
              gold.
            </p>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
              {PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.number}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="border-t border-[#C5A15A]/25 pt-5"
                >
                  <span className="text-[11px] font-medium tracking-[0.25em] text-[#C5A15A]">
                    {pillar.number}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#FFFDF7]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#F8F5EC]/70">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
