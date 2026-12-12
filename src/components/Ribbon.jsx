import { ticker } from '../data'

export default function Ribbon() {
  const line = [...ticker, ...ticker]
  return (
    <div className="ribbon" aria-hidden="true">
      <div className="ribbon-track">
        {line.map((name, index) => (
          <span key={`${name}-${index}`}>{name}</span>
        ))}
      </div>
    </div>
  )
}
