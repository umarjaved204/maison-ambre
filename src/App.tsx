import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import Footer from './components/Footer'
import Header from './components/Header'
import Gallery from './sections/Gallery'
import Hero from './sections/Hero'
import Menu from './sections/Menu'
import Story from './sections/Story'
import Visit from './sections/Visit'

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
            <Gallery />
            <Visit />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
