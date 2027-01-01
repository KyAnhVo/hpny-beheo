import { Children, isValidElement, useEffect, useRef, useState } from 'react'
import type { ReactNode, TouchEvent } from 'react'
import BorderSlide from './BorderSlide'
import CoverArt from './CoverArt'
import TextSlide from './TextSlide'
import './Book.css'

const SWIPE = 40 // px a finger must travel to turn the page

/** The page one step away, passing over the blank inside of the back cover. */
function nextPage(page: number, step: number, last: number, blank: number) {
  let next = page + step
  if (next === blank) next += step
  return Math.min(Math.max(next, 0), last)
}

/**
 * Spiral-bound book. Each child is a page; the first and last are the covers.
 * Pages pair up as the front and back of a sheet: 0+1, 2+3, 4+5...
 * Front to back flips the sheet; back to the next front shifts the view across.
 * The last page is always the back of a sheet, so the book ends up closed.
 */
function Book({ children }: { children: ReactNode }) {
  const pages: ReactNode[] = Children.toArray(children)
  const total = pages.length
  // With an odd number of pages the back cover would land on the front of a
  // sheet. A blank red page before it moves it to the back.
  const blank = total % 2 === 1 ? total - 1 : -1
  if (blank !== -1) pages.splice(blank, 0, <div className="book-blank" />)
  const last = pages.length - 1
  const [current, setCurrent] = useState(0)
  const [furthest, setFurthest] = useState(0) // last page revealed so far
  const touch = useRef({ x: 0, y: 0 })

  const front = pages[0]
  const back = pages[last]
  if (!isValidElement(front) || front.type !== BorderSlide) {
    throw new Error('Book: the first page must be a <BorderSlide>')
  }
  if (!isValidElement(back) || back.type !== TextSlide) {
    throw new Error('Book: the last page must be a <TextSlide>')
  }

  function turn(step: number) {
    setCurrent((page) => nextPage(page, step, last, blank))
  }

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
      if (step) setCurrent((page) => nextPage(page, step, last, blank))
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [last, blank])

  function handleTouchStart(event: TouchEvent) {
    const { clientX, clientY } = event.touches[0]
    touch.current = { x: clientX, y: clientY }
  }

  function handleTouchEnd(event: TouchEvent) {
    const { clientX, clientY } = event.changedTouches[0]
    const dx = clientX - touch.current.x
    const dy = clientY - touch.current.y
    // Mostly-vertical movement is someone scrolling a letter, not a swipe
    if (Math.abs(dx) > SWIPE && Math.abs(dx) > Math.abs(dy)) turn(dx < 0 ? 1 : -1)
  }

  const sheets = Array.from({ length: Math.ceil(pages.length / 2) }, (_, i) => i)
  const turned = Math.ceil(current / 2) // how many sheets lie on the left
  // Pages stay revealed, so their contents don't vanish while flipping back
  if (turned * 2 > furthest) setFurthest(turned * 2)

  function renderPage(i: number) {
    const cover = i === 0 ? 'front' : i === last ? 'back' : undefined
    return (
      <section
        className="book-page"
        data-side={i % 2 === 0 ? 'left' : 'right'} // where the spiral is
        data-cover={cover}
        data-opened={i <= furthest} // lets a page's CSS animate when revealed
        inert={i !== current}
      >
        {pages[i]}
        {cover && <CoverArt />}
      </section>
    )
  }

  return (
    <main className="book" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <div className="book-spread" data-view={current % 2 === 0 ? 'right' : 'left'}>
        {sheets.map((sheet) => {
          // Only sheets near the open one are loaded
          if (sheet < turned - 2 || sheet > turned + 1) return null
          const isTurned = sheet < turned
          // Left pile: later sheets on top. Right pile: earlier sheets on top.
          const zIndex = sheets.length + (isTurned ? sheet : -sheet)
          return (
            <div
              className="book-sheet"
              key={sheet}
              data-turned={isTurned}
              style={{ zIndex }}
            >
              {renderPage(sheet * 2)}
              {sheet * 2 < last && renderPage(sheet * 2 + 1)}
            </div>
          )
        })}
        <div className="book-spine" />
      </div>

      <div className="book-progress" style={{ transform: `scaleX(${current === last ? 1 : (current + 1) / total})` }} />

      <button
        className="book-button book-prev"
        aria-label="Previous page"
        disabled={current === 0}
        onClick={() => turn(-1)}
      >
        ‹
      </button>
      <button
        className="book-button book-next"
        aria-label="Next page"
        disabled={current === last}
        onClick={() => turn(1)}
      >
        ›
      </button>
    </main>
  )
}

export default Book
