import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { profile } from '../data/profile'
import { ArrowRightIcon, DownloadIcon } from './Icons'

/** Renders an email address that may only wrap before the "@" on narrow screens. */
export function EmailText({ email }: { email: string }) {
  const [user, domain] = email.split('@')
  return (
    <>
      {user}
      <wbr />@{domain}
    </>
  )
}

export function PageHeader({
  kicker,
  title,
  lead,
  children,
}: {
  kicker: string
  title: string
  lead?: string
  children?: ReactNode
}) {
  return (
    <section className="page-header">
      <div className="container page-header-inner">
        <p className="kicker kicker-light">{kicker}</p>
        <h1>{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
        {children}
      </div>
    </section>
  )
}

export function SectionHeading({
  kicker,
  title,
  lead,
  id,
}: {
  kicker: string
  title: string
  lead?: string
  id?: string
}) {
  return (
    <div className="section-head reveal">
      <p className="kicker">{kicker}</p>
      <h2 className="section-title" id={id}>
        {title}
      </h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  )
}

export function CtaBand({
  title = 'Looking for a developer who can build and ship?',
  body = 'I’m open to graduate and junior roles in software development, cloud and DevOps. Let’s talk about how I can help your team.',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="section cta-section" aria-labelledby="cta-title">
      <div className="container">
        <div className="cta-panel">
          <div className="cta-copy">
            <h2 id="cta-title">{title}</h2>
            <p>{body}</p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-light">
              Get in touch <ArrowRightIcon className="icon-arrow" />
            </Link>
            <a href={profile.cv} className="btn btn-outline-light" download>
              <DownloadIcon /> Download CV
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
