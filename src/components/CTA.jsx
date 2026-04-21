import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './CTA.css'

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="cta-bg-glow" />
      <div className="container">
        <div className="cta-container">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.6, -0.05, 0.01, 0.99] }}
            className="cta-content"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.5 }}
              className="cta-badge"
            >
              🚀 Ready to build something great?
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="cta-title"
            >
              Let's bring your
              <span className="gradient-text"> vision to life</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="cta-subtitle"
            >
              Get a free consultation and project estimate. No obligations, no spam —
              just a conversation about how we can help your business grow.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="cta-actions"
            >
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link to="/contact" className="cta-btn-primary">
                  Get Free Consultation →
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05, y: -2 }} whileTap={{ scale: 0.97 }}>
                <Link to="/pricing" className="cta-btn-secondary">
                  View Pricing
                </Link>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="cta-trust"
            >
              <div className="trust-item">
                <span className="trust-icon">✅</span> Free Project Estimate
              </div>
              <div className="trust-item">
                <span className="trust-icon">✅</span> No Credit Card Required
              </div>
              <div className="trust-item">
                <span className="trust-icon">✅</span> Response within 24 Hours
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CTA
