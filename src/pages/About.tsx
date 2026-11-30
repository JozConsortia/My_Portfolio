import { CtaBand, EmailText, PageHeader, SectionHeading } from '../components/Sections'
import {
  AwardIcon,
  BriefcaseIcon,
  CheckIcon,
  DownloadIcon,
  GraduationIcon,
  MailIcon,
  MapPinIcon,
} from '../components/Icons'
import { SocialLinks } from '../components/Social'
import { about, careerInterests, certifications, competencies, education, profile } from '../data/profile'
import { usePageTitle } from '../hooks/usePageTitle'

export default function About() {
  usePageTitle('About')

  return (
    <>
      <PageHeader
        kicker="About me"
        title="A developer who cares how software is built and how it ships."
        lead="Computer Science graduate from Tshwane University of Technology, focused on software development, cloud and DevOps."
      />

      <section className="section">
        <div className="container about-grid">
          <aside className="about-aside">
            <div className="about-photo">
              <img src={profile.photo} alt={profile.name} width={960} height={1280} loading="lazy" />
            </div>
            <dl className="info-card">
              <div className="info-row">
                <MapPinIcon />
                <div>
                  <dt>Location</dt>
                  <dd>{profile.location}</dd>
                </div>
              </div>
              <div className="info-row">
                <MailIcon />
                <div>
                  <dt>Email</dt>
                  <dd>
                    <a href={`mailto:${profile.email}`}>
                      <EmailText email={profile.email} />
                    </a>
                  </dd>
                </div>
              </div>
              <div className="info-row">
                <BriefcaseIcon />
                <div>
                  <dt>Availability</dt>
                  <dd>{profile.availability}</dd>
                </div>
              </div>
            </dl>
            <a href={profile.cv} className="btn btn-primary btn-block" download>
              <DownloadIcon /> Download CV
            </a>
            <div className="about-social">
              <span>Follow my work</span>
              <SocialLinks />
            </div>
          </aside>

          <div className="about-main">
            <div className="prose">
              <p className="prose-intro">{about.intro}</p>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <div className="about-block">
              <h2 className="block-title">What I bring</h2>
              <ul className="check-list check-list--lg">
                {about.strengths.map((item) => (
                  <li key={item}>
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="education-title">
        <div className="container">
          <SectionHeading id="education-title" kicker="Education" title="Academic background" />
          <ol className="timeline">
            {education.map((item) => (
              <li className="timeline-item" key={item.qualification}>
                <article className="card timeline-card">
                  <div className="timeline-top">
                    <span className="card-icon card-icon--sm">
                      <GraduationIcon />
                    </span>
                    <span className="timeline-period">{item.period}</span>
                  </div>
                  <h3>{item.qualification}</h3>
                  <p className="timeline-institution">{item.institution}</p>
                  <p className="timeline-detail">{item.detail}</p>
                  {item.notes.length > 0 && (
                    <ul className="timeline-notes">
                      {item.notes.map((note) => (
                        <li key={note}>{note}</li>
                      ))}
                    </ul>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-label="Certifications, strengths and interests">
        <div className="container grid grid-3 about-extras">
          <article className="card">
            <h2 className="block-title">Certifications</h2>
            <ul className="cert-list">
              {certifications.map((cert) => (
                <li key={cert.title}>
                  <span className="card-icon card-icon--sm">
                    <AwardIcon />
                  </span>
                  <div>
                    <strong>{cert.title}</strong>
                    <span>
                      {cert.issuer} · {cert.date}
                    </span>
                    <span>{cert.detail}</span>
                  </div>
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <h2 className="block-title">Core strengths</h2>
            <ul className="chip-list">
              {competencies.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </article>

          <article className="card">
            <h2 className="block-title">Career interests</h2>
            <ul className="chip-list">
              {careerInterests.map((item) => (
                <li key={item} className="chip">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
