import type { SVGProps } from 'react'
import { Link } from 'react-router'
import type { Project, ProjectLink, ProjectVisualKind } from '../data/projects'
import {
  ArrowRightIcon,
  BookIcon,
  CarIcon,
  CheckIcon,
  CodeIcon,
  ExternalLinkIcon,
  FileTextIcon,
  HospitalIcon,
  LayersIcon,
  LibraryIcon,
  MapPinIcon,
  ServerIcon,
  ShieldIcon,
  StoreIcon,
  TerminalIcon,
  UsersIcon,
} from './Icons'

const VISUAL_ICONS: Record<Exclude<ProjectVisualKind, 'chess'>, (p: SVGProps<SVGSVGElement>) => React.JSX.Element> = {
  shield: ShieldIcon,
  store: StoreIcon,
  file: FileTextIcon,
  car: CarIcon,
  book: BookIcon,
  layers: LayersIcon,
  users: UsersIcon,
  hospital: HospitalIcon,
  map: MapPinIcon,
  library: LibraryIcon,
  server: ServerIcon,
  terminal: TerminalIcon,
  code: CodeIcon,
}

/** Bright gradient panel showing the project's screenshot in a browser frame, or an illustration. */
export function ProjectVisual({ project, alt }: { project: Project; alt?: string }) {
  const Icon = project.visual === 'chess' ? null : VISUAL_ICONS[project.visual]

  return (
    <div className={`project-visual accent-${project.accent}`} aria-hidden={alt ? undefined : true}>
      <span className="visual-blob visual-blob--a" />
      <span className="visual-blob visual-blob--b" />
      {project.category === 'client' && <span className="visual-badge">Client work</span>}

      {project.image ? (
        <div className="browser-frame">
          <div className="browser-bar">
            <i />
            <i />
            <i />
          </div>
          <img src={project.image} alt={alt ?? ''} width={1200} height={750} loading="lazy" draggable={false} />
        </div>
      ) : Icon ? (
        <span className="visual-icon">
          <Icon />
        </span>
      ) : (
        <div className="mini-board">
          <span className="mini-piece">♞</span>
        </div>
      )}
    </div>
  )
}

function ProjectLinks({ links }: { links: ProjectLink[] }) {
  if (links.length === 0) return null
  return (
    <div className="project-links">
      {links.map((link) =>
        link.internal ? (
          <Link key={link.href} to={link.href} className="link-arrow">
            {link.label} <ArrowRightIcon className="icon-arrow" />
          </Link>
        ) : (
          <a key={link.href} href={link.href} className="link-arrow" target="_blank" rel="noreferrer">
            {link.label} <ExternalLinkIcon />
          </a>
        ),
      )}
    </div>
  )
}

function TagList({ tags, max }: { tags: string[]; max?: number }) {
  const shown = max ? tags.slice(0, max) : tags
  const hidden = tags.length - shown.length
  return (
    <ul className="tag-list" aria-label="Technologies">
      {shown.map((tag) => (
        <li key={tag} className="tag">
          {tag}
        </li>
      ))}
      {hidden > 0 && <li className="tag tag--more">+{hidden}</li>}
    </ul>
  )
}

/** Compact card used in scrolling rows. */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="project-body">
        <p className="project-kind">{project.kind}</p>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        <TagList tags={project.tags} max={4} />
        <ProjectLinks links={project.links} />
      </div>
    </article>
  )
}

/** Large two-column slide used in the featured slideshow. */
export function ProjectSlide({ project }: { project: Project }) {
  return (
    <article className="project-slide">
      <ProjectVisual project={project} />
      <div className="slide-body">
        <p className="project-kind">{project.kind}</p>
        <h3 className="slide-title">{project.title}</h3>
        <p className="project-summary">{project.summary}</p>
        {project.highlights.length > 0 && (
          <ul className="check-list">
            {project.highlights.slice(0, 3).map((item) => (
              <li key={item}>
                <CheckIcon />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
        <TagList tags={project.tags} max={6} />
        <ProjectLinks links={project.links} />
      </div>
    </article>
  )
}
