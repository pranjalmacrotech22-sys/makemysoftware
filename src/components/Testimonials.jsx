import React from 'react'
import { motion } from 'framer-motion'
import './Testimonials.css'

const Testimonials = () => {
  const testimonials = [
    {
      quote: "MakeMySoftware built our entire e-commerce platform in just 6 weeks. The quality was outstanding and our sales increased by 40% within the first month of launch.",
      name: "Rahul Sharma",
      role: "CEO, ShopEasy India",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces",
      rating: 5
    },
    {
      quote: "Their digital marketing team transformed our online presence completely. Our Google ranking went from page 5 to page 1 in just 3 months. Absolutely brilliant results!",
      name: "Priya Mehta",
      role: "Founder, GreenLife Organics",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces",
      rating: 5
    },
    {
      quote: "We needed a mobile app fast and MakeMySoftware delivered a beautiful Flutter app on time and within budget. Our users love it — 4.8 stars on the App Store!",
      name: "Arjun Patel",
      role: "CTO, TravelMate App",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=faces",
      rating: 5
    }
  ]

  const featured = {
    quote: "Working with MakeMySoftware was the best business decision we made this year. Their team is skilled, responsive, and truly invested in your success.",
    name: "Sneha Kapoor",
    role: "VP Operations, TechStartup HQ",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces"
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1, y: 0, scale: 1,
      transition: { duration: 0.6, ease: [0.6, -0.05, 0.01, 0.99] }
    }
  }

  return (
    <section className="testimonials section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="testimonials-header"
        >
          <div className="feature-label">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star" style={{marginRight: '6px', verticalAlign: '-2px'}}><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
            CLIENT STORIES
          </div>
          <h2 className="section-title">
            Loved by <span className="gradient-text">50+ businesses</span>
          </h2>

          <motion.div
            className="featured-testimonial"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <div className="featured-quote">"{featured.quote}"</div>
            <div className="featured-author">
              <motion.img
                src={featured.avatar}
                alt={featured.name}
                className="featured-avatar"
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 400 }}
              />
              <div>
                <div className="featured-name">{featured.name}</div>
                <div className="featured-role">{featured.role}</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="testimonials-grid"
        >
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="testimonial-card"
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="testimonial-stars" style={{ display: 'flex', gap: '4px' }}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                ))}
              </div>
              <p className="testimonial-quote">"{t.quote}"</p>
              <div className="testimonial-author">
                <div className="author-avatar">
                  <img src={t.avatar} alt={t.name} />
                </div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-role">{t.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Testimonials
