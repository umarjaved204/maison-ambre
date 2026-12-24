import { useEffect, useRef, useState } from 'react'
import green640 from '../assets/images/story-green-640.avif'
import green1000 from '../assets/images/story-green-1000.avif'
import greenWebp from '../assets/images/story-green-640.webp'
import roast640 from '../assets/images/story-roast-640.avif'
import roast1000 from '../assets/images/story-roast-1000.avif'
import roastWebp from '../assets/images/story-roast-640.webp'
import cool640 from '../assets/images/story-cool-640.avif'
import cool1000 from '../assets/images/story-cool-1000.avif'
import coolWebp from '../assets/images/story-cool-640.webp'
import pour640 from '../assets/images/story-pour-640.avif'
import pour1000 from '../assets/images/story-pour-1000.avif'
import pourWebp from '../assets/images/story-pour-640.webp'

const steps = [
  {
    title: 'Green',
    text: 'The beans arrive green and smelling of hay. We open every sack and pick through it by hand.',
    alt: 'Green coffee beans spilling from an open burlap sack',
    small: green640,
    large: green1000,
    webp: greenWebp,
  },
  {
    title: 'Roast',
    text: 'About twelve minutes in the drum. We listen for the first crack, then decide how much further to go.',
    alt: 'Copper and black drum roaster with a round cooling tray in front',
    small: roast640,
    large: roast1000,
    webp: roastWebp,
  },
  {
    title: 'Cool',
    text: 'Out of the heat and into a turning tray, so the roast stops where we want it. Then the beans rest for a week.',
    alt: 'Roasted beans turning under the metal arm of a cooling tray',
    small: cool640,
    large: cool1000,
    webp: coolWebp,
  },
  {
    title: 'Pour',
    text: 'Ground to order, then thirty seconds through the machine. Drink it while the crema holds.',
    alt: 'Espresso dripping from a chrome machine into two glass cups',
    small: pour640,
    large: pour1000,
    webp: pourWebp,
  },
]

// Keep in step with the .story-pinned media query in global.css.
const pinned = '(prefers-reduced-motion: no-preference) and (min-height: 30rem)'

export default function Story() {
  const ref = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  // Without GSAP the steps fall back to a plain list.
  const [failed, setFailed] = useState(false)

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
  }, [])

  useEffect(() => {
    if (!near) return
    let cancelled = false
    let revert = () => {}

    Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      .then(([{ gsap }, { ScrollTrigger }]) => {
        if (cancelled) return
        gsap.registerPlugin(ScrollTrigger)
        const media = gsap.matchMedia(ref.current!)
        revert = () => media.revert()

        media.add(pinned, () => {
          const items = gsap.utils.toArray<HTMLElement>('.story-step')
          const timeline = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom bottom', scrub: 0.4 },
          })
          const part = (i: number, name: string) => items[i].querySelector(`.story-${name}`)

          for (let i = 1; i < items.length; i++) {
            const at = i - 0.6
            // The mask and photo move in opposite directions, so the photo is uncovered from below.
            timeline
              .set(part(i, 'mask'), { opacity: 1 }, 0)
              .fromTo(part(i, 'mask'), { yPercent: 100 }, { yPercent: 0, duration: 0.6 }, at)
              .fromTo(part(i, 'photo'), { yPercent: -100 }, { yPercent: 0, duration: 0.6 }, at)
              .to(part(i - 1, 'text'), { opacity: 0, y: -24, duration: 0.25 }, at)
              .fromTo(part(i, 'text'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.25 }, at + 0.3)
          }
          timeline.fromTo('.story-progress', { scaleX: 0 }, { scaleX: 1, duration: items.length - 0.6 }, 0)
        })
      })
      .catch(() => {
        if (!cancelled) setFailed(true)
      })

    return () => {
      cancelled = true
      revert()
    }
  }, [near])

  return (
    <section ref={ref} id="story" aria-labelledby="story-title" className={`on-espresso relative ${failed ? '' : 'story-pinned'}`}>
      <div className="story-stage">
        <h2 id="story-title" className="story-title text-title">
          From bean to cup
        </h2>
        <ol className="story-steps">
          {steps.map(({ title, text, alt, small, large, webp }) => (
            <li key={title} className="story-step">
              <div className="story-frame">
                <div className="story-mask">
                  <picture>
                    <source type="image/avif" srcSet={`${small} 640w, ${large} 1000w`} sizes="(min-width: 64rem) 50vw, 100vw" />
                    <img
                      src={webp}
                      width={1000}
                      height={1250}
                      // Lazy loading alone would miss photos still hidden by the mask.
                      loading={near ? 'eager' : 'lazy'}
                      decoding="async"
                      alt={alt}
                      className="story-photo"
                    />
                  </picture>
                </div>
              </div>
              <div className="story-text">
                <h3 className="text-display">{title}</h3>
                <p className="mt-3 max-w-[38ch] text-lg">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="story-progress" aria-hidden="true" />
      </div>
    </section>
  )
}
