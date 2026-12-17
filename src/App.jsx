import { useLayoutEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Ribbon from './components/Ribbon'
import Trust from './components/Trust'
import Morning from './components/Morning'
import Day from './components/Day'
import Supply from './components/Supply'
import Notes from './components/Notes'
import Visit from './components/Visit'
import About from './components/About'
import Footer from './components/Footer'
import { useSmoothScroll } from './smooth'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const about = window.location.pathname.replace(/\/$/, '') === '/about'
  useSmoothScroll(true)

  useLayoutEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-rise]').forEach((el) => {
        gsap.from(el, {
          y: 28,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
        })
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <>
      <a className="skip" href="#top">
        Skip to content
      </a>
      <div className="scroll-progress" id="scroll-progress" aria-hidden="true" />
      <Nav open={menuOpen} setOpen={setMenuOpen} />
      <main>
        {about ? (
          <About />
        ) : (
          <>
            <Hero />
            <Ribbon />
            <Trust />
            <Morning />
            <Day />
            <Supply />
            <Notes />
            <Visit />
          </>
        )}
      </main>
      <Footer />
    </>
  )
}
