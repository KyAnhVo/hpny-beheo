import type { CSSProperties } from 'react'
import './Fireworks.css'

const SPARKS = 14
const BURSTS = [
  { x: '22%', y: '24%', color: '#ffb870', delay: '0s' },
  { x: '76%', y: '18%', color: '#ff8fa3', delay: '0.7s' },
  { x: '50%', y: '12%', color: '#ffe9a8', delay: '1.3s' },
  { x: '16%', y: '76%', color: '#ff8fa3', delay: '1.8s' },
  { x: '82%', y: '72%', color: '#ffb870', delay: '2.3s' },
]

/** Looping bursts of sparks. Fills its parent; only runs once its page is opened. */
function Fireworks() {
  return (
    <div className="fireworks" aria-hidden="true">
      {BURSTS.map(({ x, y, color, delay }) => (
        <div
          className="fireworks-burst"
          key={x}
          style={{ left: x, top: y, color, '--delay': delay } as CSSProperties}
        >
          {Array.from({ length: SPARKS }, (_, i) => (
            <i key={i} style={{ '--angle': `${(360 / SPARKS) * i}deg` } as CSSProperties} />
          ))}
        </div>
      ))}
    </div>
  )
}

export default Fireworks
