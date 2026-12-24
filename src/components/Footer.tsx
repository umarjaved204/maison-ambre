export default function Footer() {
  return (
    <footer className="on-espresso">
      <div className="page flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-10">
        <p className="font-display text-2xl">Maison Ambré</p>
        <p>
          <strong>Demo project.</strong> This café is fictional.
        </p>
        <p>
          Hero photo, edited:{' '}
          <a
            href="https://commons.wikimedia.org/wiki/File:Roasted_coffee_beans_on_the_surface._01.jpg"
            className="underline underline-offset-4 hover:text-accent"
          >
            A S M Jobaer
          </a>
          ,{' '}
          <a href="https://creativecommons.org/licenses/by-sa/4.0/" className="underline underline-offset-4 hover:text-accent">
            CC BY-SA 4.0
          </a>
        </p>
      </div>
    </footer>
  )
}
