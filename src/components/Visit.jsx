import { useEffect, useState } from 'react'
import { brand } from '../data'

const empty = { name: '', phone: '', area: '', note: '' }

function InstagramEmbed({ url, handle }) {
  useEffect(() => {
    const run = () => window.instgrm?.Embeds?.process()
    if (window.instgrm) {
      run()
      return
    }
    const existing = document.querySelector('script[src="https://www.instagram.com/embed.js"]')
    if (existing) {
      existing.addEventListener('load', run)
      return
    }
    const script = document.createElement('script')
    script.src = 'https://www.instagram.com/embed.js'
    script.async = true
    script.onload = run
    document.body.appendChild(script)
  }, [url])

  return (
    <blockquote
      className="instagram-media"
      data-instgrm-permalink={url}
      data-instgrm-version="14"
    >
      <a href={url} target="_blank" rel="noreferrer">
        @{handle} on Instagram
      </a>
    </blockquote>
  )
}

export default function Visit() {
  const [fields, setFields] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)

  const update = (key) => (event) => {
    setFields((current) => ({ ...current, [key]: event.target.value }))
  }

  const submit = async (event) => {
    event.preventDefault()
    const next = {}
    if (fields.name.trim().length < 2) next.name = 'Add the name for the order.'
    const digits = fields.phone.replace(/\D/g, '')
    if (digits.length < 10) next.phone = 'Add a phone number we can reach.'
    if (fields.area.trim().length < 2) next.area = 'Tell us the city.'
    setErrors(next)
    if (Object.keys(next).length) return

    setSending(true)
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...fields, intent: 'trade' }),
      })
      const body = await response.json().catch(() => ({}))
      if (!response.ok) {
        setErrors({ form: body.message || 'We could not send that. Please try again.' })
        return
      }
      setSent(true)
    } catch {
      setErrors({ form: 'We could not send that. Please try again.' })
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="section visit" id="visit">
      <div className="visit-grid">
        <div>
          <p className="kicker">The trade desk</p>
          <h2>
            Ask for a <em>trade supply.</em>
          </h2>
          <p className="lede">
            Tell us the city, the product, and the quantity. We reply from {brand.domain}.
            There is no price list here. This desk is for large trade.
          </p>
          <ul className="visit-meta">
            <li>
              <span>Address</span>
              <strong>{brand.address}</strong>
            </li>
            <li>
              <span>Phone</span>
              <strong>
                {brand.phones.map((phone) => (
                  <a key={phone.href} href={phone.href}>
                    {phone.display}
                  </a>
                ))}
              </strong>
            </li>
            <li>
              <span>Email</span>
              <strong>
                {brand.emails.map((email) => (
                  <a key={email} href={`mailto:${email}`}>
                    {email}
                  </a>
                ))}
              </strong>
            </li>
            <li>
              <span>Instagram</span>
              <a href={brand.instagramUrl} target="_blank" rel="noreferrer">
                {brand.instagram}
              </a>
            </li>
            <li>
              <span>WhatsApp</span>
              <a href={brand.whatsappUrl} target="_blank" rel="noreferrer">
                {brand.whatsapp}
              </a>
            </li>
            <li>
              <span>Site</span>
              <strong>{brand.domain}</strong>
            </li>
          </ul>
          <div className="visit-cards">
            <a className="visit-qr" href={brand.whatsappUrl} target="_blank" rel="noreferrer">
              <img src="/images/whatsapp-card.jpg" alt="WhatsApp QR code for Vegexglobaltraders" />
            </a>
            <div className="visit-ig">
              <InstagramEmbed url={brand.instagramUrl} handle={brand.instagram} />
            </div>
          </div>
        </div>

        {sent ? (
          <div className="visit-success" role="status">
            <p className="kicker">You’re on the list</p>
            <h3>We’ll call from the desk.</h3>
            <p>
              {fields.name.trim()}, we’ll confirm a trade supply for {fields.area.trim()}.
            </p>
            <button
              className="btn btn-line"
              type="button"
              onClick={() => {
                setSent(false)
                setFields(empty)
              }}
            >
              Send another note
            </button>
          </div>
        ) : (
          <form className="visit-form" onSubmit={submit} noValidate>
            <label>
              Name
              <input value={fields.name} onChange={update('name')} autoComplete="name" />
              {errors.name && <small>{errors.name}</small>}
            </label>
            <label>
              Phone
              <input
                value={fields.phone}
                onChange={update('phone')}
                inputMode="tel"
                autoComplete="tel"
                placeholder="98XXX XXXXX"
              />
              {errors.phone && <small>{errors.phone}</small>}
            </label>
            <label>
              City
              <input
                value={fields.area}
                onChange={update('area')}
                placeholder="Shamli, or the market you supply"
              />
              {errors.area && <small>{errors.area}</small>}
            </label>
            <label>
              Note
              <textarea
                value={fields.note}
                onChange={update('note')}
                rows={3}
                placeholder="Product, grade, and the quantity."
              />
            </label>
            {errors.form && <small>{errors.form}</small>}
            <button className="btn btn-paper" type="submit" disabled={sending}>
              {sending ? 'Sending…' : 'Request a trade supply'}
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
