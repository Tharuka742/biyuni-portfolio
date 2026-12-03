import { useState, type FormEvent } from 'react'
import { Github, Linkedin, Mail, Send } from 'lucide-react'
import { Section } from '../components/common/Section'
import { ExternalLink } from '../components/common/ExternalLink'
import { profile } from '../data/profile'
import { contactEndpoint, sendContactMessage, type ContactMessage } from '../services/contact'

const fields = [
  { name: 'name', label: 'Name', type: 'text', min: 2, max: 100, autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', min: 5, max: 254, autoComplete: 'email' },
  { name: 'subject', label: 'Subject', type: 'text', min: 3, max: 140 },
  { name: 'message', label: 'Message', type: 'textarea', min: 10, max: 4000 },
] as const

type FieldErrors = Partial<Record<keyof ContactMessage, string>>

function validate(form: HTMLFormElement) {
  const data = new FormData(form)
  const message: ContactMessage = { name: '', email: '', subject: '', message: '' }
  const errors: FieldErrors = {}

  for (const field of fields) {
    const value = String(data.get(field.name) ?? '').trim()
    message[field.name] = value
    if (field.name === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors.email = 'Enter a valid email address.'
    } else if (value.length < field.min || value.length > field.max) {
      errors[field.name] = `Enter between ${field.min} and ${field.max} characters.`
    }
  }

  return { message, errors }
}

export function Contact() {
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!contactEndpoint || status === 'sending') return

    const form = event.currentTarget
    const result = validate(form)
    setErrors(result.errors)
    const firstInvalid = fields.find((field) => result.errors[field.name])
    if (firstInvalid) {
      setStatus('idle')
      const input = form.elements.namedItem(firstInvalid.name)
      if (input instanceof HTMLElement) input.focus()
      return
    }

    setStatus('sending')
    try {
      await sendContactMessage(contactEndpoint, result.message)
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <Section id="contact" eyebrow="Contact" title="Let’s connect">
      <div className="contact-grid">
        <div className="panel contact-intro">
          <span className="section-icon"><Mail size={21} aria-hidden="true" /></span>
          <h3>Get in touch</h3>
          <p>{profile.contactIntro}</p>
          <div className="contact-links">
            <ExternalLink className="button secondary" href={profile.github}><Github size={18} aria-hidden="true" /> GitHub</ExternalLink>
            {profile.linkedin && <ExternalLink className="button secondary" href={profile.linkedin}>
              <Linkedin size={18} aria-hidden="true" /> LinkedIn</ExternalLink>}
            {profile.email && <a className="button secondary" href={`mailto:${profile.email}`}><Mail size={18} aria-hidden="true" /> Email me</a>}
          </div>
        </div>
        <form className="panel contact-form" noValidate onSubmit={submit} aria-labelledby="contact-form-heading"
          aria-describedby={!contactEndpoint ? 'contact-unavailable' : undefined}>
          <h3 id="contact-form-heading">Send a message</h3>
          {!contactEndpoint && <p id="contact-unavailable" className="form-notice">Form submissions are unavailable. Connect through {profile.email ? 'the email link' : 'my GitHub profile'}.</p>}
          <fieldset disabled={!contactEndpoint || status === 'sending'}>
            <legend className="sr-only">Contact details</legend>
            <div className="form-fields">
              {fields.map((field) => {
                const id = `contact-${field.name}`
                const fieldError = errors[field.name]
                const common = {
                  id, name: field.name, required: true, maxLength: field.max,
                  'aria-invalid': fieldError ? true : undefined,
                  'aria-describedby': fieldError ? `${id}-error` : undefined,
                }
                return (
                  <div key={field.name} className={field.name === 'subject' || field.name === 'message' ? 'form-wide' : undefined}>
                    <label htmlFor={id}>{field.label}</label>
                    {field.type === 'textarea' ? <textarea {...common} rows={4} />
                      : <input {...common} type={field.type} autoComplete={'autoComplete' in field ? field.autoComplete : undefined} />}
                    {fieldError && <p className="field-error" id={`${id}-error`}>{fieldError}</p>}
                  </div>
                )
              })}
            </div>
            {contactEndpoint && <button type="submit" className="button primary"><Send size={17} aria-hidden="true" />
              {status === 'sending' ? 'Sending…' : 'Send message'}</button>}
          </fieldset>
          <p role="status" className={status === 'error' ? 'field-error form-status' : 'form-status'}>
            {status === 'error' ? 'Your message could not be delivered. Try again or use a contact link.'
              : status === 'success' ? 'Your message was sent.' : ''}
          </p>
        </form>
      </div>
    </Section>
  )
}
