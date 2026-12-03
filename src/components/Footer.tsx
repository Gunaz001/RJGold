export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#171512] border-t border-[#C5A15A]/20 text-[#F8F5EC]/80">
      <div className="rj-container py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="inline-block">
              <span className="font-serif text-3xl font-semibold tracking-[0.18em] text-[#FFFDF7]">
                RJ GOLD
              </span>
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F8F5EC]/65">
              Fine gold jewellery in Coimbatore, Tamil Nadu. Timeless
              craftsmanship and elegant designs created to be cherished across
              generations.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A15A]">
              Navigation
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'About Us', href: '#about' },
                { label: 'Collections', href: '#collections' },
                { label: 'Craftsmanship', href: '#craftsmanship' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#D4AF37]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div className="md:col-span-4">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.26em] text-[#C5A15A]">
              Contact
            </h3>
            <div className="mt-5 space-y-2 text-sm text-[#F8F5EC]/75">
              <p className="text-[#FFFDF7]">RJ GOLD</p>
              <p>Coimbatore, Tamil Nadu</p>
              <p>
                <a
                  href="tel:+919894873473"
                  className="transition-colors hover:text-[#D4AF37]"
                >
                  +91 98948 73473
                </a>
              </p>
            </div>

            <div className="mt-6 flex items-center gap-5 text-xs uppercase tracking-[0.2em] text-[#C5A15A]">
              <a
                href="#contact"
                aria-label="Instagram"
                className="transition-colors hover:text-[#FFFDF7]"
              >
                Instagram
              </a>
              <span className="text-[#C5A15A]/30">&middot;</span>
              <a
                href="#contact"
                aria-label="Facebook"
                className="transition-colors hover:text-[#FFFDF7]"
              >
                Facebook
              </a>
              <span className="text-[#C5A15A]/30">&middot;</span>
              <a
                href="https://wa.me/919894873473"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="transition-colors hover:text-[#FFFDF7]"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#C5A15A]/15 pt-8 text-xs text-[#F8F5EC]/50 sm:flex-row">
          <p>&copy; {year} RJ GOLD, Coimbatore. All rights reserved.</p>
          <p className="tracking-wider uppercase text-[10px] text-[#C5A15A]/70">
            Timeless Elegance &middot; Fine Gold Jewellery
          </p>
        </div>
      </div>
    </footer>
  )
}
