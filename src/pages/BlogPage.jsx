import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './BlogPage.css'

const BlogPage = () => {
  const posts = [
    {
      category: 'Web Development',
      color: '#6366f1',
      emoji: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-globe"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>,
      title: '10 Reasons Your Business Needs a Custom Website in 2025',
      excerpt: 'Ready-made templates are killing your conversions. Here\'s why a custom-built website is the smartest investment this year.',
      date: 'Apr 15, 2025',
      readTime: '5 min read',
    },
    {
      category: 'Digital Marketing',
      color: '#06b6d4',
      emoji: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up"><polyline points="22 7 13.5 15.5 8.5 10.5 2 17"/><polyline points="16 7 22 7 22 13"/></svg>,
      title: 'How We Helped a D2C Brand Go from 0 to ₹50L/month with Meta Ads',
      excerpt: 'A case study on our data-driven approach to Facebook & Instagram advertising that transformed a small brand.',
      date: 'Apr 8, 2025',
      readTime: '7 min read',
    },
    {
      category: 'SEO',
      color: '#a78bfa',
      emoji: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>,
      title: 'The Complete SEO Checklist for Indian Businesses in 2025',
      excerpt: 'Rank on Google\'s first page with this proven checklist built specifically for businesses targeting Indian audiences.',
      date: 'Mar 30, 2025',
      readTime: '8 min read',
    },
    {
      category: 'Mobile Apps',
      color: '#34d399',
      emoji: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-smartphone"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>,
      title: 'Flutter vs React Native in 2025: Which One Should You Choose?',
      excerpt: 'An honest comparison of the two most popular cross-platform frameworks based on real project experience.',
      date: 'Mar 20, 2025',
      readTime: '6 min read',
    },
    {
      category: 'Startup Tips',
      color: '#fbbf24',
      emoji: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rocket"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 3.82-13.04.09.09 0 0 1 .15 0 22 22 0 0 1 13.04 3.82.09.09 0 0 1 0 .15A22 22 0 0 1 15 12z"/><path d="m9 10.3 3-3"/></svg>,
      title: '5 Signs Your Business Is Ready to Invest in Custom Software',
      excerpt: 'Not every business needs custom software from day one. Here\'s how to know when the time is right for your business.',
      date: 'Mar 10, 2025',
      readTime: '4 min read',
    },
    {
      category: 'UI/UX Design',
      color: '#f472b6',
      emoji: <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-paintbrush"><path d="m9.06 11.9 8.07-8.06a2.85 2.85 0 1 1 4.03 4.03l-8.06 8.08"/><path d="M7.07 14.94c-1.66 0-3 1.35-3 3.02 0 1.33-2.5 1.52-2 2.02 1.08 1.1 2.49 2.02 4 2.02 2.2 0 4-1.8 4-4.04a3.01 3.01 0 0 0-3-3.02z"/></svg>,
      title: 'Why Great UI/UX Design is the Best Marketing Investment You Can Make',
      excerpt: 'A landing page that converts at 5% vs 1% could be worth lakhs of rupees. Here\'s where great design pays off.',
      date: 'Feb 28, 2025',
      readTime: '5 min read',
    },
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
            <div className="feature-label">📝 BLOG & INSIGHTS</div>
            <h1 className="page-title">
              Learn. Grow.<br />
              <span className="gradient-text">Dominate digitally.</span>
            </h1>
            <p className="page-subtitle">
              Expert insights on software development, digital marketing, SEO, and everything
              you need to grow your business online.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="blog-page-section">
        <div className="container">
          <div className="blog-page-grid">
            {posts.map((post, i) => (
              <motion.article
                key={i}
                className="blog-page-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                style={{ '--post-color': post.color }}
              >
                <div className="bpc-glow" />
                <div className="bpc-top">
                  <span className="bpc-emoji">{post.emoji}</span>
                  <span className="bpc-category" style={{ color: post.color, borderColor: post.color, background: `${post.color}15` }}>
                    {post.category}
                  </span>
                </div>
                <h2 className="bpc-title">{post.title}</h2>
                <p className="bpc-excerpt">{post.excerpt}</p>
                <div className="bpc-footer">
                  <div className="bpc-meta">
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <a href="#" className="bpc-read">Read →</a>
                </div>
              </motion.article>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="blog-page-cta"
          >
            <h3>Want us to write about a specific topic?</h3>
            <p>Drop us a message and our experts will craft a detailed guide just for you.</p>
            <Link to="/contact" className="page-hero-cta">Suggest a Topic →</Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default BlogPage
