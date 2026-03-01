import { useState, useCallback } from 'react'
import Header from './components/Header/Header.jsx'
import Home from './components/Home/Home.jsx'
import Setup from './components/HeadsUp/Setup.jsx'
import Countdown from './components/HeadsUp/Countdown.jsx'
import Gameplay from './components/HeadsUp/Gameplay.jsx'
import Results from './components/HeadsUp/Results.jsx'
import ImposterSetup from './components/Imposter/ImposterSetup.jsx'
import RoleReveal from './components/Imposter/RoleReveal.jsx'
import Discussion from './components/Imposter/Discussion.jsx'
import ImposterResults from './components/Imposter/ImposterResults.jsx'
import { CATEGORIES } from './data/categories.js'
import { IMPOSTER_CATEGORIES } from './data/imposterCategories.js'
import styles from './App.module.css'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function buildDeck(selectedCategoryIds) {
  const cards = []
  for (const cat of CATEGORIES) {
    if (selectedCategoryIds.includes(cat.id)) {
      for (const word of cat.words) {
        cards.push({ word, category: cat.label, categoryEmoji: cat.emoji })
      }
    }
  }
  return shuffle(cards)
}

export default function App() {
  const [screen, setScreen] = useState('home')

  // ── Heads Up state ─────────────────────────────────
  const [timerSecs, setTimerSecs] = useState(60)
  const [selectedCats, setSelectedCats] = useState(['animals', 'movies', 'food'])
  const [deck, setDeck] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [log, setLog] = useState([])

  // ── Imposter state ─────────────────────────────────
  const [imposterCatId, setImposterCatId] = useState('food')
  const [imposterPlayerCount, setImposterPlayerCount] = useState(4)
  const [imposterDiscussionSecs, setImposterDiscussionSecs] = useState(180)
  const [imposterWord, setImposterWord] = useState('')
  const [imposterPlayerIndex, setImposterPlayerIndex] = useState(0)

  // ── Heads Up handlers ──────────────────────────────
  const handleStartGame = useCallback(() => {
    const newDeck = buildDeck(selectedCats)
    setDeck(newDeck)
    setCurrentIndex(0)
    setScore(0)
    setLog([])
    setScreen('countdown')
  }, [selectedCats])

  const handleCountdownDone = useCallback(() => setScreen('playing'), [])

  const handleCorrect = useCallback(() => {
    const card = deck[currentIndex]
    setLog(prev => [...prev, { ...card, result: 'correct' }])
    setScore(prev => prev + 1)
    const next = currentIndex + 1
    if (next >= deck.length) setScreen('results')
    else setCurrentIndex(next)
  }, [deck, currentIndex])

  const handlePass = useCallback(() => {
    const card = deck[currentIndex]
    setLog(prev => [...prev, { ...card, result: 'pass' }])
    const next = currentIndex + 1
    if (next >= deck.length) setScreen('results')
    else setCurrentIndex(next)
  }, [deck, currentIndex])

  const handleTimeUp = useCallback(() => setScreen('results'), [])
  const handleHome = useCallback(() => setScreen('home'), [])

  // ── Imposter handlers ──────────────────────────────
  const handleStartImposter = useCallback(() => {
    const cat = IMPOSTER_CATEGORIES.find(c => c.id === imposterCatId)
    const word = cat.words[Math.floor(Math.random() * cat.words.length)]
    const playerIndex = Math.floor(Math.random() * imposterPlayerCount)
    setImposterWord(word)
    setImposterPlayerIndex(playerIndex)
    setScreen('imposter-reveal')
  }, [imposterCatId, imposterPlayerCount])

  const handleRevealDone = useCallback(() => setScreen('imposter-discussion'), [])
  const handleDiscussionEnd = useCallback(() => setScreen('imposter-results'), [])
  const handleImposterPlayAgain = useCallback(() => setScreen('imposter-setup'), [])

  const currentCard = deck[currentIndex] ?? null
  const imposterCategory = IMPOSTER_CATEGORIES.find(c => c.id === imposterCatId) ?? IMPOSTER_CATEGORIES[0]

  // Hide header on full-screen screens
  const hideHeader = screen === 'playing' || screen === 'imposter-reveal'

  return (
    <div className={styles.app}>
      {!hideHeader && <Header onHome={handleHome} />}
      <main className={styles.main}>

        {screen === 'home' && (
          <Home
            onPlayHeadsUp={() => setScreen('setup')}
            onPlayImposter={() => setScreen('imposter-setup')}
          />
        )}

        {/* ── Heads Up ── */}
        {screen === 'setup' && (
          <Setup
            selectedCats={selectedCats}
            onToggleCat={id => setSelectedCats(prev =>
              prev.includes(id)
                ? prev.length > 1 ? prev.filter(c => c !== id) : prev
                : [...prev, id]
            )}
            timerSecs={timerSecs}
            onSetTimer={setTimerSecs}
            onStart={handleStartGame}
            onBack={handleHome}
          />
        )}
        {screen === 'countdown' && <Countdown onDone={handleCountdownDone} />}
        {screen === 'playing' && currentCard && (
          <Gameplay
            card={currentCard}
            score={score}
            timerSecs={timerSecs}
            onCorrect={handleCorrect}
            onPass={handlePass}
            onTimeUp={handleTimeUp}
            onHome={handleHome}
          />
        )}
        {screen === 'results' && (
          <Results
            score={score}
            log={log}
            onPlayAgain={() => setScreen('setup')}
            onHome={handleHome}
          />
        )}

        {/* ── Imposter ── */}
        {screen === 'imposter-setup' && (
          <ImposterSetup
            catId={imposterCatId}
            onCatChange={setImposterCatId}
            playerCount={imposterPlayerCount}
            onPlayerCount={setImposterPlayerCount}
            discussionSecs={imposterDiscussionSecs}
            onDiscussionSecs={setImposterDiscussionSecs}
            onStart={handleStartImposter}
            onBack={handleHome}
          />
        )}
        {screen === 'imposter-reveal' && (
          <RoleReveal
            playerCount={imposterPlayerCount}
            imposterIndex={imposterPlayerIndex}
            word={imposterWord}
            category={imposterCategory}
            onDone={handleRevealDone}
          />
        )}
        {screen === 'imposter-discussion' && (
          <Discussion
            category={imposterCategory}
            discussionSecs={imposterDiscussionSecs}
            onEnd={handleDiscussionEnd}
            onHome={handleHome}
          />
        )}
        {screen === 'imposter-results' && (
          <ImposterResults
            imposterIndex={imposterPlayerIndex}
            word={imposterWord}
            category={imposterCategory}
            onPlayAgain={handleImposterPlayAgain}
            onHome={handleHome}
          />
        )}

      </main>
    </div>
  )
}
