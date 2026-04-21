import React, { useState } from 'react'
import { motion } from 'framer-motion'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', service: '', budget: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = e => {
    e.preventDefault()
    setSubmitted(true)
  }

  const contactInfo = [
    { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-mail"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>, label: 'Email Us', value: 'hello@makemysoftware.in', href: 'mailto:hello@makemysoftware.in' },
    { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>, label: 'Call Us', value: '+91 98765 43210', href: 'tel:+919876543210' },
    { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>, label: 'Location', value: 'India (Remote-first)', href: '#' },
    { icon: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>, label: 'WhatsApp', value: 'Chat with us now', href: 'https://wa.me/919876543210' },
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
            <div className="feature-label">📬 GET IN TOUCH</div>
            <h1 className="page-title">
              Let's build something<br />
              <span className="gradient-text">amazing together</span>
            </h1>
            <p className="page-subtitle">
              Tell us about your project and we'll get back to you within 24 hours with
              a free consultation and project estimate.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="contact-section">
        <div className="container">
          <div className="contact-layout">
            {/* Info panel */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="contact-info"
            >
              <h2 className="contact-info-title">Contact Information</h2>
              <p className="contact-info-sub">We're here to help you grow your business digitally.</p>
              <div className="contact-cards">
                {contactInfo.map((c, i) => (
                  <motion.a
                    key={i}
                    href={c.href}
                    className="contact-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.5 }}
                    whileHover={{ x: 4, transition: { duration: 0.2 } }}
                  >
                    <div className="contact-card-icon">{c.icon}</div>
                    <div>
                      <div className="contact-card-label">{c.label}</div>
                      <div className="contact-card-value">{c.value}</div>
                    </div>
                  </motion.a>
                ))}
              </div>
              <div className="response-note">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-timer" style={{display: 'inline-block', verticalAlign: '-4px', marginRight: '6px'}}><line x1="10" x2="14" y1="2" y2="2"/><line x1="12" x2="15" y1="14" y2="11"/><circle cx="12" cy="14" r="8"/></svg>
                Average response time: <strong>under 4 hours</strong>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="contact-form-wrapper"
            >
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="success-message"
                >
                  <div className="success-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check-circle"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="m9 11 3 3L22 4"/></svg>
                  </div>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. Our team will contact you within 24 hours.</p>
                </motion.div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit}>
                  <h2 className="form-title">Send us a message</h2>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Your Name *</label>
                      <input name="name" value={formData.name} onChange={handleChange} placeholder="Rahul Sharma" required />
                    </div>
                    <div className="form-group">
                      <label>Email Address *</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="rahul@example.com" required />
                    </div>
                  </div>
                  <div className="form-row">
                    <div className="form-group">
                      <label>Phone Number</label>
                      <input name="phone" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
                    </div>
                    <div className="form-group">
                      <label>Service Needed *</label>
                      <select name="service" value={formData.service} onChange={handleChange} required>
                        <option value="">Select a service</option>
                        <option>Web Development</option>
                        <option>Mobile App Development</option>
                        <option>Digital Marketing</option>
                        <option>SEO Services</option>
                        <option>UI/UX Design</option>
                        <option>Cloud & DevOps</option>
                        <option>Multiple Services</option>
                      </select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>Approximate Budget</label>
                    <select name="budget" value={formData.budget} onChange={handleChange}>
                      <option value="">Select budget range</option>
                      <option>Under ₹25,000</option>
                      <option>₹25,000 – ₹75,000</option>
                      <option>₹75,000 – ₹2,00,000</option>
                      <option>₹2,00,000 – ₹5,00,000</option>
                      <option>₹5,00,000+</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Project Details *</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Tell us about your project, goals, timeline, and anything else that's important..." rows={5} required />
                  </div>
                  <motion.button
                    type="submit"
                    className="form-submit"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    Send Message →
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
