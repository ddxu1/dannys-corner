import styles from './Header.module.css'

export default function Header({ onHome }) {
  return (
    <header className={styles.header}>
      <button className={styles.logo} onClick={onHome} aria-label="Go to home">
        Danny's Corner
      </button>
    </header>
  )
}
