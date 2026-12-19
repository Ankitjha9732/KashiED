import FeatureCards from '@/components/features/FeatureCards'
import Hero from '@/components/home/Hero'
import HowItWorks from '@/components/home/HowItWorks'

function Home() {
  return (
    <>
      <Hero />
      <FeatureCards id="features" />
      <HowItWorks />
    </>
  )
}

export default Home
