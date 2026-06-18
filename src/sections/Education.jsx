import { motion } from 'framer-motion'
import { HiAcademicCap, HiOfficeBuilding } from 'react-icons/hi'
import { portfolioData } from '../data/portfolioData'
import './Education.css'

function Education() {
  const { education } = portfolioData

  return (
    <section id="education" className="education section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">{education.title}</h2>
        </motion.div>

        <motion.div
          className="education-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div className="education-timeline">
            <div className="timeline-dot" />
            <div className="timeline-line" />
          </div>

          <div className="education-content">
            <div className="education-icon">
              <HiAcademicCap />
            </div>

            <div className="education-details">
              <h3 className="education-degree">{education.degree}</h3>
              <div className="education-university">
                <HiOfficeBuilding />
                <span>{education.university}</span>
              </div>
            </div>

            <div className="education-badge">
              <span>Completed</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education