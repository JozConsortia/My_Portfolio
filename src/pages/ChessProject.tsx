import { Link } from 'react-router'
import { PageHeader, SectionHeading } from '../components/Sections'
import { ArrowLeftIcon, CheckIcon, ExternalLinkIcon } from '../components/Icons'
import { projects } from '../data/projects'
import { usePageTitle } from '../hooks/usePageTitle'
import ChessGame from '../projects/chess/ChessGame'

const project = projects.find((p) => p.slug === 'chess')!

const HOW_IT_WORKS = [
  {
    title: 'Search',
    body: 'The computer looks ahead with minimax search and alpha-beta pruning, cutting branches that cannot change the result. Difficulty controls the search depth.',
  },
  {
    title: 'Evaluation',
    body: 'Positions are scored from material values plus piece-square tables, which reward pieces for standing on strong squares.',
  },
  {
    title: 'Game features',
    body: 'Legal-move highlighting, pawn promotion, undo, blitz and rapid clocks, move history, sound effects and per-player stats.',
  },
]

export default function ChessProject() {
  usePageTitle('Chess Game')
  const source = project.links.find((l) => !l.internal)

  return (
    <>
      <PageHeader kicker="Project · Live demo" title={project.title} lead={project.summary}>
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

      <section className="demo-stage" aria-label="Playable chess game">
        <div className="container">
          <ChessGame />
        </div>
      </section>

      <section className="section" aria-labelledby="how-title">
        <div className="container">
          <SectionHeading id="how-title" kicker="Under the hood" title="How it works" />
          <div className="grid grid-3">
            {HOW_IT_WORKS.map((item) => (
              <article className="card" key={item.title}>
                <span className="card-icon card-icon--sm">
                  <CheckIcon />
                </span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
