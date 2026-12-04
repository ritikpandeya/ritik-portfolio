import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navItems, personal } from '../data/portfolio.js'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('keydown', onKey) }
  }, [])

  // Highlights the nav link of the section currently in view.
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => e.isIntersecting && setActive('#' + e.target.id))
    }, { rootMargin: '-35% 0px -60% 0px' })
    navItems.forEach((n) => { const el = document.querySelector(n.href); el && io.observe(el) })
    const top = document.getElementById('top')
    const io2 = new IntersectionObserver(([e]) => e.isIntersecting && setActive(''), { rootMargin: '-35% 0px -60% 0px' })
    top && io2.observe(top)
    return () => { io.disconnect(); io2.disconnect() }
  }, [])

  useEffect(() => { document.body.classList.toggle('no-scroll', open) }, [open])

  return (
    <header className={`nav${scrolled ? ' nav--scrolled' : ''}${open ? ' nav--open' : ''}`}>
      <div className="container nav__inner">
        <a className="nav__logo" href="#top" onClick={() => setOpen(false)}>{personal.name}</a>
        <button className="nav__toggle" aria-expanded={open} aria-controls="nav-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav id="nav-menu" className={`nav__menu${open ? ' is-open' : ''}`} aria-label="Primary">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}><a href={item.href} className={active === item.href ? 'is-active' : undefined} aria-current={active === item.href ? 'true' : undefined} onClick={() => setOpen(false)}>{item.label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}
