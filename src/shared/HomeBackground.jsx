import React, { useEffect, useRef, useState } from 'react'

const MOBILE_LAYOUT = '(max-width: 860px), (hover: none) and (pointer: coarse)'
const HOLD_MS = 5000

export function useHomeBackgroundMode() {
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(MOBILE_LAYOUT)
    const update = () => setMobile(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  return mobile
}

export default function HomeBackground({ images, enabled }) {
  const ref = useRef(null)
  const current = useRef(null)
  const [slides, setSlides] = useState([])
  const sources = [...new Set(images.filter(Boolean))].join('\n')

  useEffect(() => {
    if (!enabled || !sources || !('IntersectionObserver' in window)) {
      current.current = null
      setSlides([])
      return
    }

    const urls = sources.split('\n')
    const section = ref.current.parentElement
    let visible = false
    let running = false
    let timer
    let pending
    let index = 0

    function schedule() {
      if (running) timer = window.setTimeout(advance, HOLD_MS)
    }

    function advance() {
      const url = urls[index]
      index = (index + 1) % urls.length
      if (url === current.current) {
        if (urls.length > 1) schedule()
        return
      }

      const image = new Image()
      pending = image
      image.decoding = 'async'
      image.onload = async () => {
        try {
          await image.decode()
        } catch {
          // A loaded image can still be displayed by browsers that reject decode().
        }
        if (pending !== image) return
        pending = null
        setSlides(current.current ? [current.current, url] : [url])
        current.current = url
        if (urls.length > 1) schedule()
      }
      image.onerror = () => {
        if (pending !== image) return
        pending = null
        schedule()
      }
      image.src = url
    }

    function stop() {
      window.clearTimeout(timer)
      if (pending) {
        pending.onload = null
        pending.onerror = null
        pending.removeAttribute('src')
        pending = null
      }
    }

    function update() {
      const shouldRun = visible && !document.hidden
      if (shouldRun === running) return
      running = shouldRun
      if (!running) {
        stop()
      } else {
        const currentIndex = urls.indexOf(current.current)
        if (currentIndex === -1) advance()
        else if (urls.length > 1) {
          index = (currentIndex + 1) % urls.length
          schedule()
        }
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      update()
    })
    observer.observe(section)
    document.addEventListener('visibilitychange', update)
    return () => {
      running = false
      observer.disconnect()
      document.removeEventListener('visibilitychange', update)
      stop()
    }
  }, [enabled, sources])

  return (
    <div className="home-backgrounds" ref={ref} aria-hidden="true">
      <div className="home-background-frame">
        {enabled &&
          sources &&
          slides.map((source) => (
            <img
              key={source}
              src={source}
              alt=""
              onAnimationEnd={() => {
                setSlides((previous) =>
                  previous.length > 1 &&
                  previous[previous.length - 1] === source
                    ? [source]
                    : previous,
                )
              }}
            />
          ))}
      </div>
    </div>
  )
}
