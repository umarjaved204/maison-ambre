import { NumberInput } from '@astryxdesign/core/NumberInput'
import { TextInput } from '@astryxdesign/core/TextInput'
import { type FormEvent, type InputHTMLAttributes, useId, useRef, useState } from 'react'
import AmbreTheme from './AmbreTheme'

type Props = { firstTable: string; lastTable: string }

const empty = { name: '', email: '', date: '', time: '', guests: 2 }
type Values = typeof empty
type Errors = Partial<Record<keyof Values, string>>

// The Swedish format is YYYY-MM-DD, in the visitor's own time zone.
const today = () => new Date().toLocaleDateString('sv-SE')

function validate({ name, email, date, time }: Values, { firstTable, lastTable }: Props): Errors {
  const errors: Errors = {}
  if (!name.trim()) errors.name = 'Enter your name'
  if (!/^\S+@\S+\.\S+$/.test(email.trim())) errors.email = 'Enter a full email address, like name@example.com'
  if (!date) errors.date = 'Choose a date'
  else if (date < today()) errors.date = 'Choose today or a later date'
  if (!time) errors.time = 'Choose a time'
  else if (time < firstTable || time > lastTable) errors.time = `Choose a time from ${firstTable} to ${lastTable}`
  else if (date === today() && new Date(`${date}T${time}`) < new Date()) errors.time = 'Choose a later time today'
  return errors
}

const button = 'min-h-12 bg-accent px-6 py-3 font-semibold text-surface transition-colors hover:bg-ink active:opacity-80'

/** Native date or time input, styled to match the Astryx fields. */
function NativeField({ label, error, ...input }: { label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId()
  return (
    <div className="grid content-start gap-1">
      <label htmlFor={id} className="font-medium text-(--color-text-secondary)">
        {label}
      </label>
      <input
        id={id}
        required
        aria-invalid={!!error}
        aria-describedby={error && `${id}-error`}
        className={`h-11 w-full min-w-0 border bg-surface px-2 -outline-offset-3 ${error ? 'border-(--color-border-error)' : 'border-accent'}`}
        {...input}
      />
      {error && (
        <p id={`${id}-error`} className="mt-1 bg-(--color-error-muted) px-2.5 py-2 text-sm text-(--color-text-error)">
          {error}
        </p>
      )}
    </div>
  )
}

/** Demo only: nothing is sent or stored. Lazy-loaded by src/sections/Visit.tsx. */
export default function ReserveForm(hours: Props) {
  const [values, setValues] = useState(empty)
  const [tried, setTried] = useState(false)
  const [sent, setSent] = useState(false)
  // The guests field keeps its last valid number, so its own error has to block the form.
  const [guestsRejected, setGuestsRejected] = useState(false)
  const guestsInput = useRef<HTMLInputElement>(null)

  const errors = tried ? validate(values, hours) : {}
  const set = (change: Partial<Values>) => setValues((old) => ({ ...old, ...change }))
  const status = (message?: string) => (message ? ({ type: 'error', message } as const) : undefined)

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setTried(true)
    const [first] = Object.keys(validate(values, hours))
    if (first) event.currentTarget.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus()
    else if (guestsRejected) guestsInput.current?.focus()
    else setSent(true)
  }

  if (sent) {
    const day = new Date(`${values.date}T${values.time}`).toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    })
    return (
      <div className="border-y border-ink/25 py-8">
        <h3 ref={(heading) => heading?.focus()} tabIndex={-1} className="text-3xl outline-none">
          Thank you, {values.name.trim()}
        </h3>
        <p className="mt-3 max-w-[44ch] text-lg">
          You picked a table for {values.guests} on {day} at {values.time}. This is a demo, so nothing was sent and no table
          is booked.
        </p>
        <button
          type="button"
          className={`${button} mt-6`}
          onClick={() => {
            setValues(empty)
            setTried(false)
            setSent(false)
          }}
        >
          Start again
        </button>
      </div>
    )
  }

  return (
    <AmbreTheme>
      <form noValidate onSubmit={submit} aria-labelledby="reserve-title" className="grid gap-5">
        <h3 id="reserve-title" className="text-3xl">
          Reserve a table
        </h3>
        <TextInput
          label="Name"
          htmlName="name"
          size="lg"
          autoComplete="name"
          value={values.name}
          onChange={(name) => set({ name })}
          status={status(errors.name)}
          statusVariant="detached"
        />
        <TextInput
          label="Email"
          htmlName="email"
          type="email"
          size="lg"
          autoComplete="email"
          value={values.email}
          onChange={(email) => set({ email })}
          status={status(errors.email)}
          statusVariant="detached"
        />
        <div className="grid gap-5 sm:grid-cols-3">
          <NativeField
            label="Date"
            name="date"
            type="date"
            min={today()}
            value={values.date}
            onChange={(event) => set({ date: event.target.value })}
            error={errors.date}
          />
          <NativeField
            label="Time"
            name="time"
            type="time"
            min={hours.firstTable}
            max={hours.lastTable}
            value={values.time}
            onChange={(event) => set({ time: event.target.value })}
            error={errors.time}
          />
          <NumberInput
            ref={guestsInput}
            label="Guests, up to 8"
            htmlName="guests"
            size="lg"
            min={1}
            max={8}
            isIntegerOnly
            hasNumberSteppers
            isWheelEnabled={false}
            value={values.guests}
            onChange={(guests) => set({ guests })}
            onEntryErrorChange={(error) => setGuestsRejected(!!error)}
            statusVariant="detached"
          />
        </div>
        <p>Every field is required. This is a demo, so the form doesn’t send or save anything.</p>
        <button type="submit" className={`${button} justify-self-start`}>
          Reserve
        </button>
      </form>
    </AmbreTheme>
  )
}
