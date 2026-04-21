import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import './PricingSection.css'

const PricingSection = () => {
  const [billing, setBilling] = useState('monthly')

  const plans = [
    {
      name: 'Starter',
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rocket"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 3.82-13.04.09.09 0 0 1 .15 0 22 22 0 0 1 13.04 3.82.09.09 0 0 1 0 .15A22 22 0 0 1 15 12z"/><path d="m9 10.3 3-3"/></svg>,
      monthlyPrice: '₹9,999',
      annualPrice: '₹7,999',
      description: 'Perfect for startups and small businesses ready to go digital.',
      features: [
        '1 Landing Page / Website',
        'Basic SEO Setup',
        'Social Media Setup (2 platforms)',
        'Google Business Profile',
        '1 Month Support',
        'Mobile Responsive Design',
      ],
      cta: 'Get Started',
      color: '#6b7280',
    },
    {
      name: 'Growth',
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>,
      monthlyPrice: '₹24,999',
      annualPrice: '₹19,999',
      description: 'For businesses serious about scaling their online presence.',
      features: [
        'Custom Web Application',
        'Advanced SEO + Content',
        'Social Media Management',
        'Google & Meta Ads Setup',
        'Analytics & Reporting',
        '3 Months Priority Support',
        'Performance Optimization',
      ],
      cta: 'Start Growing',
      highlighted: true,
      badge: 'Most Popular',
      color: '#6366f1',
    },
    {
      name: 'Enterprise',
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-award"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>,
      monthlyPrice: 'Custom',
      annualPrice: 'Custom',
      description: 'Tailored solutions for large teams and complex requirements.',
      features: [
        'Full-Stack Web + Mobile App',
        'Dedicated Marketing Team',
        'Custom Integrations',
        'White-label Solutions',
        'Priority 24/7 Support',
        'Monthly Strategy Calls',
        'Custom SLA Agreement',
      ],
      cta: 'Contact Sales',
      color: '#06b6d4',
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.12, delayChildren: 0.3 } }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
    }
  }

  return (
    <section className="pricing section" id="pricing">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="pricing-header-section"
        >
          <div className="feature-label">💰 PRICING</div>
          <h2 className="section-title">
            Transparent pricing,<br />
            <span className="gradient-text">real results</span>
          </h2>
          <p className="section-subtitle">
            No hidden fees. No surprises. Choose the plan that fits your goals
            and we'll handle the rest.
          </p>
        </motion.div>

        {/* Billing Toggle */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="billing-toggle"
        >
          <motion.button
            className={billing === 'monthly' ? 'active' : ''}
            onClick={() => setBilling('monthly')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
          >
            Monthly
          </motion.button>
          <motion.button
            className={billing === 'annual' ? 'active' : ''}
            onClick={() => setBilling('annual')}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.95 }}
          >
            Annual <span className="save-badge">Save 20%</span>
          </motion.button>
        </motion.div>

        {/* Plans */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="pricing-grid"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className={`pricing-card ${plan.highlighted ? 'highlighted' : ''}`}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              {plan.badge && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.5, type: 'spring', stiffness: 400 }}
                  className="pricing-badge"
                >
                  {plan.badge}
                </motion.div>
              )}

              <div className="pricing-icon">{plan.icon}</div>
              <h3 className="pricing-name">{plan.name}</h3>

              <AnimatePresence mode="wait">
                <motion.div
                  key={billing + plan.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="pricing-price"
                >
                  {billing === 'monthly' ? plan.monthlyPrice : plan.annualPrice}
                  {plan.monthlyPrice !== 'Custom' && (
                    <span className="pricing-period">/mo</span>
                  )}
                </motion.div>
              </AnimatePresence>

              <p className="pricing-description">{plan.description}</p>

              <ul className="pricing-features">
                {plan.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.6 + i * 0.05 }}
                  >
                    <span className="check">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check"><path d="M20 6 9 17l-5-5"/></svg>
                    </span>
                    {feature}
                  </motion.li>
                ))}
              </ul>

              <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                <Link
                  to="/contact"
                  className={`pricing-btn ${plan.highlighted ? 'primary' : ''}`}
                >
                  {plan.cta}
                </Link>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="pricing-footer"
        >
          <p>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', verticalAlign: 'middle', marginRight: '0.2rem' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
            </span>
            All plans include SSL, hosting support & NDA. Custom packages available on request.
          </p>
        </motion.div>
      </div>
    </section>
  )
}

export default PricingSection
