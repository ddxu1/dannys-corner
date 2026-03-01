import { useState } from 'react'
import styles from './RoleReveal.module.css'

// phase: 'waiting' → tap to reveal
//        'showing' → see your role
//        'covered' → pass phone to next player

export default function RoleReveal({ playerCount, imposterIndex, word, category, onDone }) {
  const [currentPlayer, setCurrentPlayer] = useState(0)
  const [phase, setPhase] = useState('waiting')

  const isImposter = currentPlayer === imposterIndex
  const isLast = currentPlayer === playerCount - 1

  const handleReveal = () => setPhase('showing')

  const handleGotIt = () => {
    if (isLast) {
      onDone()
    } else {
      setPhase('covered')
    }
  }

  const handleReady = () => {
    setCurrentPlayer(p => p + 1)
    setPhase('waiting')
  }

  // ── Cover screen ──────────────────────────────────
  if (phase === 'covered') {
    return (
      <div className={styles.covered}>
        <div className={styles.coveredIcon}>🙈</div>
        <p className={styles.coveredTitle}>Pass the phone to</p>
        <p className={styles.coveredPlayer}>Player {currentPlayer + 2}</p>
        <button className={styles.readyBtn} onClick={handleReady}>
          I'm ready →
        </button>
      </div>
    )
  }

  // ── Waiting screen ────────────────────────────────
  if (phase === 'waiting') {
    return (
      <div className={styles.waiting}>
        <div className={styles.playerChip}>Player {currentPlayer + 1}</div>
        <p className={styles.waitingText}>Hold the phone close, then tap to reveal your secret role</p>
        <div className={styles.progress}>
          {Array.from({ length: playerCount }).map((_, i) => (
            <div key={i} className={`${styles.dot} ${i < currentPlayer ? styles.dotDone : i === currentPlayer ? styles.dotActive : ''}`} />
          ))}
        </div>
        <button className={styles.revealBtn} onClick={handleReveal}>
          👁 Reveal My Role
        </button>
      </div>
    )
  }

  // ── Role reveal ───────────────────────────────────
  return (
    <div className={`${styles.roleScreen} ${isImposter ? styles.imposterBg : styles.crewmateBg}`}>
      <div className={styles.roleCard}>
        {isImposter ? (
          <>
            <div className={styles.roleIcon}>🕵️</div>
            <div className={styles.roleTitle}>YOU'RE THE IMPOSTER</div>
            <div className={styles.roleDivider} />
            <div className={styles.hintLabel}>Your only hint:</div>
            <div className={styles.hintValue}>{category.emoji} {category.label}</div>
            <div className={styles.roleNote}>You don't know the word — ask smart questions and blend in!</div>
          </>
        ) : (
          <>
            <div className={styles.roleIcon}>🫂</div>
            <div className={styles.roleTitle}>CREWMATE</div>
            <div className={styles.roleDivider} />
            <div className={styles.hintLabel}>{category.emoji} {category.label}</div>
            <div className={styles.roleWord}>{word}</div>
            <div className={styles.roleNote}>Don't say it directly — help the group find the imposter!</div>
          </>
        )}
      </div>

      <button className={styles.gotItBtn} onClick={handleGotIt}>
        {isLast ? "Everyone\u2019s ready \u2014 Start Discussion \u2192" : `Got it, pass to Player ${currentPlayer + 2} \u2192`}
      </button>
    </div>
  )
}
