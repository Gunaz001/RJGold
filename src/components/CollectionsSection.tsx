import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const CATEGORIES = [
  {
    title: 'Gold Necklaces',
    subtitle: 'Statement collars & heirloom pendants',
    image: '/images/cat-necklaces.jpg',
  },
  {
    title: 'Chains',
    subtitle: 'Refined everyday &occasion links',
    image: '/images/cat-chains.jpg',
  },
  {
    title: 'Bangles',
    subtitle: 'Engraved, beaded & classic silhouettes',
    image: '/images/cat-bangles.jpg',
  },
  {
    title: 'Earrings',
    subtitle: 'Jhumkas, drops & sculpted studs',
    image: '/images/cat-earrings.jpg',
  },
  {
    title: 'Rings',
    subtitle: 'Architectural bands & solitaire settings',
    image: '/images/cat-rings.jpg',
  },
  {
    title: 'Traditional Jewellery',
    subtitle: 'Temple motifs & bridal heritage',
    image: '/images/cat-traditional.jpg',
  },
]

export function CollectionsSection() {
  return (
    <section
      id="collections"
      className="bg-[#FFFDF7] text-[#211A12] py-20 lg:py-28 border-t border-[#C5A15A]/20"
    >
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#9C762E] mb-3">
              Curated Categories
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal">
              Featured Jewellery Collection
            </h2>
          </div>
          <p className="text-sm text-[#211A12]/70 max-w-md font-light">
            Explore six signature categories crafted for weddings, celebrations,
            and effortless everyday elegance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {CATEGORIES.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.55, delay: idx * 0.06 }}
              className="group"
            >
              <a href="#contact" className="block focus:outline-none">
                <div className="relative aspect-[4/5] overflow-hidden bg-[#F8F5EC] border border-[#C5A15A]/20">
                  <img
                    src={item.image}
                    alt={`${item.title} by RJ GOLD Coimbatore`}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-4 border-b border-[#C5A15A]/25 pb-4">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#211A12] group-hover:text-[#9C762E] transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#211A12]/65 tracking-wide">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.18em] text-[#9C762E] pt-1.5 group-hover:translate-x-0.5 transition-transform">
                    Explore
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
