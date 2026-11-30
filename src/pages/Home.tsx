import { useState } from 'react'
import { Link } from 'react-router'
import { Carousel } from '../components/Carousel'
import {
  ArrowRightIcon,
  CloudIcon,
  CodeIcon,
  DownloadIcon,
  GraduationIcon,
  PauseIcon,
  PlayIcon,
  SparklesIcon,
} from '../components/Icons'
import { ProjectCard } from '../components/ProjectCard'
import { CtaBand, SectionHeading } from '../components/Sections'
import { SocialLinks } from '../components/Social'
import { heroFacts, profile, services, stats, techRibbon } from '../data/profile'
import { projects, showcaseProjects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'

const SERVICE_ICONS = { code: CodeIcon, cloud: CloudIcon, sparkles: SparklesIcon }
const RIBBON_ACCENTS = ['amber', 'rose', 'teal', 'lime', 'violet', 'sky', 'orange', 'cyan', 'fuchsia']

function TechRibbon() {
  const [paused, setPaused] = useState(false)
  const items = techRibbon.map((tech, i) => (
    <li key={tech} className="ribbon-item">
      <span className={`ribbon-dot accent-${RIBBON_ACCENTS[i % RIBBON_ACCENTS.length]}`} />
      {tech}
    </li>
  ))

  return (
    <section className="ribbon" aria-label="Technologies I work with">
      <div className="container ribbon-inner">
        <p className="ribbon-label">Tech I use</p>
        <div className={`marquee${paused ? ' is-paused' : ''}`}>
          <div className="marquee-track">
            <ul className="marquee-list">{items}</ul>
            <ul className="marquee-list" aria-hidden="true">
              {items}
            </ul>
          </div>
        </div>
        <button
          type="button"
          className="ribbon-toggle"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play technology ribbon' : 'Pause technology ribbon'}
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </section>
  )
}

export default function Home() {
  usePageTitle()
  const chess = projects.find((p) => p.slug === 'chess')
  const recent = chess ? [...showcaseProjects, chess] : showcaseProjects

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-status">
              <span className="status-dot" aria-hidden="true" />
              {profile.availability}
            </p>
            <p className="kicker kicker-light">
              {profile.role} · Cloud &amp; DevOps
            </p>
            <h1 className="hero-title" id="hero-title">
              I build software and the pipelines that ship it.
            </h1>
            <p className="hero-lead">
              I’m <strong>{profile.name}</strong>, a Computer Science graduate from Tshwane University of
              Technology. I build full-stack applications with React, Spring Boot and Node.js, and ship them
              with Docker, Kubernetes, AWS and Azure.
            </p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-light btn-lg">
                View my work <ArrowRightIcon className="icon-arrow" />
              </Link>
              <a href={profile.cv} className="btn btn-outline-light btn-lg" download>
                <DownloadIcon /> Download CV
              </a>
            </div>
            <div className="hero-social">
              <span>Follow my work</span>
              <SocialLinks tone="light" />
            </div>
          </div>

          <div className="hero-media">
            <div className="portrait">
              <img src={profile.photo} alt={profile.name} width={960} height={1280} />
            </div>
            <div className="portrait-badge">
              <GraduationIcon />
              <div>
                <strong>Diploma in Computer Science</strong>
                <span>Tshwane University of Technology</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="facts" aria-label="At a glance">
        <div className="container">
          <dl className="facts-grid">
            {heroFacts.map((fact) => (
              <div className="fact" key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <TechRibbon />

      <section className="section section-after-ribbon" aria-labelledby="services-title">
        <div className="container">
          <SectionHeading
            id="services-title"
            kicker="What I do"
            title="From the first commit to production"
            lead="I enjoy the whole journey of a piece of software: designing it, writing it, and getting it running reliably in the cloud."
          />
          <div className="grid grid-3">
            {services.map((service) => {
              const Icon = SERVICE_ICONS[service.icon]
              return (
                <article className="card card-hover reveal" key={service.title}>
                  <span className="card-icon">
                    <Icon />
                  </span>
                  <h3>{service.title}</h3>
                  <p>{service.body}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="work-title">
        <div className="container">
          <div className="section-head-row">
            <SectionHeading
              id="work-title"
              kicker="Selected work"
              title="Recent projects"
              lead="Client websites and full-stack platforms. Swipe or drag to browse."
            />
            <Link to="/projects" className="btn btn-outline">
              All projects <ArrowRightIcon className="icon-arrow" />
            </Link>
          </div>
          <Carousel label="Recent projects" variant="cards">
            {recent.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section stats-section" aria-label="By the numbers">
        <div className="container">
          <dl className="stats-grid">
            {stats.map((stat, i) => (
              <div className={`stat reveal accent-${['amber', 'teal', 'violet', 'rose'][i % 4]}`} key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
