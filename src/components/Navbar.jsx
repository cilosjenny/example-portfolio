import { useState, useEffect } from 'react'
import { DATA } from '../App.jsx'
import styles from '../styles/Navbar.module.css'

const links = [
  { label: 'Sobre', href: '#sobre' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contato', href: '#contato' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav}>
        <a href="#" className={styles.logo}>
          <span className={styles.logoSymbol}>//</span>
          {DATA.name.split(' ')[0]}
        </a>

        <ul className={`${styles.links} ${open ? styles.open : ''}`}>
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className={styles.link}>
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className={styles.burger}
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          <span className={open ? styles.xTop : ''}></span>
          <span className={open ? styles.xMid : ''}></span>
          <span className={open ? styles.xBot : ''}></span>
        </button>
      </nav>
    </header>
  )
}