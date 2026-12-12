import { steps } from '../data'

export default function Day() {
  return (
    <section className="day" id="day">
      <div className="wrap">
        <div className="day-head" data-rise>
          <p className="kicker">Dawn to door</p>
          <h2>Four moves. Nothing waits overnight.</h2>
        </div>
        <ol className="day-grid">
          {steps.map((step) => (
            <li key={step.num} data-rise>
              <figure>
                <img src={step.image} alt={step.alt} />
                <span>{step.num}</span>
              </figure>
              <p>{step.kicker}</p>
              <h3>{step.title}</h3>
              <p>{step.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
