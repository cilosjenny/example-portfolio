import { useEffect, useRef } from 'react'
import { DATA } from '../App.jsx'
import styles from '../styles/Contact.module.css'

export default function Contact() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('animate-fade-up')
      }),
      { threshold: 0.15 }
    )
    ref.current?.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="contato" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.labelWrap} data-reveal>
          <span className={styles.num}>04</span>
          <span className={styles.sectionLabel}>Contato</span>
        </div>

        <h2 className={styles.heading} data-reveal style={{ animationDelay: '0.1s' }}>
          Vamos <em>conversar?</em>
        </h2>

        <p className={styles.sub} data-reveal style={{ animationDelay: '0.2s' }}>
          Estou aberto a oportunidades, colaborações e projetos interessantes.
          Pode me mandar uma mensagem — respondo sempre.
        </p>

        <div className={styles.links} data-reveal style={{ animationDelay: '0.3s' }}>
          <a href={`mailto:${DATA.email}`} className={styles.emailLink}>
            <span>{DATA.email}</span>
            <svg width="16" height="16" viewBox="0 0 14 14" fill="none">
              <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </a>

          <div className={styles.social}>
            <a href={DATA.github} target="_blank" rel="noreferrer" className={styles.socialLink}>
              GitHub
            </a>
            <span className={styles.divider}>·</span>
            <a href={DATA.linkedin} target="_blank" rel="noreferrer" className={styles.socialLink}>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}