import { brand } from '../data'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <p className="logo">
            <img src="/images/logo.jpg" alt="Vegex Import Export" />
          </p>
          <p>
            Import and export of fresh produce. {brand.address}.
          </p>
        </div>
        <div>
          <p>House</p>
          <a href="/#morning">The product list</a>
          <a href="/about">About us</a>
          <a href="/#trust">The company</a>
          <a href="/#day">From Shamli</a>
        </div>
        <div>
          <p>Desk</p>
          <a href="/#visit">Talk to us</a>
          {brand.phones.map((phone) => (
            <a key={phone.href} href={phone.href}>
              {phone.display}
            </a>
          ))}
          {brand.emails.map((email) => (
            <a key={email} href={`mailto:${email}`}>
              {email}
            </a>
          ))}
          <a href={brand.instagramUrl} target="_blank" rel="noreferrer">
            Instagram · {brand.instagram}
          </a>
          <a href={brand.whatsappUrl} target="_blank" rel="noreferrer">
            WhatsApp · {brand.whatsapp}
          </a>
        </div>
      </div>
      <p className="footer-word" aria-hidden="true">
        {brand.mark}
      </p>
      <div className="wrap footer-base">
        <span>
          © {year} {brand.name}
        </span>
        <span>{brand.domain}</span>
      </div>
    </footer>
  )
}
