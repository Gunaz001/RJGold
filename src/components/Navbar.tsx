import { useEffect, useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Collections', href: '#collections' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#F8F5EC]/95 text-[#211A12] border-b border-[#C5A15A]/25 py-4 backdrop-blur-sm'
          : 'bg-transparent text-[#FFFDF7] py-6'
      }`}
    >
      <div className="rj-container flex items-center justify-between">
        {/* Brand Wordmark */}
        <a
          href="#home"
          className="group flex flex-col leading-none focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A15A]"
          aria-label="RJ GOLD Home"
        >
          <span className="font-serif text-2xl font-semibold tracking-[0.18em] sm:text-[1.65rem]">
            RJ GOLD
          </span>
          <span
            className={`mt-1 text-[9px] font-medium uppercase tracking-[0.34em] transition-colors ${
              scrolled ? 'text-[#9C762E]' : 'text-[#C5A15A]'
            }`}
          >
            Coimbatore
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-medium uppercase tracking-[0.2em] transition-colors duration-300 ${
                scrolled
                  ? 'text-[#211A12]/80 hover:text-[#9C762E]'
                  : 'text-[#F8F5EC]/85 hover:text-[#D4AF37]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Direct Phone CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href="tel:+919894873473"
            className={`inline-flex items-center gap-2 border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors duration-300 ${
              scrolled
                ? 'border-[#C5A15A] text-[#211A12] hover:bg-[#211A12] hover:text-[#FFFDF7]'
                : 'border-[#C5A15A]/60 text-[#FFFDF7] hover:border-[#D4AF37] hover:text-[#D4AF37]'
            }`}
          >
            <Phone className="h-3.5 w-3.5 text-[#C5A15A]" />
            +91 98948 73473
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="md:hidden p-2 focus:outline-none focus-visible:ring-1 focus-visible:ring-[#C5A15A]"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#171512]/98 text-[#F8F5EC] border-t border-[#C5A15A]/20 backdrop-blur-md">
          <nav
            aria-label="Mobile Navigation"
            className="rj-container flex flex-col gap-5 py-8"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-2xl tracking-wide text-[#FFFDF7] transition-colors hover:text-[#D4AF37]"
              >
                {link.label}
              </a>
            ))}
            <div className="gold-hairline my-2" />
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href="tel:+919894873473"
                className="inline-flex items-center justify-center gap-2 bg-[#C5A15A] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#171512]"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Now
              </a>
              <a
                href="https://wa.me/919894873473"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#C5A15A]/60 px-4 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#FFFDF7]"
              >
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
