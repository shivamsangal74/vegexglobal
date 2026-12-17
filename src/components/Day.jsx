import { produce } from '../data'

export default function Day() {
  return (
    <section className="day" id="day">
      <div className="wrap">
        <div className="day-head" data-rise>
          <p className="kicker">From Shamli</p>
          <h2>Four moves. Nothing waits overnight.</h2>
        </div>
        <ol className="day-grid">
          {produce.map((item) => (
            <li key={item.num} data-rise>
              <figure>
                <img src={item.image} alt={item.alt} />
                <span>{item.num}</span>
              </figure>
              <h3>{item.name}</h3>
              <p>{item.local}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
