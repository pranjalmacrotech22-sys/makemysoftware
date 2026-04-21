import React from 'react'
import { motion } from 'framer-motion'
import './Community.css'

const Community = () => {
  const channels = [
    {
      platform: 'LinkedIn',
      followers: '8.5K FOLLOWERS',
      description: 'Follow us for tech insights, project showcases, company updates, and digital marketing tips tailored for Indian businesses.',
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>,
      color: '#0077b5',
      action: 'Follow on LinkedIn',
      href: '#'
    },
    {
      platform: 'YouTube',
      followers: '12K SUBSCRIBERS',
      description: 'Watch tutorials on web development, digital marketing strategies, and success stories from our clients.',
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-youtube"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>,
      color: '#ff0000',
      action: 'Subscribe',
      href: '#'
    },
    {
      platform: 'Instagram',
      followers: '6.2K FOLLOWERS',
      description: 'Behind-the-scenes of our work, design previews, and quick marketing tips to grow your business online.',
      icon: <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>,
      color: '#e1306c',
      action: 'Follow Us',
      href: '#'
    },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
      opacity: 1, scale: 1, y: 0,
      transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
    }
  }

  return (
    <section className="community section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="community-header"
        >
          <div className="feature-label">🌐 CONNECT WITH US</div>
          <h2 className="section-title">
            Join our growing <span className="gradient-text">community</span>
          </h2>
          <p className="section-subtitle">
            Stay updated with the latest in tech and digital marketing. Learn from our experts and grow with us.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="community-grid"
        >
          {channels.map((channel, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="community-card"
              whileHover={{ y: -8, scale: 1.02, transition: { duration: 0.3 } }}
              style={{ '--channel-color': channel.color }}
            >
              <div className="community-card-glow" />
              <motion.div
                className="community-icon"
                whileHover={{ scale: 1.15, rotate: 5 }}
                transition={{ duration: 0.3 }}
              >
                {channel.icon}
              </motion.div>

              <div className="community-stats">
                <div className="community-followers">{channel.followers}</div>
                <div className="community-platform">{channel.platform}</div>
              </div>

              <p className="community-description">{channel.description}</p>

              <motion.a
                href={channel.href}
                className="community-btn"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.96 }}
              >
                {channel.action} →
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Community
