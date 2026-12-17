import { trust } from '../data'

export default function Trust() {
  return (
    <section className="trust" id="trust">
      <div className="wrap">
        <p className="kicker" data-rise>
          The company
        </p>
        <ol>
          {trust.map((item, index) => (
            <li key={item.title} data-rise>
              <span>0{index + 1}</span>
              <div>
                <h2>{item.title}</h2>
                <p>{item.copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
