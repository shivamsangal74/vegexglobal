import { useEffect, useRef } from 'react'
const links = [
  { href: '#morning', label: 'This morning' },
  { href: '#trust', label: 'Trust' },
  { href: '#day', label: 'The day' },
  { href: '#supply', label: 'Supply' },
]

export default function Nav({ open, setOpen }) {
  const nav = useRef(null)

  useEffect(() => {
    const node = nav.current
    const onScroll = () => node.classList.toggle('is-solid', window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const lenis = window.__lenis
    if (!lenis) return
    if (open) lenis.stop()
    else lenis.start()
  }, [open])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <header className={`nav ${open ? 'is-open' : ''}`} ref={nav}>
        <a className="logo" href="#top" onClick={close}>
          <img src="/images/logo.jpg" alt="Vegex Import Export" />
        </a>
        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="btn nav-cta" href="#visit">
          Talk to us
        </a>
        <button
          className="nav-burger"
          type="button"
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
        </button>
      </header>
      <div className={`menu ${open ? 'is-open' : ''}`} inert={open ? undefined : true}>
        <nav aria-label="Mobile">
          {links.map((link) => (
            <a key={link.href} href={link.href} onClick={close}>
              {link.label}
            </a>
          ))}
          <a href="#visit" onClick={close}>
            Talk to us
          </a>
        </nav>
      </div>
    </>
  )
}

