import nodemailer from 'nodemailer'

const intents = {
  home: 'Home crate',
  kitchen: 'Kitchen crate',
  trade: 'Trade supply',
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8')
        resolve(raw ? JSON.parse(raw) : {})
      } catch (error) {
        reject(error)
      }
    })
    req.on('error', reject)
  })
}

function send(res, status, body) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

export function enquiryApi(env) {
  const user = env.GMAIL_USER
  const pass = env.GMAIL_PASSWORD
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 465,
    secure: true,
    auth: { user, pass },
  })

  return async (req, res, next) => {
    if (req.url.split('?')[0] !== '/api/enquiry') {
      next()
      return
    }
    if (req.method !== 'POST') {
      send(res, 405, { message: 'Method not allowed.' })
      return
    }

    let payload
    try {
      payload = await readJson(req)
    } catch {
      send(res, 400, { message: 'That note could not be read.' })
      return
    }

    const name = String(payload.name || '').trim()
    const phone = String(payload.phone || '').trim()
    const area = String(payload.area || '').trim()
    const note = String(payload.note || '').trim()
    const intent = intents[payload.intent] ? payload.intent : 'home'
    const digits = phone.replace(/\D/g, '')

    if (name.length < 2 || digits.length < 10 || area.length < 2) {
      send(res, 400, { message: 'Name, phone, and neighbourhood are required.' })
      return
    }
    if (!user || !pass) {
      send(res, 500, { message: 'The desk mailbox is not configured yet.' })
      return
    }

    try {
      await transporter.sendMail({
        from: `"Vegex" <${user}>`,
        to: ['bansallakshay633@gmail.com', user].filter(Boolean).join(', '),
        subject: `New enquiry — ${intents[intent]} — ${name}`,
        text: [
          `A new enquiry arrived on vegexglobal.com.`,
          ``,
          `Need: ${intents[intent]}`,
          `Name: ${name}`,
          `Phone: ${phone}`,
          `Neighbourhood: ${area}`,
          `Note: ${note || '—'}`,
        ].join('\n'),
      })
      send(res, 200, { ok: true })
    } catch (error) {
      console.error('Enquiry mail failed:', error.message)
      send(res, 502, { message: 'The desk could not send that email. Try again in a moment.' })
    }
  }
}
