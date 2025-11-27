import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProductOverview from './components/ProductOverview'
import VoiceScan from './components/VoiceScan'
import Training from './components/Training'
import AICoach from './components/AICoach'
import BeforeAfter from './components/BeforeAfter'
import Pricing from './components/Pricing'
import FinalCTA from './components/FinalCTA'
import Footer from './components/Footer'

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <ProductOverview />
      <VoiceScan />
      <Training />
      <AICoach />
      <BeforeAfter />
      <Pricing />
      <FinalCTA />
      <Footer />
    </main>
  )
}
