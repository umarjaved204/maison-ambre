import { type ComponentType, useEffect, useRef, useState } from 'react'
import type ReserveForm from '../components/ReserveForm'
import { useNear } from '../hooks/useNear'

const tables = { firstTable: '08:00', lastTable: '21:00' }

const facts = [
  { label: 'Every day', value: '08:00 to 22:00' },
  { label: 'Last table', value: tables.lastTable },
  { label: 'Address', value: '12 Rue Ambrée', note: 'A made-up street, for a made-up café' },
]

export default function Visit() {
  const ref = useRef<HTMLElement>(null)
  const near = useNear(ref)
  const [Form, setForm] = useState<ComponentType<Parameters<typeof ReserveForm>[0]> | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!near) return
    import('../components/ReserveForm').then(
      (module) => setForm(() => module.default),
      () => setFailed(true),
    )
  }, [near])

  return (
    <section ref={ref} id="visit" aria-labelledby="visit-title" className="on-cream py-section">
      <div className="page grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <h2 id="visit-title" className="text-title">
            Visit
          </h2>
          <dl className="mt-8">
            {facts.map(({ label, value, note }) => (
              <div key={label} className="border-t border-ink/25 py-5 last:border-b">
                <dt>{label}</dt>
                <dd className="mt-1 font-display text-3xl">{value}</dd>
                {note && <dd className="mt-1">{note}</dd>}
              </div>
            ))}
          </dl>
        </div>
        {/* Holds the form's height until it loads. */}
        <div id="reserve" className={`scroll-mt-8 ${failed ? '' : 'min-h-[41rem] sm:min-h-[30rem]'}`}>
          {Form && <Form {...tables} />}
          {failed && (
            <div role="alert">
              <p className="text-lg">The reservation form didn’t load. Check your connection, then try again.</p>
              <button
                type="button"
                onClick={() => location.reload()}
                className="mt-5 min-h-12 bg-accent px-6 py-3 font-semibold text-surface transition-colors hover:bg-ink active:opacity-80"
              >
                Try again
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
