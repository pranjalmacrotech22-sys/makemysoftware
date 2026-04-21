import React from 'react'
import { motion } from 'framer-motion'
import './Dashboard.css'

const Dashboard = () => {
  const processSteps = [
    {
      step: '01',
      title: 'Discovery & Strategy',
      description: 'We deep-dive into your business goals, target audience, and competition to craft a winning strategy.',
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
    },
    {
      step: '02',
      title: 'Design & Prototype',
      description: 'Our designers create stunning UI/UX wireframes and interactive prototypes for your approval.',
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mouse-pointer-click"><path d="m9 9 5 12 1.8-5.2L21 14Z"/><path d="M7.2 2.2 8 5.1"/><path d="m5.1 8-2.9-.8"/><path d="M14 4.1 12 6"/><path d="m6 12-1.9 2"/></svg>,
    },
    {
      step: '03',
      title: 'Build & Develop',
      description: 'Our engineers build your product using the latest technologies with clean, scalable code.',
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-2"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>,
    },
    {
      step: '04',
      title: 'Launch & Grow',
      description: 'We deploy your product, set up marketing, and continue to optimize for growth and results.',
      icon: <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rocket"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 3.82-13.04.09.09 0 0 1 .15 0 22 22 0 0 1 13.04 3.82.09.09 0 0 1 0 .15A22 22 0 0 1 15 12z"/><path d="m9 10.3 3-3"/></svg>,
    },
  ]

  return (
    <section className="dashboard section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="dashboard-header"
        >
          <h2 className="section-title">
            Our proven <span className="gradient-text">4-step process</span>
          </h2>
          <p className="section-subtitle">
            From concept to launch, we follow a structured process that ensures every project
            is delivered on time, within budget, and beyond expectations.
          </p>
        </motion.div>

        <div className="process-grid">
          {processSteps.map((step, i) => (
            <motion.div
              key={i}
              className="process-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              <div className="process-step-num">{step.step}</div>
              <div className="process-icon">{step.icon}</div>
              <h3 className="process-title">{step.title}</h3>
              <p className="process-desc">{step.description}</p>
              {i < processSteps.length - 1 && (
                <div className="process-connector">→</div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Results strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="results-strip"
        >
          {[
            { label: 'Average Project Delivery', value: '4-8 Weeks' },
            { label: 'Client Retention Rate', value: '92%' },
            { label: 'ROI Delivered on Average', value: '3x–10x' },
            { label: 'Support Response Time', value: '< 4 Hours' },
          ].map((item, i) => (
            <div key={i} className="result-item">
              <div className="result-value">{item.value}</div>
              <div className="result-label">{item.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Dashboard
