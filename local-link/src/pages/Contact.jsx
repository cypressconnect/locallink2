import { useState } from 'react'
import { useAuth } from '../auth.jsx'
import { CONTACT_EMAIL } from '../data/site.js'

/* Contact page. The form has no backend of its own: it opens the visitor's
 * email app with a message to CONTACT_EMAIL already filled in. */
export default function Contact() {
  const { user } = useAuth()
  const [opened, setOpened] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    const name = form.get('name').trim()
    const email = form.get('email').trim()
    const subject = form.get('subject').trim() || 'Local Link question'
    const body = `${form.get('message').trim()}\n\n— ${name} (${email})`
    window.location.href =
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setOpened(true)
  }

  return (
    <section className="section">
      <div className="shell grid gap-fluid-4 md:grid-cols-[1fr_1.4fr]">
        <div className="flex flex-col gap-fluid-2">
          <h1 className="section-heading text-accent">Contact</h1>
          <p className="max-w-[45ch]">
            Have a question about Local Link, a problem with your account, or a business
            you think should be listed? Get in touch and we will reply within 48 hours.
          </p>
          <div className="card flex flex-col gap-2">
            <p className="text-fluid-0 text-ink/60">Email</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="nav-link text-lg font-semibold [overflow-wrap:anywhere]">
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-fluid-2">
          <label className="flex flex-col gap-2">
            <span className="font-semibold">Name</span>
            <input className="field" name="name" defaultValue={user?.name ?? ''} required />
          </label>
          <label className="flex flex-col gap-2">
            <span className="font-semibold">Email</span>
            <input className="field" name="email" type="email" defaultValue={user?.email ?? ''} required />
          </label>
          <label className="flex flex-col gap-2">
            <span className="font-semibold">Subject</span>
            <input className="field" name="subject" placeholder="Local Link question" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="font-semibold">Message</span>
            <textarea className="field min-h-40 resize-y" name="message" required />
          </label>
          <button type="submit" className="btn-dark cursor-pointer self-start">
            Send message
          </button>
          {opened && (
            <p className="text-fluid-0 text-ink/60">
              Your email app should have opened with the message ready to send. If it
              didn&apos;t, email us directly at {CONTACT_EMAIL}.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}
