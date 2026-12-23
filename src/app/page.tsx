import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Problem from '@/components/Problem'
import Solution from '@/components/Solution'
import Benefits from '@/components/Benefits'
import HowItWorks from '@/components/HowItWorks'
import Testimonials from '@/components/Testimonials'
import Download from '@/components/Download'
import Footer from '@/components/Footer'
import SectionTracker from '@/components/SectionTracker'

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="contenido" className="min-h-screen overflow-x-hidden">
        <Hero />
        <Problem />
        <Solution />
        <Benefits />
        <HowItWorks />
        <Testimonials />
        <Download />
      </main>
      <Footer />
      <SectionTracker />
    </>
  )
}
