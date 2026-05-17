import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AboutHero } from '@/components/about-hero'
import { AboutMission } from '@/components/about-mission'
import { AboutValues } from '@/components/about-values'
import { AboutLeadership } from '@/components/about-leadership'
import { AboutCTA } from '@/components/about-cta'

export const metadata = {
  title: 'About Us - CodeSphere',
  description: 'Learn about CodeSphere, our mission, values, and the team building digital solutions for the future.'
}

export default function AboutPage() {
  return (
    <main className="bg-white">
      <Header />
      <AboutHero />
      <AboutMission />
      <AboutValues />
      <AboutLeadership />
      <AboutCTA />
      <Footer />
    </main>
  )
}
