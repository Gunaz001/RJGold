import { motion } from 'framer-motion'
import { MapPin, MessageCircle, Phone } from 'lucide-react'

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#171512] py-24 md:py-32 text-[#F8F5EC]"
      aria-labelledby="contact-heading"
    >
      <div className="rj-container">
        <div className="border border-[#C5A15A]/30 bg-[#211A12]/75 px-6 py-14 sm:px-12 md:py-20 lg:px-20">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl text-center"
          >
            <p className="mb-4 inline-flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.3em] text-[#C5A15A]">
              <span className="h-px w-8 bg-[#C5A15A]" />
              Visit or Connect
              <span className="h-px w-8 bg-[#C5A15A]" />
            </p>

            <h2
              id="contact-heading"
              className="font-serif text-4xl font-normal leading-tight text-[#FFFDF7] sm:text-5xl lg:text-6xl"
            >
              Find Your <span className="italic text-[#D4AF37]">Timeless Piece</span>
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-[#F8F5EC]/75 sm:text-base">
              We welcome you to experience our collections in person or speak
              with us directly for enquiries and personal assistance.
            </p>

            {/* Verified Business Details */}
            <div className="mt-10 grid grid-cols-1 gap-6 border-y border-[#C5A15A]/20 py-8 sm:grid-cols-2">
              <div className="flex flex-col items-center">
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C5A15A]">
                  Location
                </span>
                <p className="mt-2 font-serif text-2xl text-[#FFFDF7]">RJ GOLD</p>
                <p className="mt-1 text-sm text-[#F8F5EC]/75">
                  Coimbatore, Tamil Nadu
                </p>
              </div>

              <div className="flex flex-col items-center sm:border-l sm:border-[#C5A15A]/20">
                <span className="text-[10px] font-medium uppercase tracking-[0.28em] text-[#C5A15A]">
                  Direct Telephone
                </span>
                <a
                  href="tel:+919894873473"
                  className="mt-2 font-serif text-2xl text-[#FFFDF7] transition-colors hover:text-[#D4AF37]"
                >
                  +91 98948 73473
                </a>
                <p className="mt-1 text-sm text-[#F8F5EC]/75">
                  Call or WhatsApp for enquiries
                </p>
              </div>
            </div>

            {/* Primary CTAs */}
            <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center gap-3.5 sm:gap-4">
              <a
                href="tel:+919894873473"
                className="inline-flex items-center justify-center gap-2.5 bg-[#C5A15A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#171512] transition-colors duration-300 hover:bg-[#D4AF37]"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>

              <a
                href="https://wa.me/919894873473?text=Hello%20RJ%20GOLD%2C%20I%20would%20like%20to%20enquire%20about%20your%20gold%20jewellery%20collections."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border border-[#C5A15A] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#FFFDF7] transition-colors duration-300 hover:bg-[#C5A15A]/15 hover:text-[#D4AF37]"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A15A]" />
                WhatsApp Us
              </a>

              <a
                href="https://www.google.com/maps/search/?api=1&query=RJ+GOLD+Coimbatore+Tamil+Nadu"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 border border-[#F8F5EC]/25 px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#F8F5EC]/90 transition-colors duration-300 hover:border-[#C5A15A] hover:text-[#D4AF37]"
              >
                <MapPin className="h-4 w-4 text-[#C5A15A]" />
                Get Directions
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
