import { useEffect, useRef } from 'react'
import { DATA } from '../App.jsx'
import styles from '../styles/Skills.module.css'

export default function Skills() {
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
    <section id="skills" className={styles.section} ref={ref}>
      <div className={styles.inner}>
        <div className={styles.labelWrap} data-reveal>
          <span className={styles.num}>03</span>
          <span className={styles.sectionLabel}>Skills</span>
        </div>

        <h2 className={styles.heading} data-reveal style={{ animationDelay: '0.1s' }}>
          Minha <em>stack</em>
        </h2>

        <div className={styles.grid}>
          {Object.entries(DATA.skills).map(([category, items], i) => (
            <div
              key={category}
              className={styles.group}
              data-reveal
              style={{ animationDelay: `${0.15 + i * 0.08}s` }}
            >
              <h3 className={styles.category}>{category}</h3>
              <ul className={styles.list}>
                {items.map((item) => (
                  <li key={item} className={styles.item}>
                    <span className={styles.bullet} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}