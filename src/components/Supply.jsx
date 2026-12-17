import { trade } from '../data'

export default function Supply() {
  return (
    <section className="supply" id="supply">
      <div className="wrap">
        <div className="day-head" data-rise>
          <p className="kicker">Trade</p>
          <h2>Supply for large trade.</h2>
        </div>
        <article className="supply-trade" data-rise>
          <figure>
            <img src={trade.image} alt={trade.alt} />
          </figure>
          <div>
            <h3>{trade.name}</h3>
            <p>{trade.for}</p>
            <ul>
              {trade.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <a className="btn btn-line" href="#visit">
              Talk to the desk
            </a>
          </div>
        </article>
      </div>
    </section>
  )
}
