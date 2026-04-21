import React from 'react'
import { motion } from 'framer-motion'
import './Logos.css'

const Logos = () => {
  const technologies = [
    { name: 'React', icon: '⚛️' },
    { name: 'Next.js', icon: '▲' },
    { name: 'Flutter', icon: '💙' },
    { name: 'Node.js', icon: '🟢' },
    { name: 'MongoDB', icon: '🍃' },
    { name: 'Firebase', icon: '🔥' },
    { name: 'AWS', icon: '☁️' },
    { name: 'Figma', icon: '🎨' },
    { name: 'Python', icon: '🐍' },
    { name: 'TypeScript', icon: '🔷' },
    { name: 'Docker', icon: '🐳' },
    { name: 'WordPress', icon: '🌐' },
  ]

  return (
    <section className="logos-section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="logos-header"
        >
          <p className="logos-label">Technologies & Tools We Master</p>
        </motion.div>

        <div className="logos-track-wrapper">
          <div className="logos-fade-left" />
          <div className="logos-fade-right" />
          <div className="logos-track">
            {[...technologies, ...technologies].map((tech, i) => (
              <div key={i} className="logo-chip">
                <span className="logo-chip-icon">{tech.icon}</span>
                <span className="logo-chip-name">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Logos
