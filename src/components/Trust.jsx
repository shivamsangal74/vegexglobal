import { trust } from '../data'

export default function Trust() {
  return (
    <section className="trust" id="trust">
      <div className="wrap">
        <p className="kicker" data-rise>
          Why a buyer trusts the crate
        </p>
        <ol>
          {trust.map((line, index) => (
            <li key={line} data-rise>
              <span>0{index + 1}</span>
              <h2>{line}</h2>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
