import { useEffect } from 'react'
import { produce } from '../data'

const reasons = [
  'Quality-Focused Products',
  'Competitive Pricing',
  'Transparent Business Deal.',
  'Customer-Centric Approach',
  'Reliable Business Relationships',
  'Growing Global Vision',
  'Professional Communication',
]

const mission = [
  'To provide quality agricultural commodities.',
  'To build strong and trustworthy business relationships.',
  'To ensure transparent and professional business dealings.',
  'To continuously expand our product range and market reach.',
  'To create long-term value for our customers and business partners.',
]

const productOrder = [
  ['Red onion', 'Onion'],
  ['Garlic', 'Garlic'],
  ['Ginger', 'Ginger'],
  ['Banana', 'Banana'],
  ['Carrot', 'Carrot'],
  ['Green chilli', 'Green Chilli'],
]

const products = productOrder.map(([name, label]) => {
  const item = produce.find((crop) => crop.name === name)
  return { label, image: item?.image, alt: item?.alt || label }
})

export default function About() {
  useEffect(() => {
    const previous = document.title
    document.title = 'About Us — VEGEX GLOBAL'
    return () => {
      document.title = previous
    }
  }, [])

  return (
    <article className="about">
      <div className="wrap">
        <p className="kicker">About Us</p>
        <h1>
          Welcome to <em>VEGEX GLOBAL</em>
        </h1>
        <p className="about-lead">Connecting Freshness to the World.</p>
        <div className="about-copy" data-rise>
          <p>
            VEGEX GLOBAL is a newly established proprietorship trading firm founded by
            Mr. Lakshay Bansal, with a vision to create reliable business connections
            in the fresh agricultural produce industry.
          </p>
          <p>
            We specialize in the trading and supply of a diverse range of fresh
            agricultural commodities, with Onion as our major product, along with
            Garlic, Ginger, Banana, Carrot and Green Chilli.
          </p>
          <p>
            At VEGEX GLOBAL, we believe that quality, trust and commitment are the
            foundation of every successful business relationship. Our aim is to
            connect farmers, suppliers, traders and buyers through a professional and
            transparent trading network.
          </p>
          <p>
            We are committed to building long-term relationships by focusing on
            product quality, competitive business practices, timely communication and
            customer satisfaction.
          </p>
          <p>
            As an emerging name in agricultural commodity trading, we aspire to expand
            our presence in domestic and international markets while maintaining strong
            business values and consistent service standards.
          </p>
          <p>Our journey has just begun, but our vision is global.</p>
        </div>

        <div className="about-split">
          <section className="about-card" data-rise>
            <h2>Our Vision</h2>
            <p>
              To establish VEGEX GLOBAL as a trusted and recognized name in the
              agricultural trading industry by delivering value, building lasting
              partnerships and creating opportunities across markets.
            </p>
          </section>
          <section className="about-card" data-rise>
            <h2>Our Mission</h2>
            <ul>
              {mission.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <section className="about-products" data-rise>
          <h2>Our Core Products</h2>
          <div className="about-grid">
            {products.map((item) => (
              <figure key={item.label}>
                {item.image && <img src={item.image} alt={item.alt} />}
                <figcaption>{item.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <p className="about-close">
          VEGEX GLOBAL – Fresh Products. Trusted Connections. Global Vision.
        </p>

        <section className="about-why" data-rise>
          <p className="kicker">Why Choose VEGEX GLOBAL?</p>
          <h2>
            Your Trust. <em>Our Commitment.</em>
          </h2>
          <p>
            At VEGEX GLOBAL, we believe that trust is earned through transparency,
            quality and consistent business practices. We aim to make every
            transaction smooth, reliable and valuable for our buyers.
          </p>
          <ol>
            {reasons.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {item}
              </li>
            ))}
          </ol>
        </section>

        <section className="about-card about-promise" data-rise>
          <h2>Our Promise</h2>
          <p>
            At VEGEX GLOBAL, we don&apos;t just trade agricultural commodities
            <br />
            we strive to build relationships, deliver value and earn your confidence
            with every business opportunity.
          </p>
        </section>

        <p className="about-close">VEGEX GLOBAL – Where Quality Meets Trust.</p>
      </div>
    </article>
  )
}
