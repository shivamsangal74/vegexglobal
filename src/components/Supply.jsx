import { boxes } from '../data'

export default function Supply() {
  const ask = (intent) => {
    window.dispatchEvent(new CustomEvent('vegex-intent', { detail: intent }))
  }

  return (
    <section className="supply" id="supply">
      <div className="wrap">
        <div className="day-head" data-rise>
          <p className="kicker">Who we supply</p>
          <h2>The same freshness, whoever opens the crate.</h2>
        </div>
        <div className="supply-grid">
          {boxes.map((box) => (
            <article key={box.name} className="supply-card" data-rise>
              <figure>
                <img src={box.image} alt={box.alt} />
              </figure>
              <h3>{box.name}</h3>
              <p>{box.for}</p>
              <ul>
                {box.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <a className="btn btn-line" href="#visit" onClick={() => ask(box.intent)}>
                Talk to the desk
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
