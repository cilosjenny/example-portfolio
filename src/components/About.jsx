import { useEffect, useRef } from 'react'
import { DATA } from '../App'
import styles from '../styles/About.module.css'

export default function About() {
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
    <section id="sobre" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.labelWrap} data-reveal style={{ animationDelay: '0.05s' }}>
          <span className={styles.num}>01</span>
          <span className={styles.sectionLabel}>Sobre mim</span>
        </div>

        <div className={styles.grid}>
          <div className={styles.textCol}>
            <h2 className={styles.heading} data-reveal style={{ animationDelay: '0.15s' }}>
              Desenvolvedor,<br /><em>criador,</em><br />eterno aprendiz.
            </h2>
            <p className={styles.body} data-reveal style={{ animationDelay: '0.25s' }}>
              {DATA.about}
            </p>
            <a
              href={DATA.github}
              target="_blank"
              rel="noreferrer"
              className={styles.githubLink}
              data-reveal
              style={{ animationDelay: '0.35s' }}
            >
              <span>Ver GitHub</span>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
          </div>

          <div className={styles.statsCol} data-reveal style={{ animationDelay: '0.3s' }}>
            {[
              { num: Object.values(DATA.skills).flat().length + '+', label: 'tecnologias' },
              { num: DATA.projects.length + '+', label: 'projetos' },
              { num: '∞', label: 'cafés' },
            ].map((s) => (
              <div key={s.label} className={styles.stat}>
                <span className={styles.statNum}>{s.num}</span>
                <span className={styles.statLabel}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}