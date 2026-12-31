import type { ReactNode } from 'react'
import './TextSlide.css'

type Props = {
  title: string
  subtitle?: string
  /** Extra decoration behind the text, e.g. <Fireworks /> */
  children?: ReactNode
}

/** Big centered words: the covers and month titles. */
function TextSlide({ title, subtitle, children }: Props) {
  return (
    <div className="text-slide">
      {children}
      <div className="text-slide-words">
        <h2>{title}</h2>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  )
}

export default TextSlide
