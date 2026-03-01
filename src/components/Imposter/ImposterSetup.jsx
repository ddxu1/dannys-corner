import { IMPOSTER_CATEGORIES } from '../../data/imposterCategories.js'
import styles from './ImposterSetup.module.css'

const DISCUSSION_OPTIONS = [
  { label: '1 min', value: 60 },
  { label: '3 min', value: 180 },
  { label: '5 min', value: 300 },
  { label: '10 min', value: 600 },
]

export default function ImposterSetup({ catId, onCatChange, playerCount, onPlayerCount, discussionSecs, onDiscussionSecs, onStart, onBack }) {
  return (
    <div className={styles.setup}>
      <div className={styles.topBar}>
        <button className={styles.backBtn} onClick={onBack}>← Home</button>
        <h2 className={styles.heading}>Imposter</h2>
      </div>

      <section className={styles.section}>
        <h3 className={styles.sectionLabel}>Category</h3>
        <div className={styles.catGrid}>
          {IMPOSTER_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              className={`${styles.catBtn} ${catId === cat.id ? styles.catSelected : ''}`}
              onClick={() => onCatChange(cat.id)}
            >
              <span className={styles.catEmoji}>{cat.emoji}</span>
              <span className={styles.catLabel}>{cat.label}</span>
            </button>
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionLabel}>Players</h3>
        <div className={styles.stepper}>
          <button
            className={styles.stepBtn}
            onClick={() => onPlayerCount(Math.max(3, playerCount - 1))}
          >−</button>
          <span className={styles.stepVal}>{playerCount}</span>
          <button
            className={styles.stepBtn}
            onClick={() => onPlayerCount(Math.min(10, playerCount + 1))}
          >+</button>
          <span className={styles.stepHint}>players (min 3)</span>
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionLabel}>Discussion Time</h3>
        <div className={styles.chips}>
          {DISCUSSION_OPTIONS.map(opt => (
            <button
              key={opt.value}
              className={`${styles.chip} ${discussionSecs === opt.value ? styles.chipSelected : ''}`}
              onClick={() => onDiscussionSecs(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <button className={styles.startBtn} onClick={onStart}>
        Deal Roles!
      </button>
    </div>
  )
}
