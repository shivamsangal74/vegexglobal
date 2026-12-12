import { useEffect, useState } from 'react'
import { brand, produce } from '../data'

export default function Hero() {
  const [active, setActive] = useState(0)
  const crop = produce[active]

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const id = setInterval(() => {
      setActive((current) => (current + 1) % produce.length)
    }, 3600)
    return () => clearInterval(id)
  }, [])

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        {/* <img className="hero-logo" src="/images/logo.jpg" alt="" /> */}
        {/* <p className="kicker">
          {brand.name} · {brand.line}
        </p> */}
        <h1>
          Fresh produce, <em>ready to move.</em>
        </h1>
        <p className="lede">
          Red onion, garlic, ginger, banana, green chilli, and carrot. Vegex imports
          and exports from Shamli, Uttar Pradesh. There is no price list on this page.
        </p>
        <div className="hero-actions">
          <a className="btn" href="#morning">
            See this morning
          </a>
          <a className="btn btn-line" href="#trust">
            Why it is trusted
          </a>
        </div>
      </div>

      <div className="orb">
        <svg className="orb-spin" viewBox="0 0 100 100" aria-hidden="true">
          <defs>
            <path
              id="orb-circle"
              d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0"
            />
          </defs>
          <text>
            <textPath href="#orb-circle">
              Fresh · Import · Export · Fresh · Import · Export · Fresh ·
            </textPath>
          </text>
        </svg>
        <div className="orb-photo">
          {produce.map((item, index) => (
            <img
              key={item.num}
              src={item.image}
              alt={index === active ? item.alt : ''}
              className={index === active ? 'is-on' : ''}
            />
          ))}
        </div>
        <div className="orb-caption">
          <p className="orb-name">{crop.name}</p>
          <p className="orb-meta">
            {crop.local} · {crop.origin}
          </p>
        </div>
        <div className="orb-dots" role="tablist" aria-label="This morning’s crops">
          {produce.map((item, index) => (
            <button
              key={item.num}
              type="button"
              role="tab"
              aria-selected={index === active}
              aria-label={item.name}
              className={index === active ? 'is-on' : ''}
              onClick={() => setActive(index)}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
