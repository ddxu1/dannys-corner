import styles from './ImposterResults.module.css'

export default function ImposterResults({ imposterIndex, word, category, onPlayAgain, onHome }) {
  return (
    <div className={styles.results}>
      <div className={styles.revealCard}>
        <p className={styles.revealLabel}>The Imposter was</p>
        <div className={styles.playerNum}>Player {imposterIndex + 1}</div>
        <div className={styles.spyIcon}>🕵️</div>
      </div>

      <div className={styles.wordCard}>
        <p className={styles.wordLabel}>The word was</p>
        <div className={styles.word}>{word}</div>
        <div className={styles.catBadge}>{category.emoji} {category.label}</div>
      </div>

      <div className={styles.actions}>
        <button className={styles.playAgainBtn} onClick={onPlayAgain}>
          Play Again
        </button>
        <button className={styles.homeBtn} onClick={onHome}>
          Home
        </button>
      </div>
    </div>
  )
}
