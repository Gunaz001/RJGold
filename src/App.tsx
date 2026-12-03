import { Navbar } from './components/Navbar'
import { HeroSection } from './components/HeroSection'
import { BrandIntro } from './components/BrandIntro'
import { FeaturedCollections } from './components/FeaturedCollections'
import { CraftsmanshipSection } from './components/CraftsmanshipSection'
import { WhyChooseSection } from './components/WhyChooseSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8F5EC] text-[#211A12]">
      <Navbar />
      <main>
        <HeroSection />
        <BrandIntro />
        <FeaturedCollections />
        <CraftsmanshipSection />
        <WhyChooseSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}
