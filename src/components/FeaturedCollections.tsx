import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

interface CollectionCategory {
  title: string
  subtitle: string
  image: string
  alt: string
}

const CATEGORIES: CollectionCategory[] = [
  {
    title: 'Gold Necklaces',
    subtitle: 'Statement & Bridal Drapes',
    image: '/images/cat-necklaces.jpg',
    alt: 'RJ GOLD handcrafted gold necklaces collection',
  },
  {
    title: 'Chains',
    subtitle: 'Refined Everyday Elegance',
    image: '/images/cat-chains.jpg',
    alt: 'RJ GOLD finely linked gold chains',
  },
  {
    title: 'Bangles',
    subtitle: 'Sculpted Wrist Heirlooms',
    image: '/images/cat-bangles.jpg',
    alt: 'RJ GOLD traditional and contemporary gold bangles',
  },
  {
    title: 'Earrings',
    subtitle: 'Jhumkas, Studs & Drops',
    image: '/images/cat-earrings.jpg',
    alt: 'RJ GOLD ornate gold earrings',
  },
  {
    title: 'Rings',
    subtitle: 'Intimate Gold Silhouettes',
    image: '/images/cat-rings.jpg',
    alt: 'RJ GOLD sculpted gold rings',
  },
  {
    title: 'Traditional Jewellery',
    subtitle: 'South Indian Heritage Craft',
    image: '/images/cat-traditional.jpg',
    alt: 'RJ GOLD South Indian traditional gold jewellery',
  },
]

export function FeaturedCollections() {
  return (
    <section
      id="collections"
      className="bg-[#FFFDF7] py-24 md:py-32 text-[#211A12]"
      aria-labelledby="collections-heading"
    >
      <div className="rj-container">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#C5A15A]/25 pb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9C762E]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              Featured Collection
            </p>
            <h2
              id="collections-heading"
              className="font-serif text-4xl font-normal leading-tight text-[#211A12] sm:text-5xl"
            >
              Curated in{' '}
              <span className="italic text-[#9C762E]">Luminous Gold</span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#211A12]/70">
            Explore six signature categories, each crafted to bring enduring
            poise to celebrations and everyday moments alike.
          </p>
        </div>

        {/* Editorial 3-Column Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: (idx % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col"
            >
              <a
                href={`https://wa.me/919894873473?text=${encodeURIComponent(
                  `Hello RJ GOLD, I would like to explore your ${item.title} collection.`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="block focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A15A]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#C5A15A]/25 bg-[#211A12]">
                  <img
                    src={item.image}
                    alt={item.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171512]/55 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-40" />
                </div>

                <div className="mt-5 flex items-start justify-between gap-4 border-b border-[#C5A15A]/25 pb-5">
                  <div>
                    <h3 className="font-serif text-2xl font-normal text-[#211A12] transition-colors group-hover:text-[#9C762E]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs tracking-wide text-[#211A12]/65">
                      {item.subtitle}
                    </p>
                  </div>

                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9C762E] transition-transform duration-300 group-hover:translate-x-0.5">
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
