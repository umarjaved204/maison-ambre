import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './sections/Hero'
import Menu from './sections/Menu'
import Story from './sections/Story'

// Placeholder shells: each one is replaced by its real section in phases 4 and 5.
const shells = [
  { id: 'gallery', title: 'Gallery', surface: 'on-cream' },
  { id: 'visit', title: 'Visit', surface: 'on-cream' },
]

export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div id="top">
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            <Hero />
            <Story />
            <Menu />
            {shells.map(({ id, title, surface }) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`} className={`${surface} py-section`}>
                <div className="page">
                  <h2 id={`${id}-title`} className="text-title">
                    {title}
                  </h2>
                </div>
              </section>
            ))}
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
