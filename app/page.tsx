import Hero from '@/components/Hero'
import Divisions from '@/components/Divisions'
import TechStack from '@/components/TechStack'
import Testimonials from '@/components/Testimonials'
import CTA from '@/components/CTA'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="bg-[#020617] min-h-screen overflow-x-hidden">
      <Hero />
      <Divisions />
      <TechStack />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  )
}
