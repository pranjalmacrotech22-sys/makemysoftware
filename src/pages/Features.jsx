import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Features.css'

const Features = () => {
  const services = [
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>,
      color: '#6366f1',
      title: 'Web Development',
      subtitle: 'Custom websites & web apps',
      points: [
        'React, Next.js, Vue.js Frontend',
        'Node.js, Python, PHP Backend',
        'E-commerce & CMS Development',
        'REST API & GraphQL Integration',
        'Performance Optimization',
        'Progressive Web Apps (PWA)',
      ],
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-smartphone"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>,
      color: '#06b6d4',
      title: 'Mobile App Development',
      subtitle: 'iOS & Android apps',
      points: [
        'Flutter Cross-Platform Apps',
        'React Native Development',
        'Native iOS (Swift) Apps',
        'Native Android (Kotlin) Apps',
        'App Store Deployment',
        'Push Notifications & Analytics',
      ],
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
      color: '#a78bfa',
      title: 'Digital Marketing',
      subtitle: 'Grow your brand online',
      points: [
        'Social Media Marketing (SMM)',
        'Google Ads (PPC) Campaigns',
        'Meta & Instagram Advertising',
        'Email Marketing Automation',
        'Influencer Marketing',
        'Monthly Performance Reports',
      ],
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
      color: '#f472b6',
      title: 'SEO Services',
      subtitle: 'Rank higher, get more traffic',
      points: [
        'Technical SEO Audit & Fix',
        'On-Page & Off-Page SEO',
        'Local SEO for Indian Businesses',
        'Keyword Research & Strategy',
        'Content Creation & Blogging',
        'Backlink Building',
      ],
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-paintbrush"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg>,
      color: '#34d399',
      title: 'UI/UX Design',
      subtitle: 'Designs that convert',
      points: [
        'User Research & Personas',
        'Wireframing & Prototyping',
        'Figma Design Systems',
        'Brand Identity & Logo Design',
        'Landing Page Design',
        'Design Handoff to Developers',
      ],
    },
    {
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cloud"><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"/></svg>,
      color: '#fbbf24',
      title: 'Cloud & DevOps',
      subtitle: 'Scalable infrastructure',
      points: [
        'AWS, GCP, Azure Deployment',
        'Docker & Kubernetes Setup',
        'CI/CD Pipeline Automation',
        'Database Design & Management',
        'Server Security & Monitoring',
        '99.9% Uptime SLA',
      ],
    },
  ]

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-glow" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="page-hero-content"
          >
            <div className="feature-label">⚡ OUR SERVICES</div>
            <h1 className="page-title">
              Complete digital solutions<br />
              <span className="gradient-text">under one roof</span>
            </h1>
            <p className="page-subtitle">
              From building your product to marketing it to the world — we handle every aspect
              of your digital journey so you can focus on running your business.
            </p>
            <Link to="/contact" className="page-hero-cta">Get a Free Quote →</Link>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="features-section">
        <div className="container">
          <div className="features-grid">
            {services.map((s, i) => (
              <motion.div
                key={i}
                className="feature-detail-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                whileHover={{ y: -6, transition: { duration: 0.25 } }}
                style={{ '--card-color': s.color }}
              >
                <div className="fdc-glow" />
                <div className="fdc-icon">{s.icon}</div>
                <h3 className="fdc-title">{s.title}</h3>
                <p className="fdc-subtitle">{s.subtitle}</p>
                <ul className="fdc-points">
                  {s.points.map((p, j) => (
                    <li key={j}>
                      <span className="fdc-check">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check"><path d="M20 6 9 17l-5-5"/></svg>
                      </span>
                      {p}
                    </li>
                  ))}
                </ul>
                <Link to="/contact" className="fdc-btn">Get Started→</Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Features
