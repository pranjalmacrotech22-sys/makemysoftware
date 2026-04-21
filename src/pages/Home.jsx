import React from 'react'
import Hero from '../components/Hero'
import Dashboard from '../components/Dashboard'
import Logos from '../components/Logos'
import ProjectManagement from '../components/ProjectManagement'
import FeatureCards from '../components/FeatureCards'
import Testimonials from '../components/Testimonials'
import PricingSection from '../components/PricingSection'
import Blog from '../components/Blog'
import Community from '../components/Community'
import CTA from '../components/CTA'

const Home = () => {
  return (
    <>
      <Hero />
      <Dashboard />
      <Logos />
      <ProjectManagement />
      <FeatureCards />
      <Testimonials />
      <PricingSection />
      <Blog />
      <Community />
      <CTA />
    </>
  )
}

export default Home
