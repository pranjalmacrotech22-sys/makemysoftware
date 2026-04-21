import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import PricingSection from '../components/PricingSection'
import './PricingPage.css'

const Pricing = () => {
  const faqs = [
    { q: 'Do you offer custom pricing?', a: 'Yes! Every business is unique. Contact us and we\'ll create a custom package that fits your exact needs and budget.' },
    { q: 'What payment methods do you accept?', a: 'We accept UPI, bank transfer, credit/debit cards, and PayPal. We typically work with 50% upfront and 50% on delivery.' },
    { q: 'How long does a typical project take?', a: 'Simple websites take 2–4 weeks. Custom web/mobile apps take 4–12 weeks. We\'ll give you an exact timeline with your quote.' },
    { q: 'Do you provide post-launch support?', a: 'All plans include 1–3 months of post-launch support. We also offer affordable monthly maintenance retainers.' },
    { q: 'Can I upgrade my plan later?', a: 'Absolutely. Start with what you need today and scale up as your business grows. We\'re here for the long run.' },
    { q: 'Is there an NDA for my project?', a: 'Yes. We sign an NDA before any project discussion begins. Your ideas and business information are always 100% protected.' },
  ]

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="page-hero-glow" />
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="page-hero-content"
          >
            <div className="feature-label">💰 PRICING</div>
            <h1 className="page-title">
              Simple, transparent<br />
              <span className="gradient-text">pricing plans</span>
            </h1>
            <p className="page-subtitle">
              Choose the right plan for your business. No hidden costs, no surprises —
              just great work at fair prices.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Pricing component */}
      <PricingSection />

      {/* FAQ */}
      <section className="faq-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="faq-header"
          >
            <div className="feature-label">❓ FAQ</div>
            <h2 className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>
              Frequently asked <span className="gradient-text">questions</span>
            </h2>
          </motion.div>
          <div className="faq-grid">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                className="faq-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <h3 className="faq-q">{faq.q}</h3>
                <p className="faq-a">{faq.a}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="pricing-bottom-cta"
          >
            <p>Still have questions? We're happy to chat.</p>
            <Link to="/contact" className="page-hero-cta">Talk to Us →</Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Pricing
