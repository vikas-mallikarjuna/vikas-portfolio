import { motion } from 'framer-motion'
import { HiMail, HiLink, HiLocationMarker } from 'react-icons/hi'
import { FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa'
import { portfolioData, socialLinks } from '../data/portfolioData'
import './Contact.css'

function Contact() {
  const { contact } = portfolioData

  const contactItems = [
    {
      icon: HiMail,
      label: 'Email',
      value: contact.email,
      link: socialLinks.email
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: contact.linkedin,
      link: socialLinks.linkedin
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: contact.github,
      link: socialLinks.github
    },
    {
      icon: HiLocationMarker,
      label: 'Location',
      value: contact.location,
      link: null
    }
  ]

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">{contact.title}</h2>
        </motion.div>

        <div className="contact-grid">
          {contactItems.map((item, index) => {
            const Icon = item.icon
            return (
              <motion.a
                key={item.label}
                href={item.link}
                target={item.link && item.link.startsWith('http') ? '_blank' : undefined}
                rel={item.link && item.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className={`contact-card ${!item.link ? 'no-link' : ''}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.02, y: -4 }}
              >
                <div className="contact-icon">
                  <Icon />
                </div>
                <div className="contact-info">
                  <span className="contact-label">{item.label}</span>
                  <span className="contact-value">{item.value}</span>
                </div>
                {item.link && (
                  <div className="contact-arrow">
                    <HiLink />
                  </div>
                )}
              </motion.a>
            )
          })}
        </div>

        <motion.div
          className="social-links"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <FaLinkedin />
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <FaGithub />
          </a>
          <a
            href={socialLinks.email}
            className="social-link"
            aria-label="Email"
          >
            <HiMail />
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact