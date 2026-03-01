import { useState, useEffect } from 'react'
import styles from './Discussion.module.css'

export default function Discussion({ category, discussionSecs, onEnd, onHome }) {
  const [timeLeft, setTimeLeft] = useState(discussionSecs)

  useEffect(() => {
    if (timeLeft === 0) { onEnd(); return }
    const t = setTimeout(() => setTimeLeft(p => p - 1), 1000)
    return () => clearTimeout(t)
  }, [timeLeft, onEnd])

  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60
  const fraction = timeLeft / discussionSecs
  const urgent = fraction < 0.25

  return (
    <div className={styles.discussion}>
      <div className={styles.topBar}>
        <button className={styles.quitBtn} onClick={onHome}>← Home</button>
        <div className={styles.catBadge}>{category.emoji} {category.label}</div>
      </div>

      <div className={styles.timerSection}>
        <div className={`${styles.timerDisplay} ${urgent ? styles.urgent : ''}`}>
          {mins}:{String(secs).padStart(2, '0')}
        </div>
        <div className={styles.timerBar}>
          <div
            className={`${styles.timerFill} ${urgent ? styles.timerFillUrgent : ''}`}
            style={{ width: `${fraction * 100}%` }}
          />
        </div>
        <p className={styles.timerLabel}>discussion time remaining</p>
      </div>

      <div className={styles.instructions}>
        <div className={styles.tip}>💬 Ask each other questions about the category</div>
        <div className={styles.tip}>🤔 Give real-sounding answers — don't give it away</div>
        <div className={styles.tip}>🕵️ Figure out who doesn't know the word</div>
      </div>

      <button className={styles.endBtn} onClick={onEnd}>
        End Discussion & Vote
      </button>
    </div>
  )
}
