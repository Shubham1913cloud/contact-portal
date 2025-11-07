// Developed by Daksh Pachauri
// React Contact Portal — Built using React + Vite
import React, { useMemo, useState } from 'react'

const API_URL = 'https://vernanbackend.ezlab.in/api/contact-us/'

function validateEmail(email) {
  // Simple RFC5322-like email check
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export default function App() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [status, setStatus] = useState('')
  const [serverCode, setServerCode] = useState(null)

  const errors = useMemo(() => {
    const e = {}
    // Not allowing empty form submission: require all fields non-empty
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!validateEmail(form.email.trim())) e.email = 'Enter a valid email'
    if (!form.phone.trim()) e.phone = 'Phone is required'
    else if (!/^\+?[0-9\s-]{7,15}$/.test(form.phone.trim())) e.phone = 'Enter a valid phone'
    if (!form.message.trim()) e.message = 'Message is required'
    return e
  }, [form])

  const isValid = Object.keys(errors).length === 0

  function onChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  function onBlur(e) {
    const { name } = e.target
    setTouched(prev => ({ ...prev, [name]: true }))
  }

  async function onSubmit(e) {
    e.preventDefault()
    setTouched({ name: true, email: true, phone: true, message: true })
    setStatus('')
    setServerCode(null)

    if (!isValid) return

    setSubmitting(true)
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          message: form.message.trim()
        })
      })

      setServerCode(res.status)

      if (res.ok) {
        // API returns 200 on success. Show "Form Submitted" in a text status area.
        setStatus('Form Submitted')
        // Optionally clear the form
        setForm({ name: '', email: '', phone: '', message: '' })
      } else {
        const text = await res.text().catch(() => '')
        setStatus(text || 'Submission failed. Please try again.')
      }
    } catch (err) {
      setStatus('Network error. Please check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="app">
      <header className="site-header">
        <div className="brand">
          <div className="logo">EZ</div>
          <div className="brand-text">
            <span className="title">Contact Portal</span>
            <span className="subtitle">by Daksh Pachauri</span>
          </div>
        </div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#contact" className="active">Contact</a>
        </nav>
      </header>

      <main id="home" className="container">
        <section className="hero">
          <div className="hero-copy">
            <h1>Let’s Connect</h1>
            <p>
              A clean, responsive and accessible contact form built with React + Vite,
              integrated with a live API for form submissions.
            </p>
            <ul className="badges">
              <li>React 18</li>
              <li>Vite</li>
              <li>Responsive</li>
              <li>Accessible</li>
            </ul>
          </div>
          <div className="hero-art" aria-hidden="true"></div>
        </section>

        <section id="contact" className="card">
          <h2>Contact Us</h2>
          <p className="helper">All fields are required. You’ll see “Form Submitted” on success (200).</p>

          <form onSubmit={onSubmit} noValidate>
            <div className="grid">
              <div className="field">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Amit"
                  value={form.name}
                  onChange={onChange}
                  onBlur={onBlur}
                  aria-invalid={!!(touched.name && errors.name)}
                  aria-describedby="name-err"
                />
                {touched.name && errors.name && (
                  <div id="name-err" className="error">{errors.name}</div>
                )}
              </div>

              <div className="field">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="amit@example.com"
                  value={form.email}
                  onChange={onChange}
                  onBlur={onBlur}
                  aria-invalid={!!(touched.email && errors.email)}
                  aria-describedby="email-err"
                />
                {touched.email && errors.email && (
                  <div id="email-err" className="error">{errors.email}</div>
                )}
              </div>

              <div className="field">
                <label htmlFor="phone">Phone</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="908765498"
                  value={form.phone}
                  onChange={onChange}
                  onBlur={onBlur}
                  aria-invalid={!!(touched.phone && errors.phone)}
                  aria-describedby="phone-err"
                />
                {touched.phone && errors.phone && (
                  <div id="phone-err" className="error">{errors.phone}</div>
                )}
              </div>

              <div className="field span-2">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  placeholder="Write your message..."
                  value={form.message}
                  onChange={onChange}
                  onBlur={onBlur}
                  aria-invalid={!!(touched.message && errors.message)}
                  aria-describedby="message-err"
                />
                {touched.message && errors.message && (
                  <div id="message-err" className="error">{errors.message}</div>
                )}
              </div>
            </div>

            <div className="actions">
              <button type="submit" disabled={submitting || !isValid} aria-live="polite">
                {submitting ? 'Submitting…' : 'Submit'}
              </button>
              <output className={`status ${status ? 'show' : ''}`} aria-live="polite">
                {status}
              </output>
              {serverCode && <span className="code">HTTP {serverCode}</span>}
            </div>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <small>
          © {new Date().getFullYear()} Daksh Pachauri — React Contact Portal. 
          Built with ❤️ using React + Vite.
        </small>
      </footer>
    </div>
  )
}

