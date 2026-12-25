import { m } from 'motion/react'
import { useRef } from 'react'
import wall640 from '../assets/images/gallery-wall-640.avif'
import wall1600 from '../assets/images/gallery-wall-1600.avif'
import wallWebp from '../assets/images/gallery-wall-640.webp'
import loaf640 from '../assets/images/gallery-loaf-640.avif'
import loaf960 from '../assets/images/gallery-loaf-960.avif'
import loafWebp from '../assets/images/gallery-loaf-640.webp'
import buns640 from '../assets/images/gallery-buns-640.avif'
import buns1200 from '../assets/images/gallery-buns-1200.avif'
import bunsWebp from '../assets/images/gallery-buns-640.webp'
import window640 from '../assets/images/gallery-window-640.avif'
import window1600 from '../assets/images/gallery-window-1600.avif'
import windowWebp from '../assets/images/gallery-window-640.webp'
import { useNear } from '../hooks/useNear'

// In each row the wide photo sets the height and its neighbour fills it.
const photos = [
  {
    caption: 'The back wall, once the lamps are on',
    alt: 'Café wall with lit shelves of cups, plants and framed photos',
    srcSet: `${wall640} 640w, ${wall1600} 1600w`,
    sizes: '(min-width: 80rem) 50rem, (min-width: 48rem) 60vw, 100vw',
    webp: wallWebp,
    span: 'md:col-span-8',
    frame: 'aspect-[3/2]',
  },
  {
    caption: 'The morning loaf',
    alt: 'Two hands holding a round, floured loaf',
    srcSet: `${loaf640} 640w, ${loaf960} 960w`,
    sizes: '(min-width: 80rem) 25rem, (min-width: 48rem) 30vw, 100vw',
    webp: loafWebp,
    span: 'md:col-span-4',
    frame: 'aspect-[4/5] md:aspect-auto md:flex-1',
  },
  {
    caption: 'Buns, before the plate empties',
    alt: 'Plate of cinnamon buns on a wooden table in soft light',
    srcSet: `${buns640} 640w, ${buns1200} 1200w`,
    sizes: '(min-width: 80rem) 31rem, (min-width: 48rem) 40vw, 100vw',
    webp: bunsWebp,
    span: 'md:col-span-5',
    frame: 'aspect-[3/2] md:aspect-auto md:flex-1',
  },
  {
    caption: 'The window seat, in the rain',
    alt: 'Cup of coffee on a wooden counter beside a rainy window',
    srcSet: `${window640} 640w, ${window1600} 1600w`,
    sizes: '(min-width: 80rem) 43rem, (min-width: 48rem) 55vw, 100vw',
    webp: windowWebp,
    span: 'md:col-span-7',
    frame: 'aspect-video',
  },
]

const transition = { duration: 0.9, ease: [0.22, 1, 0.36, 1] } as const
// The mask and photo move in opposite directions, so the photo is uncovered from below.
const mask = { hidden: { y: '100%' }, shown: { y: 0, transition } }
const photo = { hidden: { y: '-100%' }, shown: { y: 0, transition } }

export default function Gallery() {
  const ref = useRef<HTMLElement>(null)
  const near = useNear(ref)

  return (
    <section ref={ref} id="gallery" aria-labelledby="gallery-title" className="on-espresso py-section">
      <div className="page">
        <h2 id="gallery-title" className="text-title">
          Gallery
        </h2>
        <div className="mt-10 grid gap-x-6 gap-y-8 md:grid-cols-12">
          {photos.map(({ caption, alt, srcSet, sizes, webp, span, frame }) => (
            <figure key={caption} className={`flex flex-col ${span}`}>
              <m.div
                className={`relative overflow-clip ${frame}`}
                initial="hidden"
                whileInView="shown"
                viewport={{ once: true, amount: 0.25 }}
              >
                {/* Reduced motion is CSS here: the prerendered page can't know the setting. */}
                <m.div variants={mask} className="absolute inset-0 overflow-clip motion-reduce:transform-none!">
                  <m.picture variants={photo} className="block size-full motion-reduce:transform-none!">
                    <source type="image/avif" srcSet={srcSet} sizes={sizes} />
                    <img
                      src={webp}
                      // Lazy loading alone would miss photos still hidden by the mask.
                      loading={near ? 'eager' : 'lazy'}
                      decoding="async"
                      alt={alt}
                      className="size-full object-cover"
                    />
                  </m.picture>
                </m.div>
              </m.div>
              <figcaption className="mt-3">{caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
