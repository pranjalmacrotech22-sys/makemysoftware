import React from 'react'
import { motion } from 'framer-motion'
import './FeatureCards.css'

const FeatureCards = () => {
  const services = [
    {
      icon: '🌐',
      title: 'Web Development',
      description: 'Custom, scalable web applications built with modern technologies like React, Next.js, Node.js, and more. From MVPs to enterprise platforms.',
      tags: ['React', 'Next.js', 'Node.js', 'MongoDB'],
      color: '#6366f1',
    },
    {
      icon: '📱',
      title: 'Mobile App Development',
      description: 'Native and cross-platform mobile apps for iOS and Android. Flutter, React Native — beautiful apps that users love.',
      tags: ['Flutter', 'React Native', 'iOS', 'Android'],
      color: '#06b6d4',
    },
    {
      icon: '📈',
      title: 'Digital Marketing',
      description: 'Data-driven marketing that grows your business — from social media strategy to paid ads and email campaigns that convert.',
      tags: ['Social Media', 'Google Ads', 'Meta Ads', 'Email'],
      color: '#a78bfa',
    },
    {
      icon: '🔍',
      title: 'SEO & Content Strategy',
      description: 'Rank higher on Google and attract organic traffic with proven SEO techniques, keyword strategy, and compelling content creation.',
      tags: ['On-Page SEO', 'Technical SEO', 'Content', 'Link Building'],
      color: '#f472b6',
    },
    {
      icon: '🎨',
      title: 'UI/UX Design',
      description: 'Stunning interfaces that convert visitors into customers. We design with purpose — user research, wireframing, and pixel-perfect execution.',
      tags: ['Figma', 'Prototyping', 'User Research', 'Branding'],
      color: '#34d399',
    },
    {
      icon: '☁️',
      title: 'Cloud & DevOps',
      description: 'Reliable cloud infrastructure, CI/CD pipelines, and DevOps that keep your applications fast, secure, and always available.',
      tags: ['AWS', 'Docker', 'CI/CD', 'Security'],
      color: '#fbbf24',
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
    }
  }

  return (
    <section className="feature-cards section" id="services">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="feature-cards-header"
        >
          <div className="feature-label">⚡ OUR SERVICES</div>
          <h2 className="section-title">
            Everything you need to<br />
            <span className="gradient-text">grow digitally</span>
          </h2>
          <p className="section-subtitle">
            From ideation to execution, we deliver end-to-end digital solutions
            designed to help your business scale.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="feature-cards-grid"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="service-card"
              style={{ '--card-color': service.color }}
            >
              <div className="service-card-glow" />
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <div className="service-tags">
                {service.tags.map((tag, t) => (
                  <span key={t} className="service-tag">{tag}</span>
                ))}
              </div>
              <div className="service-arrow">→</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default FeatureCards
