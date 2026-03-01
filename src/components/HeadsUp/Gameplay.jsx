import { useState, useEffect, useRef, useCallback } from 'react'
import styles from './Gameplay.module.css'

const RADIUS = 36
const CIRCUMFERENCE = 2 * Math.PI * RADIUS
const SIZE = 84
const CENTER = SIZE / 2
const STROKE = 6

function getTimerColor(fraction) {
  if (fraction > 0.5) return '#00b894'
  if (fraction > 0.25) return '#fdcb6e'
  return '#e17055'
}

export default function Gameplay({ card, score, timerSecs, onCorrect, onPass, onTimeUp, onHome }) {
  const [timeLeft, setTimeLeft] = useState(timerSecs)
  const [flash, setFlash] = useState(null) // 'pass' | 'correct'
  const [isPortrait, setIsPortrait] = useState(
    () => window.matchMedia('(orientation: portrait)').matches
  )
  const doneRef = useRef(false)

  // Try to lock landscape on supported browsers (Android Chrome, etc.)
  useEffect(() => {
    screen.orientation?.lock?.('landscape').catch(() => {})
    return () => { try { screen.orientation?.unlock() } catch (_) {} }
  }, [])

  // Track orientation so we can show rotate prompt on portrait
  useEffect(() => {
    const mq = window.matchMedia('(orientation: portrait)')
    const handler = (e) => setIsPortrait(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Countdown — only ticks when landscape
  useEffect(() => {
    if (isPortrait) return
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval)
          if (!doneRef.current) { doneRef.current = true; onTimeUp() }
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => clearInterval(interval)
  }, [onTimeUp, isPortrait])

  const handleCorrect = useCallback(() => {
    if (flash) return
    navigator.vibrate?.(60)
    setFlash('correct')
    setTimeout(() => { setFlash(null); onCorrect() }, 200)
  }, [flash, onCorrect])

  const handlePass = useCallback(() => {
    if (flash) return
    navigator.vibrate?.(30)
    setFlash('pass')
    setTimeout(() => { setFlash(null); onPass() }, 200)
  }, [flash, onPass])

  // Device orientation tilt — left = pass, right = correct
  useEffect(() => {
    const THRESHOLD = 32
    let cooldown = false
    const handleOrientation = (e) => {
      if (cooldown || !e.gamma) return
      if (e.gamma < -THRESHOLD) {
        cooldown = true; handlePass()
        setTimeout(() => { cooldown = false }, 600)
      } else if (e.gamma > THRESHOLD) {
        cooldown = true; handleCorrect()
        setTimeout(() => { cooldown = false }, 600)
      }
    }
    if (typeof DeviceOrientationEvent !== 'undefined' &&
        typeof DeviceOrientationEvent.requestPermission !== 'function') {
      window.addEventListener('deviceorientation', handleOrientation)
      return () => window.removeEventListener('deviceorientation', handleOrientation)
    }
  }, [handlePass, handleCorrect])

  // ── Portrait "rotate" prompt ──────────────────────
  if (isPortrait) {
    return (
      <div className={styles.rotatePrompt}>
        <div className={styles.rotateIcon}>📱</div>
        <p className={styles.rotateText}>Rotate your phone sideways to play!</p>
        <button className={styles.quitBtnPrompt} onClick={onHome}>✕ Quit</button>
      </div>
    )
  }

  const fraction = timeLeft / timerSecs
  const strokeDashoffset = CIRCUMFERENCE * (1 - fraction)
  const timerColor = getTimerColor(fraction)

  return (
    <div className={styles.gameplay}>
      {/* Full-screen tap zones */}
      <button
        className={`${styles.zone} ${styles.passZone} ${flash === 'pass' ? styles.passFlash : ''}`}
        onPointerDown={handlePass}
        aria-label="Pass"
      >
        <span className={styles.zoneArrow}>←</span>
        <span className={styles.zoneLabel}>PASS</span>
      </button>
      <button
        className={`${styles.zone} ${styles.correctZone} ${flash === 'correct' ? styles.correctFlash : ''}`}
        onPointerDown={handleCorrect}
        aria-label="Got it"
      >
        <span className={styles.zoneArrow}>→</span>
        <span className={styles.zoneLabel}>GOT IT</span>
      </button>

      {/* Center overlay — pointer-events none so taps reach the zones */}
      <div className={styles.overlay} style={{ pointerEvents: 'none' }}>
        <button className={styles.quitBtn} style={{ pointerEvents: 'auto' }} onClick={onHome}>
          ✕
        </button>

        {/* Timer + word + score stacked vertically in center */}
        <div className={styles.timerWrap}>
          <svg width={SIZE} height={SIZE}>
            <circle cx={CENTER} cy={CENTER} r={RADIUS}
              fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={STROKE} />
            <circle cx={CENTER} cy={CENTER} r={RADIUS}
              fill="none"
              stroke={timerColor}
              strokeWidth={STROKE}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              transform={`rotate(-90 ${CENTER} ${CENTER})`}
              style={{ transition: 'stroke-dashoffset 0.9s linear, stroke 0.5s ease' }}
            />
          </svg>
          <div className={styles.timerLabel} style={{ color: timerColor }}>{timeLeft}</div>
        </div>

        <div className={styles.wordCard}>
          <span className={styles.categoryBadge}>{card.categoryEmoji} {card.category}</span>
          <span className={styles.word}>{card.word}</span>
        </div>

        <div className={styles.scoreBadge}>
          {score} {score === 1 ? 'point' : 'points'}
        </div>
      </div>
    </div>
  )
}
