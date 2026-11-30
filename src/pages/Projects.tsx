import { useState } from 'react'
import { Carousel } from '../components/Carousel'
import { ExternalLinkIcon, GithubIcon } from '../components/Icons'
import { ProjectCard, ProjectSlide } from '../components/ProjectCard'
import { CtaBand, PageHeader, SectionHeading } from '../components/Sections'
import { profile } from '../data/profile'
import { projectFilters, projects, showcaseProjects, type ProjectArea } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'

export default function Projects() {
  usePageTitle('Projects')
  const [filter, setFilter] = useState<'all' | ProjectArea>('all')
  const filtered = filter === 'all' ? projects : projects.filter((p) => p.areas.includes(filter))

  return (
    <>
      <PageHeader
        kicker="Projects"
        title="Selected work."
        lead="Websites built for real businesses, full-stack platforms with secure role-based access and AI features, and the projects where I learned the fundamentals."
      >
        <a href={profile.github} className="btn btn-outline-light page-header-action" target="_blank" rel="noreferrer">
          <GithubIcon /> github.com/{profile.githubHandle} <ExternalLinkIcon />
        </a>
      </PageHeader>

      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <SectionHeading
            id="featured-title"
            kicker="Featured work"
            title="Client sites & full-stack platforms"
            lead="Swipe, drag or use the arrows to browse. Open a case study to see the problem, the solution and how each one works."
          />
          <Carousel label="Featured projects" variant="slides" autoPlay={7000}>
            {showcaseProjects.map((project) => (
              <ProjectSlide key={project.slug} project={project} />
            ))}
          </Carousel>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="all-title">
        <div className="container">
          <SectionHeading
            id="all-title"
            kicker="All projects"
            title="Everything I’ve built"
            lead="Filter by type, then scroll sideways through the projects."
          />
          <div className="filter-bar" role="group" aria-label="Filter projects">
            {projectFilters.map((f) => {
              const total = f.id === 'all' ? projects.length : projects.filter((p) => p.areas.includes(f.id as ProjectArea)).length
              return (
                <button
                  key={f.id}
                  type="button"
                  className={`filter-chip${filter === f.id ? ' is-active' : ''}`}
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}
                  <span className="filter-count">{total}</span>
                </button>
              )
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {filtered.length} projects
          </p>
          {/* Keyed by filter so the row starts from the beginning after filtering */}
          <Carousel key={filter} label="All projects" variant="cards">
            {filtered.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </Carousel>
        </div>
      </section>

      <CtaBand
        title="Want to see more?"
        body="I’m happy to walk you through any of these projects in more detail, including the code and the design decisions behind them."
      />
    </>
  )
}
