import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Blog.css'

const Blog = () => {
  const posts = [
    {
      category: 'Web Development',
      title: '10 Reasons Your Business Needs a Custom Website in 2025',
      excerpt: 'Ready-made templates are killing your conversions. Here\'s why a custom-built website is the smartest investment for your business this year.',
      date: 'Apr 15, 2025',
      readTime: '5 min read',
      emoji: '🌐',
      color: '#6366f1',
    },
    {
      category: 'Digital Marketing',
      title: 'How We Helped a D2C Brand Go from 0 to ₹50L/month with Meta Ads',
      excerpt: 'A case study on our data-driven approach to Facebook & Instagram advertising that transformed a small brand into a sales machine.',
      date: 'Apr 8, 2025',
      readTime: '7 min read',
      emoji: '📈',
      color: '#06b6d4',
    },
    {
      category: 'SEO',
      title: 'The Complete SEO Checklist for Indian Businesses in 2025',
      excerpt: 'Rank on Google\'s first page with this proven checklist built specifically for businesses targeting Indian audiences.',
      date: 'Mar 30, 2025',
      readTime: '8 min read',
      emoji: '🔍',
      color: '#a78bfa',
    },
  ]

  return (
    <section className="blog section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="blog-header"
        >
          <div className="feature-label">📝 INSIGHTS & BLOG</div>
          <h2 className="section-title">
            Learn from our <span className="gradient-text">experts</span>
          </h2>
          <p className="section-subtitle">
            Tips, case studies, and insights on software development and digital marketing to help grow your business.
          </p>
        </motion.div>

        <div className="blog-grid">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              className="blog-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
              style={{ '--post-color': post.color }}
            >
              <div className="blog-card-glow" />
              <div className="blog-emoji">{post.emoji}</div>
              <div className="blog-category">{post.category}</div>
              <h3 className="blog-title">{post.title}</h3>
              <p className="blog-excerpt">{post.excerpt}</p>
              <div className="blog-meta">
                <span className="blog-date">{post.date}</span>
                <span className="blog-dot">·</span>
                <span className="blog-read-time">{post.readTime}</span>
              </div>
              <Link to="/blog" className="blog-read-more">
                Read Article →
              </Link>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="blog-cta"
        >
          <Link to="/blog" className="btn-outline">View All Articles →</Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Blog
