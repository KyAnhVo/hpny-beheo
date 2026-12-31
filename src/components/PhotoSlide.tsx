import type { CSSProperties } from 'react'
import './PhotoSlide.css'

const MAX_PER_ROW = 3
const MAX_ROWS = 3

type Props = {
  /** Written on a strip of white tape above the photos */
  title?: string
  /** 1 to 9 photos, each in its own frame */
  images: string[]
  caption?: string
}

/** Split into as few rows as possible, sharing photos evenly: 4 -> 2+2, 5 -> 3+2 */
function toRows(images: string[]) {
  const count = Math.ceil(images.length / MAX_PER_ROW)
  const rows: string[][] = []
  let start = 0
  for (let row = 0; row < count; row++) {
    const size = Math.ceil((images.length - start) / (count - row))
    rows.push(images.slice(start, start + size))
    start += size
  }
  return rows
}

/** Framed photos, with a taped title above and a letter below, if given. */
function PhotoSlide({ title, images, caption }: Props) {
  if (images.length > MAX_PER_ROW * MAX_ROWS) {
    throw new Error(`PhotoSlide: at most 9 images per page, got ${images.length}`)
  }
  const rows = toRows(images)

  return (
    <figure className="photo-slide">
      {title?.trim() && <h3 className="photo-slide-title">{title}</h3>}
      <div
        className="photo-slide-images"
        data-many={images.length > 1}
        style={{ '--rows': rows.length } as CSSProperties}
      >
        {rows.map((row, r) => (
          <div
            className="photo-slide-row"
            key={r}
            style={{ '--columns': row.length } as CSSProperties}
          >
            {row.map((src, i) => (
              <img className="photo-slide-photo" key={i} src={src} alt="" />
            ))}
          </div>
        ))}
      </div>
      {caption?.trim() && (
        <figcaption className="photo-slide-letter">
          <div className="photo-slide-paper">
            <p>{caption}</p>
          </div>
        </figcaption>
      )}
    </figure>
  )
}

export default PhotoSlide
