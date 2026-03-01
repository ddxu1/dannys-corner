import styles from './Home.module.css'

export default function Home({ onPlayHeadsUp, onPlayImposter }) {
  return (
    <div className={styles.home}>
      <div className={styles.hero}>
        <h1 className={styles.title}>Danny's Corner</h1>
        <p className={styles.subtitle}>Your personal game room. Pick a game and play!</p>
      </div>
      <div className={styles.gamesGrid}>
        <button className={styles.gameCard} onClick={onPlayHeadsUp}>
          <span className={styles.gameEmoji}>🙌</span>
          <span className={styles.gameName}>Heads Up!</span>
          <span className={styles.gameDesc}>Guess the word on your forehead before time runs out</span>
          <span className={styles.playBtn}>Play Now</span>
        </button>
        <button className={`${styles.gameCard} ${styles.imposterCard}`} onClick={onPlayImposter}>
          <span className={styles.gameEmoji}>🕵️</span>
          <span className={styles.gameName}>Imposter</span>
          <span className={styles.gameDesc}>One player doesn't know the word — can they blend in without getting caught?</span>
          <span className={`${styles.playBtn} ${styles.imposterBtn}`}>Play Now</span>
        </button>
        <div className={`${styles.gameCard} ${styles.comingSoon}`}>
          <span className={styles.gameEmoji}>🎯</span>
          <span className={styles.gameName}>More soon...</span>
          <span className={styles.gameDesc}>New games are on the way</span>
          <span className={styles.comingSoonBadge}>Coming Soon</span>
        </div>
      </div>
    </div>
  )
}
