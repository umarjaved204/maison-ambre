import { type RefObject, useEffect, useState } from 'react'

/** Turns true, once, when the element is within one screen of view. */
export function useNear(ref: RefObject<HTMLElement | null>) {
  const [near, setNear] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '100% 0px' },
    )
    observer.observe(ref.current!)
    return () => observer.disconnect()
  }, [ref])

  return near
}
