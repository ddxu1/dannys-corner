import { CATEGORIES } from '../../data/categories.js'
import styles from './Setup.module.css'

const TIMER_OPTIONS = [
  { label: '30s', value: 30 },
  { label: '60s', value: 60 },
  { label: '90s', value: 90 },
  { label: '2 min', value: 120 },
]

export default function Setup({ selectedCats, onToggleCat, timerSecs, onSetTimer, onStart, onBack }) {
  return (
    <div className={styles.setup}>
      <div className={styles.topBar}>
        <button className={styles.backBtn} onClick={onBack}>← Home</button>
        <h2 className={styles.heading}>Heads Up!</h2>
      </div>

      <section className={styles.section}>
        <h3 className={styles.sectionLabel}>Pick Categories</h3>
        <div className={styles.catGrid}>
          {CATEGORIES.map(cat => {
            const selected = selectedCats.includes(cat.id)
            return (
              <button
                key={cat.id}
                className={`${styles.catCard} ${selected ? styles.catSelected : ''}`}
                style={{ '--cat-color': cat.color }}
                onClick={() => onToggleCat(cat.id)}
              >
                <span className={styles.catEmoji}>{cat.emoji}</span>
                <span className={styles.catLabel}>{cat.label}</span>
                {selected && <span className={styles.checkmark}>✓</span>}
              </button>
            )
          })}
        </div>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionLabel}>Timer</h3>
        <div className={styles.timerChips}>
          {TIMER_OPTIONS.map(opt => (
            <button
              key={opt.value}
              className={`${styles.timerChip} ${timerSecs === opt.value ? styles.timerSelected : ''}`}
              onClick={() => onSetTimer(opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <button className={styles.startBtn} onClick={onStart}>
        Start Game!
      </button>
    </div>
  )
}
