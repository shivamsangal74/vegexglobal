import { useEffect } from 'react'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useSmoothScroll(enabled) {
  useEffect(() => {
    if (!enabled) return

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      anchors: { offset: -84 },
    })

    const progress = document.getElementById('scroll-progress')

    lenis.on('scroll', (instance) => {
      ScrollTrigger.update()
      if (progress) progress.style.transform = `scaleX(${instance.progress})`
    })

    const tick = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    window.__lenis = lenis

    const refresh = () => ScrollTrigger.refresh()
    window.addEventListener('load', refresh)
    requestAnimationFrame(refresh)

    return () => {
      window.removeEventListener('load', refresh)
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete window.__lenis
    }
  }, [enabled])
}
