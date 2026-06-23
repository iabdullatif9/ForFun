import { LanguageProvider } from './context/LanguageContext.jsx'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import TrustBar from './components/TrustBar.jsx'
import Destinations from './components/Destinations.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Packages from './components/Packages.jsx'
import HowItWorks from './components/HowItWorks.jsx'
import Testimonials from './components/Testimonials.jsx'
import Gallery from './components/Gallery.jsx'
import Newsletter from './components/Newsletter.jsx'
import CTASection from './components/CTASection.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        <Navbar />
        <main>
          <Hero />
          <TrustBar />
          <Destinations />
          <WhyChooseUs />
          <Packages />
          <HowItWorks />
          <Testimonials />
          <Gallery />
          <Newsletter />
          <CTASection />
        </main>
        <Footer />
        <BackToTop />
      </div>
    </LanguageProvider>
  )
}
