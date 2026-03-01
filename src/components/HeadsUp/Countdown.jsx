import { useState, useEffect } from 'react'
import styles from './Countdown.module.css'

const STEPS = ['3', '2', '1', 'GO!']

export default function Countdown({ onDone }) {
  const [step, setStep] = useState(0)
  const [animKey, setAnimKey] = useState(0)

  useEffect(() => {
    if (step >= STEPS.length) {
      onDone()
      return
    }
    const delay = step === STEPS.length - 1 ? 700 : 800
    const t = setTimeout(() => {
      setStep(s => s + 1)
      setAnimKey(k => k + 1)
    }, delay)
    return () => clearTimeout(t)
  }, [step, onDone])

  if (step >= STEPS.length) return null

  const isGo = step === STEPS.length - 1

  return (
    <div className={styles.overlay}>
      <span
        key={animKey}
        className={`${styles.number} ${isGo ? styles.go : ''}`}
      >
        {STEPS[step]}
      </span>
    </div>
  )
}
