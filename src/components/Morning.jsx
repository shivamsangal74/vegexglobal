import { useState } from 'react'
import { produce } from '../data'

export default function Morning() {
  const [active, setActive] = useState(0)
  const crop = produce[active]

  return (
    <section className="morning" id="morning">
      <div className="wrap morning-grid">
        <div data-rise>
          <p className="kicker">This morning</p>
          <h2>
            {produce.length} products on the list.
          </h2>
          <p className="lede">
            Red onion, garlic, ginger, banana, green chilli, and carrot. The same list
            for homes, kitchens, and trade.
          </p>
          <ol className="morning-list">
            {produce.map((item, index) => (
              <li key={item.num}>
                <button
                  type="button"
                  className={index === active ? 'is-on' : ''}
                  onClick={() => setActive(index)}
                >
                  <span>{item.num}</span>
                  <strong>{item.name}</strong>
                  <em>{item.local}</em>
                </button>
              </li>
            ))}
          </ol>
        </div>
        <figure className="morning-photo" data-rise>
          <img src={crop.image} alt={crop.alt} />
          <figcaption>
            <strong>{crop.name}</strong>
            <span>{crop.note}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
