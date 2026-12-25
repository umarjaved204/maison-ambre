import { m, useReducedMotion, useSpring } from 'motion/react'
import { type ComponentType, type PointerEvent, useEffect, useRef, useState } from 'react'
import coffee640 from '../assets/images/menu-coffee-640.avif'
import coffee1000 from '../assets/images/menu-coffee-1000.avif'
import coffeeWebp from '../assets/images/menu-coffee-640.webp'
import bakery640 from '../assets/images/menu-bakery-640.avif'
import bakery1000 from '../assets/images/menu-bakery-1000.avif'
import bakeryWebp from '../assets/images/menu-bakery-640.webp'
import type MenuTabs from '../components/MenuTabs'
import { useNear } from '../hooks/useNear'

const categories = [
  {
    label: 'Coffee',
    photo: { small: coffee640, large: coffee1000, webp: coffeeWebp, crop: 'object-[50%_30%]', alt: 'Flat white with a leaf pattern in a glass, on a wooden table' },
    items: [
      { name: 'Espresso', text: 'The house roast, short and dark', price: 2.6 },
      { name: 'Cortado', text: 'Equal parts espresso and warm milk', price: 3.4 },
      { name: 'Flat white', text: 'Double espresso under thin, glossy milk', price: 3.9 },
      { name: 'Cappuccino', text: 'Deep foam, dusted with cocoa if you like', price: 3.8 },
      { name: 'Filter', text: 'One lighter roast, brewed by the cup', price: 4.2 },
      { name: 'Iced coffee', text: 'Brewed hot, chilled fast, poured over ice', price: 4.5 },
    ],
  },
  {
    label: 'Bakery',
    photo: { small: bakery640, large: bakery1000, webp: bakeryWebp, crop: 'object-[50%_75%]', alt: 'Glazed croissant on a white plate in warm afternoon light' },
    items: [
      { name: 'Almond croissant', text: 'Filled, baked twice, heavy with almonds', price: 4.4 },
      { name: 'Butter croissant', text: 'Crisp outside, soft in the middle', price: 2.9 },
      { name: 'Cinnamon bun', text: 'Rolled with butter, sugar and spice', price: 3.7 },
      { name: 'Sourdough toast', text: 'Two slices with salted butter and jam', price: 4.8 },
      { name: 'Morning loaf', text: 'A whole round sourdough to take home', price: 6.5 },
      { name: 'Orange cake', text: 'Made with olive oil, cut thick', price: 4.2 },
    ],
  },
]

type Category = (typeof categories)[number]

const euros = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })

function Photo({ small, large, webp, crop, alt }: Category['photo']) {
  const reduced = useReducedMotion()
  const rotateX = useSpring(0, { stiffness: 150, damping: 20 })
  const rotateY = useSpring(0, { stiffness: 150, damping: 20 })

  function tilt(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return
    const box = event.currentTarget.getBoundingClientRect()
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * 8)
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 8)
  }

  function rest() {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    // The pointer is read from the still wrapper, so the tilt can't move its own target.
    <div className="lg:h-full" onPointerMove={tilt} onPointerLeave={rest}>
      <m.div className="lg:h-full" style={{ rotateX, rotateY, transformPerspective: 900 }}>
        <picture>
          <source type="image/avif" srcSet={`${small} 640w, ${large} 1000w`} sizes="(min-width: 64rem) 30rem, 100vw" />
          <img
            src={webp}
            width={1000}
            height={1250}
            loading="lazy"
            decoding="async"
            alt={alt}
            className={`block aspect-[3/2] h-auto w-full object-cover ${crop} lg:aspect-auto lg:h-full`}
          />
        </picture>
      </m.div>
    </div>
  )
}

function Category({ photo, items }: Category) {
  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <Photo {...photo} />
      <ul>
        {items.map(({ name, text, price }) => (
          <li
            key={name}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6 border-t border-ink/25 py-4 last:border-b lg:py-5"
          >
            <h3 className="text-2xl">{name}</h3>
            <p className="text-lg font-semibold tabular-nums">{euros.format(price)}</p>
            <p className="col-start-1">{text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Menu() {
  const ref = useRef<HTMLElement>(null)
  const near = useNear(ref)
  const reduced = useReducedMotion()
  const [selected, setSelected] = useState(categories[0].label)
  const [Tabs, setTabs] = useState<ComponentType<Parameters<typeof MenuTabs>[0]> | null>(null)
  // Without the tabs, both categories show as plain lists.
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!near) return
    import('../components/MenuTabs').then(
      (module) => setTabs(() => module.default),
      () => setFailed(true),
    )
  }, [near])

  const current = categories.find(({ label }) => label === selected)!

  return (
    <section ref={ref} id="menu" aria-labelledby="menu-title" className="on-cream overflow-x-clip py-section">
      <div className="page">
        <h2 id="menu-title" className="text-title">
          Menu
        </h2>
        {failed ? (
          categories.map((category) => (
            <div key={category.label} className="mt-10">
              <p className="mb-6 text-lg font-semibold">{category.label}</p>
              <Category {...category} />
            </div>
          ))
        ) : (
          <>
            {/* Holds the tabs' height until they load. Pulled left so the labels line up with the heading. */}
            <div className="mt-4 mb-8 -ml-3 min-h-11">
              {Tabs && (
                <Tabs
                  labels={categories.map(({ label }) => label)}
                  value={selected}
                  onChange={setSelected}
                  panelId="menu-panel"
                />
              )}
            </div>
            <div id="menu-panel" {...(Tabs && { role: 'tabpanel', 'aria-label': selected, tabIndex: 0 })}>
              <m.div
                key={selected}
                // No fade on the first render, before the tabs exist.
                initial={Tabs && !reduced ? { opacity: 0, y: 12 } : false}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Category {...current} />
              </m.div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
