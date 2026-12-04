import { Link, useLocation } from 'react-router-dom'
import { CONTACT_EMAIL } from '../data/site.js'

export default function Footer() {
  const { pathname } = useLocation()

  return (
    <footer className="section band mt-fluid-5">
      <div className="shell grid gap-fluid-2 md:grid-cols-[1.5fr_1fr] md:items-end">
        <div className="flex flex-col gap-fluid-2">
          <h2 className="section-heading text-accent">Contact Us</h2>
          <p className="max-w-[45ch]">
            Have a question or concern? Email us at{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="nav-link underline [overflow-wrap:anywhere]">
              {CONTACT_EMAIL}
            </a>{' '}
            and we will reply within 48 hours.
          </p>
        </div>
        {pathname !== '/contact' && (
          <Link to="/contact" className="btn-dark self-start md:justify-self-end">
            Send us a message
          </Link>
        )}
      </div>
    </footer>
  )
}
