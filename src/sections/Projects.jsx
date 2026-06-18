import { motion } from 'framer-motion'
import { HiCode, HiClock } from 'react-icons/hi'
import { portfolioData } from '../data/portfolioData'
import './Projects.css'

function Projects() {
  const { projects } = portfolioData

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">{projects.title}</h2>
        </motion.div>

        <motion.div
          className="projects-placeholder"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="placeholder-content">
            <div className="placeholder-badge">
              <HiClock />
              <span>Under Development</span>
            </div>

            <div className="placeholder-icon">
              <HiCode />
            </div>

            <h3 className="placeholder-title">{projects.placeholder.emoji} {projects.placeholder.title}</h3>
            <p className="placeholder-message">{projects.placeholder.message}</p>

            <div className="placeholder-progress">
              <div className="progress-bar">
                <div className="progress-fill" />
              </div>
              <span className="progress-text">Building something amazing...</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects