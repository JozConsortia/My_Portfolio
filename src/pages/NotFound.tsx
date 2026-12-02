import { Link } from 'react-router'
import { ArrowLeftIcon } from '../components/Icons'
import { usePageTitle } from '../hooks/usePageTitle'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <section className="not-found">
      {/* React moves this into <head>, so search engines don't index unknown URLs */}
      <meta name="robots" content="noindex" />
      <div className="container not-found-inner">
        <p className="kicker">Error 404</p>
        <h1>This page doesn’t exist.</h1>
        <p>The link may be broken, or the page may have moved.</p>
        <Link to="/" className="btn btn-primary">
          <ArrowLeftIcon /> Back to home
        </Link>
      </div>
    </section>
  )
}
