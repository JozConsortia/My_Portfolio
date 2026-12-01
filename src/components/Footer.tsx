import { Link } from 'react-router'
import { profile, socials, whatsappUrl } from '../data/profile'
import { DownloadIcon, MailIcon, WhatsappIcon } from './Icons'
import { SocialIcon } from './Social'

const PAGES = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand brand-light" aria-label={`${profile.name}, home`}>
            <span className="brand-mark" aria-hidden="true">JM</span>
            <span className="brand-text">
              <span className="brand-name">{profile.name}</span>
              <span className="brand-role">{profile.role} · {profile.focus}</span>
            </span>
          </Link>
          <p>
            Computer Science graduate from Tshwane University of Technology, building full-stack software and
            the cloud infrastructure that runs it.
          </p>
        </div>

        <div>
          <h2 className="footer-heading">Pages</h2>
          <ul className="footer-links">
            {PAGES.map((page) => (
              <li key={page.to}>
                <Link to={page.to}>{page.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="footer-heading">Connect</h2>
          <ul className="footer-links">
            <li>
              <a href={`mailto:${profile.email}`}>
                <MailIcon /> Email
              </a>
            </li>
            <li>
              <a href={whatsappUrl} target="_blank" rel="noreferrer">
                <WhatsappIcon /> WhatsApp
              </a>
            </li>
            {socials.map((social) => (
              <li key={social.name}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  <SocialIcon icon={social.icon} /> {social.name}
                </a>
              </li>
            ))}
            <li>
              <a href={profile.cv} download>
                <DownloadIcon /> Download CV
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} {profile.name}. All rights reserved.</p>
        <p>Built with React &amp; TypeScript</p>
      </div>
    </footer>
  )
}
