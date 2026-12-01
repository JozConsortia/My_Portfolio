import { useState, type FormEvent } from 'react'
import { EmailText, PageHeader } from '../components/Sections'
import {
  ArrowRightIcon,
  BriefcaseIcon,
  DownloadIcon,
  ExternalLinkIcon,
  MailIcon,
  MapPinIcon,
  WhatsappIcon,
} from '../components/Icons'
import { SocialIcon } from '../components/Social'
import { profile, socials, whatsapp, whatsappUrl } from '../data/profile'
import { usePageTitle } from '../hooks/usePageTitle'

// Optional: set VITE_CONTACT_ENDPOINT (e.g. a Formspree form URL) in .env to deliver
// messages straight to your inbox. Without it, the form opens the visitor's email app.
const FORM_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'

export default function Contact() {
  usePageTitle('Contact')
  const [status, setStatus] = useState<Status>('idle')

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const subject = String(data.get('subject') ?? '').trim() || 'Portfolio enquiry'
    const message = String(data.get('message') ?? '').trim()

    if (!FORM_ENDPOINT) {
      const body = `${message}\n\n${name}\n${email}`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      setStatus('mailto')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!response.ok) throw new Error(`HTTP ${response.status}`)
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return (
    <>
      <PageHeader
        kicker="Contact"
        title="Let’s work together."
        lead="I’m open to graduate and junior roles in software development, cloud and DevOps. Send me a message and I’ll get back to you as soon as I can."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <h2 className="block-title">Contact details</h2>
            <ul className="contact-list">
              <li>
                <a className="contact-item" href={`mailto:${profile.email}`}>
                  <span className="contact-icon">
                    <MailIcon />
                  </span>
                  <span>
                    <span className="contact-label">Email</span>
                    <span className="contact-value">
                      <EmailText email={profile.email} />
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a className="contact-item" href={whatsappUrl} target="_blank" rel="noreferrer">
                  <span className="contact-icon contact-icon--whatsapp">
                    <WhatsappIcon />
                  </span>
                  <span>
                    <span className="contact-label">WhatsApp</span>
                    <span className="contact-value">{whatsapp.display}</span>
                  </span>
                  <span className="contact-cta">Chat now</span>
                </a>
              </li>
              <li>
                <div className="contact-item">
                  <span className="contact-icon">
                    <MapPinIcon />
                  </span>
                  <span>
                    <span className="contact-label">Location</span>
                    <span className="contact-value">{profile.location}</span>
                  </span>
                </div>
              </li>
            </ul>

            <h2 className="block-title contact-subtitle">Find me online</h2>
            <p className="contact-intro">
              I share software development content and project updates on my social channels.
            </p>
            <ul className="contact-list">
              {socials.map((social) => (
                <li key={social.name}>
                  <a className="contact-item" href={social.href} target="_blank" rel="noreferrer">
                    <span className="contact-icon">
                      <SocialIcon icon={social.icon} />
                    </span>
                    <span>
                      <span className="contact-label">{social.name}</span>
                      <span className="contact-value">{social.handle}</span>
                    </span>
                    <ExternalLinkIcon className="contact-external" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="availability-note">
              <BriefcaseIcon />
              <div>
                <strong>{profile.availability}</strong>
                <p>Available for full-time positions, internships and graduate programmes.</p>
                <a href={profile.cv} className="link-arrow" download>
                  <DownloadIcon /> Download my CV
                </a>
              </div>
            </div>
          </div>

          <div className="form-card">
            <h2 className="block-title">Send a message</h2>
            <p className="form-intro">Tell me a little about the role or project and how I can help.</p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="field">
                  <label htmlFor="name">Your name</label>
                  <input id="name" name="name" type="text" autoComplete="name" required />
                </div>
                <div className="field">
                  <label htmlFor="email">Email address</label>
                  <input id="email" name="email" type="email" autoComplete="email" required />
                </div>
                <div className="field field-full">
                  <label htmlFor="subject">Subject</label>
                  <input id="subject" name="subject" type="text" placeholder="e.g. Junior DevOps Engineer role" />
                </div>
                <div className="field field-full">
                  <label htmlFor="message">Message</label>
                  <textarea id="message" name="message" rows={6} required />
                </div>
                {/* Spam trap for bots; hidden from people */}
                <input type="text" name="_gotcha" className="honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              </div>

              <div className="form-footer">
                <button type="submit" className="btn btn-primary btn-lg" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending…' : 'Send message'} <ArrowRightIcon className="icon-arrow" />
                </button>
                <p className="form-note">
                  Or email me directly at{' '}
                  <a href={`mailto:${profile.email}`}>
                    <EmailText email={profile.email} />
                  </a>
                  , or{' '}
                  <a href={whatsappUrl} target="_blank" rel="noreferrer">
                    message me on WhatsApp
                  </a>
                  .
                </p>
              </div>

              <div aria-live="polite">
                {status === 'sent' && (
                  <p className="form-status is-success">Thanks, your message has been sent. I’ll be in touch soon.</p>
                )}
                {status === 'mailto' && (
                  <p className="form-status is-success">
                    Your email app should now be open with the message ready to send. If nothing happened, email me
                    at {profile.email}.
                  </p>
                )}
                {status === 'error' && (
                  <p className="form-status is-error">
                    Something went wrong sending your message. Please email me at {profile.email} instead.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
