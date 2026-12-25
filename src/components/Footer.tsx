const link = 'inline-block py-1 underline underline-offset-4 hover:text-accent'

// Keep in step with CREDITS.md.
const photos = [
  {
    use: 'Hero',
    author: 'A S M Jobaer',
    page: 'https://commons.wikimedia.org/wiki/File:Roasted_coffee_beans_on_the_surface._01.jpg',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    use: 'Green',
    author: 'DeaPeaJay',
    page: 'https://commons.wikimedia.org/wiki/File:Green_Bean_Coffee.jpg',
    licence: 'CC BY-SA 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/2.0/',
  },
  {
    use: 'Roast',
    author: 'Vouliagmeni',
    page: 'https://commons.wikimedia.org/wiki/File:Coffee_roasting_machine,_The_Roastery,_Coaltown_Coffee,_Ammanford,_Wales.jpg',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    use: 'Cool',
    author: 'Jameswasswa',
    page: 'https://commons.wikimedia.org/wiki/File:Cooling_time_for_coffee.jpg',
    licence: 'CC BY-SA 4.0',
    licenceUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
  },
  {
    use: 'Pour',
    author: 'Shixart1985',
    page: 'https://commons.wikimedia.org/wiki/File:Espresso_coffee_pouring_from_retro_espresso_machine.jpg',
    licence: 'CC BY 2.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/2.0/',
  },
  {
    use: 'Coffee',
    author: 'phatonlaphat thongsriphong',
    page: 'https://stocksnap.io/photo/coffee-cup-CQQMILRZPU',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    use: 'Bakery',
    author: 'JESHOOTS.com',
    page: 'https://stocksnap.io/photo/croissant-pastry-3020ACDE09',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    use: 'Café wall',
    author: 'Afta Putta Gunawan',
    page: 'https://stocksnap.io/photo/decor-coffee-EIB873F1MT',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    use: 'Loaf',
    author: 'Matt Bango',
    page: 'https://stocksnap.io/photo/homemade-bread-BBKT99QQYN',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    use: 'Buns',
    author: 'Snufkin',
    page: 'https://stocksnap.io/photo/cinnamon-roll-Z60VG68WD0',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
  {
    use: 'Window seat',
    author: 'Kari Shea',
    page: 'https://stocksnap.io/photo/coffee-bean-XO4IJW5K20',
    licence: 'CC0',
    licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
  },
]

export default function Footer() {
  return (
    <footer className="on-espresso">
      <div className="page flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 py-10">
        <p className="font-display text-2xl">Maison Ambré</p>
        <p>
          <strong>Demo project.</strong> This café is fictional.
        </p>
        <details className="w-full">
          <summary className="w-fit cursor-pointer py-2.5 hover:text-accent">Photo credits</summary>
          <p className="mt-2">All photos were edited.</p>
          <ul className="flex flex-wrap gap-x-6">
            {photos.map(({ use, author, page, licence, licenceUrl }) => (
              <li key={page}>
                {use},{' '}
                <a href={page} className={link}>
                  {author}
                </a>
                ,{' '}
                <a href={licenceUrl} className={link}>
                  {licence}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  )
}
