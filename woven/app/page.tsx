import Nav          from '@/components/Nav'
import Hero         from '@/components/Hero'
import ProofStrip   from '@/components/ProofStrip'
import SecretSection from '@/components/SecretSection'
import Gallery      from '@/components/Gallery'
import HowItWorks   from '@/components/HowItWorks'
import Reviews      from '@/components/Reviews'
import CtaBanner    from '@/components/CtaBanner'
import Footer       from '@/components/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <ProofStrip />
      <SecretSection />
      <Gallery />
      <HowItWorks />
      <Reviews />
      <CtaBanner />
      <Footer />
    </>
  )
}
