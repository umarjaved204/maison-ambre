import { useRef } from 'react'
import { useReducedMotion, useScroll, useTransform } from 'motion/react'
import * as m from 'motion/react-m'
import beans640 from '../assets/images/hero-beans-640.avif'
import beans960 from '../assets/images/hero-beans-960.avif'
import beans1440 from '../assets/images/hero-beans-1440.avif'
import beans1920 from '../assets/images/hero-beans-1920.avif'
import beans640Webp from '../assets/images/hero-beans-640.webp'
import beans960Webp from '../assets/images/hero-beans-960.webp'
import front from '../assets/images/hero-bean-front-240.avif'
import frontWebp from '../assets/images/hero-bean-front-240.webp'

const lines = ['Stay until', 'the light', 'turns amber']

// Keep the widths and sizes in step with the preload in index.html.
const sizes = '(min-width: 64rem) 56vw, 115vw'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // The back layer lags behind the scroll and the front bean runs ahead of it.
  const backY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const frontY = useTransform(scrollYProgress, [0, 1], ['0%', '-110%'])

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="on-espresso relative overflow-x-clip pt-8 lg:flex lg:min-h-[min(calc(100svh-5rem),60rem)] lg:items-center lg:py-12"
    >
      <div className="page relative z-10">
        <h1 id="hero-title" className="text-display">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-clip pb-[0.12em]">
              <m.span
                className="block"
                initial={{ y: '115%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}{' '}
              </m.span>
            </span>
          ))}
        </h1>
        <p className="mt-5 max-w-[30ch] text-lg">Beans roasted in the back room, espresso poured until sunset.</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <a
            href="#menu"
            className="bg-accent px-6 py-3 font-semibold text-surface transition-colors hover:bg-ink active:opacity-80"
          >
            See the menu
          </a>
          <a href="#visit" className="py-3 underline decoration-accent decoration-2 underline-offset-8 hover:text-accent active:opacity-70">
            Plan a visit
          </a>
        </div>
      </div>

      <m.div
        style={{ y: reduced ? 0 : backY }}
        className="relative mt-4 w-[115%] lg:absolute lg:right-0 lg:mt-0 lg:w-[56vw] lg:max-w-[72rem]"
      >
        <picture>
          <source
            type="image/avif"
            srcSet={`${beans640} 640w, ${beans960} 960w, ${beans1440} 1440w, ${beans1920} 1920w`}
            sizes={sizes}
          />
          <img
            src={beans960Webp}
            srcSet={`${beans640Webp} 640w, ${beans960Webp} 960w`}
            sizes={sizes}
            width={1920}
            height={1425}
            fetchPriority="high"
            alt="Roasted coffee beans scattered in warm, low light"
            className="block h-auto w-full"
          />
        </picture>
      </m.div>

      <m.div
        style={{ y: reduced ? 0 : frontY }}
        className="pointer-events-none absolute z-[5] -right-8 -bottom-10 w-32 lg:right-[4vw] lg:-bottom-16 lg:w-56"
      >
        <picture>
          <source type="image/avif" srcSet={front} />
          <img src={frontWebp} width={240} height={276} alt="" className="block h-auto w-full" />
        </picture>
      </m.div>
    </section>
  )
}
