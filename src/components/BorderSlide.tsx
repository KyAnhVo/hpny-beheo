import TextSlide from './TextSlide'
import './BorderSlide.css'

type Props = {
  title: string
  subtitle?: string
  /** Names written on the label in the corner, one per line */
  owned_by: string[]
}

/** The front cover: a title, plus a diary-style "belongs to" label. */
function BorderSlide({ title, subtitle, owned_by }: Props) {
  return (
    <TextSlide title={title} subtitle={subtitle}>
      {owned_by.length > 0 && (
        <div className="border-slide-owner">
          <span>Sổ này là của hai con heo:</span>
          <ul>
            {owned_by.map((name, i) => (
              <li key={i}>{name}</li>
            ))}
          </ul>
        </div>
      )}
    </TextSlide>
  )
}

export default BorderSlide
