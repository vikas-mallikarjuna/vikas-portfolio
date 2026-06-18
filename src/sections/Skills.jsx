import { motion } from 'framer-motion'
import { SiMysql, SiJavascript, SiReact, SiSpring, SiGit, SiGithub, SiJupyter } from 'react-icons/si'
import { FaJava, FaDatabase, FaHtml5, FaCss3, FaPython, FaJs, FaVuejs, FaAngular } from 'react-icons/fa'
import { HiServer, HiShieldCheck, HiCode } from 'react-icons/hi'
import { VscVscode } from 'react-icons/vsc'
import { portfolioData } from '../data/portfolioData'
import './Skills.css'

const skillIcons = {
  Java: FaJava,
  Python: FaPython,
  SQL: SiMysql,
  JavaScript: FaJs,
  HTML: FaHtml5,
  CSS: FaCss3,
  'React.js': SiReact,
  'Spring Boot': SiSpring,
  'REST APIs': HiServer,
  'JWT Authentication': HiShieldCheck,
  MySQL: FaDatabase,
  Git: SiGit,
  GitHub: SiGithub,
  'VS Code': VscVscode,
  Antigravity: HiCode,
  'Jupyter Notebook': SiJupyter
}

function Skills() {
  const { skills } = portfolioData

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">{skills.title}</h2>
        </motion.div>

        <div className="skills-grid">
          {skills.categories.map((category, categoryIndex) => (
            <motion.div
              key={category.name}
              className="skill-category"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
            >
              <h3 className="skill-category-title">{category.name}</h3>
              <div className="skill-cards">
                {category.skills.map((skill, skillIndex) => {
                  const Icon = skillIcons[skill] || FaJava
                  return (
                    <motion.div
                      key={skill}
                      className="skill-card"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: categoryIndex * 0.1 + skillIndex * 0.05 }}
                      whileHover={{ scale: 1.05 }}
                    >
                      <div className="skill-icon">
                        <Icon />
                      </div>
                      <span className="skill-name">{skill}</span>
                    </motion.div>
                  )
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills