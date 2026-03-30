import styles from './Nav.module.css'

export default function Nav({ sessionId }) {
  const short = '#' + sessionId.substr(0, 12)
  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>Print<span>Flow</span></div>
      <div className={styles.session}>Session {short}</div>
    </nav>
  )
}
