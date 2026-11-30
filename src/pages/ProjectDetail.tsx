import { Link, useParams } from 'react-router'
import { Carousel } from '../components/Carousel'
import { ArrowLeftIcon, CheckIcon, ExternalLinkIcon } from '../components/Icons'
import { ProjectCard, ProjectVisual } from '../components/ProjectCard'
import { CtaBand, PageHeader, SectionHeading } from '../components/Sections'
import { showcaseProjects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = showcaseProjects.find((p) => p.slug === slug && p.caseStudy)
  usePageTitle(project ? project.title : 'Page not found')

  if (!project?.caseStudy) return <NotFound />

  const { caseStudy } = project
  const source = project.links.find((l) => !l.internal)
  const others = showcaseProjects.filter((p) => p.slug !== project.slug)

  return (
    <>
      <PageHeader kicker={`Case study · ${project.kind}`} title={project.title} lead={project.summary}>
        <div className="page-header-meta">
          <ul className="tag-list tag-list--light" aria-label="Technologies">
            {project.tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
          <div className="page-header-links">
            <Link to="/projects" className="link-light">
              <ArrowLeftIcon /> All projects
            </Link>
            {source && (
              <a href={source.href} className="link-light" target="_blank" rel="noreferrer">
                Source code <ExternalLinkIcon />
              </a>
            )}
          </div>
        </div>
      </PageHeader>

      <div className="container case-hero">
        <ProjectVisual project={project} alt={`Screenshot of ${project.title}`} />
      </div>

      <section className="section case-section" aria-label="Case study">
        <div className="container case-grid">
          <div className="case-block reveal">
            <p className="kicker">The problem</p>
            <p className="case-text">{caseStudy.problem}</p>
          </div>
          <div className="case-block reveal">
            <p className="kicker">The solution</p>
            <p className="case-text">{caseStudy.solution}</p>
          </div>
          <div className="case-block reveal">
            <h2 className="block-title">What I built</h2>
            <ul className="check-list check-list--lg">
              {project.highlights.map((item) => (
                <li key={item}>
                  <CheckIcon />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="case-block reveal">
            <h2 className="block-title">How it works</h2>
            <ol className="arch-list">
              {caseStudy.architecture.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="more-title">
        <div className="container">
          <SectionHeading id="more-title" kicker="Keep exploring" title="More projects" />
          <Carousel label="More projects" variant="cards">
            {others.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </Carousel>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
