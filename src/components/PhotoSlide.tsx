import type { CSSProperties } from 'react'
import '@fontsource/dancing-script/600.css' // includes Vietnamese accents
import './PhotoSlide.css'

const MAX_PER_ROW = 3
const MAX_ROWS = 3

type Props = {
  /** Written in big cursive above the photos */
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

/** Estimated width of one character of the title font, in em */
function characterWidth(character: string) {
  if (/\p{Extended_Pictographic}/u.test(character)) return 1.4
  if (/\p{Lu}/u.test(character)) return 0.66
  return 0.41
}

/** Estimated width of a title in em, so CSS can size it to fit on one line */
function titleWidth(title: string) {
  const characters = [...new Intl.Segmenter().segment(title)]
  return characters.reduce((sum, { segment }) => sum + characterWidth(segment), 0)
}

/** Framed photos, with a title above and a boxed caption below, if given. */
function PhotoSlide({ title, images, caption }: Props) {
  if (images.length > MAX_PER_ROW * MAX_ROWS) {
    throw new Error(`PhotoSlide: at most 9 images per page, got ${images.length}`)
  }
  const rows = toRows(images)

  return (
    <figure className="photo-slide">
      {title?.trim() && (
        <h3
          className="photo-slide-title"
          style={{ '--title-width': titleWidth(title) } as CSSProperties}
        >
          {title}
        </h3>
      )}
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
              <div className="photo-slide-photo" key={i}>
                <img src={src} alt="" />
              </div>
            ))}
          </div>
        ))}
      </div>
      {caption?.trim() && (
        <figcaption className="photo-slide-caption">
          <div className="photo-slide-letter">
            <div className="photo-slide-paper">
              <p>{caption}</p>
            </div>
          </div>
        </figcaption>
      )}
    </figure>
  )
}

export default PhotoSlide
