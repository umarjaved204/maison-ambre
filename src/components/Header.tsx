const links = [
  { href: '#story', label: 'Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#visit', label: 'Visit' },
]

export default function Header() {
  return (
    <header className="on-espresso">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-cream focus:px-4 focus:py-3 focus:text-espresso"
      >
        Skip to content
      </a>
      <div className="page flex flex-wrap items-center justify-between gap-x-2 py-4 sm:gap-x-8">
        <a href="#top" className="py-2 font-display text-2xl">
          Maison Ambré
        </a>
        {/* On phones the links take the second row, below the wordmark and button. */}
        <nav aria-label="Main" className="order-last w-full md:order-none md:ml-auto md:w-auto">
          <ul className="-mx-3 flex">
            {links.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="block px-3 py-2.5 underline-offset-8 hover:text-accent hover:underline active:opacity-70">
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="#reserve"
          className="border border-accent px-2.5 py-2.5 font-semibold transition-colors hover:bg-accent hover:text-surface active:opacity-80 sm:px-4"
        >
          Reserve a table
        </a>
      </div>
    </header>
  )
}
