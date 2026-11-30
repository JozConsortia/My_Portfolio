import { CtaBand, PageHeader, SectionHeading } from '../components/Sections'
import {
  CheckIcon,
  CloudIcon,
  CodeIcon,
  CpuIcon,
  MonitorIcon,
  ServerIcon,
  SparklesIcon,
} from '../components/Icons'
import { coursework, pipeline, skillGroups } from '../data/profile'
import { usePageTitle } from '../hooks/usePageTitle'

const GROUP_ICONS = {
  code: CodeIcon,
  monitor: MonitorIcon,
  server: ServerIcon,
  cloud: CloudIcon,
  sparkles: SparklesIcon,
  cpu: CpuIcon,
}

export default function Skills() {
  usePageTitle('Skills')

  return (
    <>
      <PageHeader
        kicker="Skills"
        title="The tools and technologies I work with."
        lead="A full-stack toolkit, from Java, C# and TypeScript to Spring Boot, React, containers and the cloud, built on a solid computer science foundation."
      />

      <section className="section" aria-labelledby="stack-title">
        <div className="container">
          <SectionHeading id="stack-title" kicker="Technical stack" title="What I use" />
          <div className="grid grid-2">
            {skillGroups.map((group) => {
              const Icon = GROUP_ICONS[group.icon]
              return (
                <article className="card skill-card" key={group.title}>
                  <header className="skill-card-head">
                    <span className="card-icon">
                      <Icon />
                    </span>
                    <div>
                      <h3>{group.title}</h3>
                      <p>{group.description}</p>
                    </div>
                  </header>
                  <ul className="chip-list">
                    {group.skills.map((skill) => (
                      <li key={skill} className="chip">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-soft" aria-labelledby="pipeline-title">
        <div className="container">
          <SectionHeading
            id="pipeline-title"
            kicker="How I ship"
            title="A delivery workflow built on automation"
            lead="How my cloud and DevOps skills fit together to take code from a laptop to production."
          />
          <ol className="pipeline">
            {pipeline.map((step, index) => (
              <li className="pipeline-step" key={step.title}>
                <span className="step-num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="coursework-title">
        <div className="container">
          <SectionHeading
            id="coursework-title"
            kicker="Foundations"
            title="Relevant coursework"
            lead="Modules from my Diploma in Computer Science at Tshwane University of Technology."
          />
          <ul className="course-grid">
            {coursework.map((course) => (
              <li key={course}>
                <CheckIcon />
                <span>{course}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  )
}
