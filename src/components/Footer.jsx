import { motion } from 'framer-motion'
import { portfolioData } from '../data/portfolioData'
import './Footer.css'

function Footer() {
  const { footer } = portfolioData

  return (
    <footer className="footer">
      <div className="container">
        <motion.div
          className="footer-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="footer-quote">"{footer.quote}"</p>
          <div className="footer-bottom">
            <p className="footer-copyright">{footer.copyright}</p>
            <p className="footer-built">{footer.builtWith}</p>
          </div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer