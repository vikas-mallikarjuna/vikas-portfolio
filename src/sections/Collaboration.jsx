import { motion } from 'framer-motion'
import { HiCode, HiGlobe, HiUsers, HiAcademicCap } from 'react-icons/hi'
import { portfolioData } from '../data/portfolioData'
import './Collaboration.css'

const collabIcons = {
  code: HiCode,
  opensource: HiGlobe,
  community: HiUsers,
  learn: HiAcademicCap
}

function Collaboration() {
  const { collaboration } = portfolioData

  return (
    <section id="collaboration" className="collaboration section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">{collaboration.title}</h2>
        </motion.div>

        <div className="collab-grid">
          {collaboration.areas.map((area, index) => {
            const Icon = collabIcons[area.icon] || HiCode
            return (
              <motion.div
                key={area.title}
                className="collab-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="collab-icon">
                  <Icon />
                </div>
                <h3 className="collab-title">{area.title}</h3>
                <div className="collab-hover-effect" />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Collaboration