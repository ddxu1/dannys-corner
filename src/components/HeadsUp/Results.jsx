import styles from './Results.module.css'

function getTrophy(score, total) {
  if (total === 0) return '😅'
  const pct = score / total
  if (pct === 1) return '🏆'
  if (pct >= 0.75) return '🥇'
  if (pct >= 0.5) return '🥈'
  if (pct >= 0.25) return '🥉'
  return '💪'
}

export default function Results({ score, log, onPlayAgain, onHome }) {
  const total = log.length
  const trophy = getTrophy(score, total)

  return (
    <div className={styles.results}>
      <div className={styles.scoreSection}>
        <div className={styles.trophy}>{trophy}</div>
        <div className={styles.scoreNum}>{score}</div>
        <div className={styles.scoreLabel}>
          out of {total} word{total !== 1 ? 's' : ''}
        </div>
      </div>

      <div className={styles.logSection}>
        <h3 className={styles.logHeading}>Word Recap</h3>
        <ul className={styles.logList}>
          {log.map((entry, i) => (
            <li key={i} className={`${styles.logItem} ${entry.result === 'correct' ? styles.correct : styles.pass}`}>
              <span className={styles.logIcon}>{entry.result === 'correct' ? '✅' : '❌'}</span>
              <span className={styles.logWord}>{entry.word}</span>
              <span className={styles.logCat}>{entry.categoryEmoji} {entry.category}</span>
            </li>
          ))}
        </ul>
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
