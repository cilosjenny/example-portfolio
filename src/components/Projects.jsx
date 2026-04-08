import { useEffect, useRef } from 'react'
import { DATA } from '../App.jsx'
import styles from '../styles/Projects.module.css'

export default function Projects() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) e.target.classList.add('animate-fade-up')
      }),
      { threshold: 0.1 }
    )
    ref.current?.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projetos" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.labelWrap} data-reveal>
          <span className={styles.num}>02</span>
          <span className={styles.sectionLabel}>Projetos</span>
        </div>

        <h2 className={styles.heading} data-reveal style={{ animationDelay: '0.1s' }}>
          O que eu <em>construí</em>
        </h2>

        <div className={styles.list}>
          {DATA.projects.map((p, i) => (
            <article
              key={p.id}
              className={styles.card}
              data-reveal
              style={{ animationDelay: `${0.15 + i * 0.1}s` }}
            >
              <div className={styles.cardHead}>
                <span className={styles.cardYear}>{p.year}</span>
                <div className={styles.cardLinks}>
                  {p.repo !== '#' && (
                    <a href={p.repo} target="_blank" rel="noreferrer" className={styles.cardLink} title="Repositório">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/>
                      </svg>
                    </a>
                  )}
                  {p.link !== '#' && (
                    <a href={p.link} target="_blank" rel="noreferrer" className={styles.cardLink} title="Demo">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardDesc}>{p.description}</p>

              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}