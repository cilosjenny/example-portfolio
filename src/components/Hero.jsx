import { DATA } from '../App'
import styles from '../styles/Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.grain} />
      <div className={styles.grid} />

      <div className={styles.inner}>
        <p className={`${styles.label} animate-fade-up`} style={{ animationDelay: '0.1s' }}>
          <span className={styles.dot} /> {DATA.location} — disponível para projetos
        </p>

        <h1 className={`${styles.heading} animate-fade-up`} style={{ animationDelay: '0.25s' }}>
          <span className={styles.headingLight}>Olá, eu sou</span>
          <br />
          <em>{DATA.name}</em>
        </h1>

        <p className={`${styles.tagline} animate-fade-up`} style={{ animationDelay: '0.4s' }}>
          {DATA.tagline}
        </p>

        <div className={`${styles.cta} animate-fade-up`} style={{ animationDelay: '0.55s' }}>
          <a href="#projetos" className={styles.btnPrimary}>Ver projetos</a>
          <a href="#contato" className={styles.btnSecondary}>Entrar em contato</a>
        </div>

        <div className={`${styles.scroll} animate-fade-in`} style={{ animationDelay: '1.2s' }}>
          <span className={styles.scrollLine} />
          <span className={styles.scrollLabel}>scroll</span>
        </div>
      </div>

      <div className={`${styles.roleTag} animate-fade-in`} style={{ animationDelay: '0.8s' }}>
        <span>{DATA.role}</span>
      </div>
    </section>
  )
}