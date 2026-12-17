import { useEffect, useState, type ReactNode } from 'react'
import {
  ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, ChevronDown, CircleHelp,
  Clock3, GraduationCap, Home, Layers3, Lightbulb, Menu, RotateCcw,
  Sparkles, Target, Wifi, WifiOff, X, Zap,
} from 'lucide-react'
import { lessons, type Exercise, type Lesson, type Vocab } from './data'
import { checkAnswer } from './answer-check'
import { emptyProgress, loadProgress, saveProgress, type Progress } from './storage'

type Page = 'home' | 'lesson' | 'vocabulary' | 'progress'
type Feedback = { correct: boolean; explanation: string; expected: string }

function bestAnswer(exercise: Exercise) {
  return exercise.answers[0]
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const [activeLessonId, setActiveLessonId] = useState(1)
  const [progress, setProgress] = useState<Progress>(emptyProgress())
  const [ready, setReady] = useState(false)
  const [online, setOnline] = useState(navigator.onLine)
  const [mobileNav, setMobileNav] = useState(false)
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [installAvailable, setInstallAvailable] = useState(false)
  const [vocabRevealed, setVocabRevealed] = useState<string[]>([])

  useEffect(() => {
    loadProgress().then((saved) => {
      setProgress(saved)
      setReady(true)
    })
  }, [])

  useEffect(() => {
    if (ready) void saveProgress(progress)
  }, [progress, ready])

  useEffect(() => {
    const onOnline = () => setOnline(true)
    const onOffline = () => setOnline(false)
    const onInstall = (event: Event) => {
      event.preventDefault()
      setInstallPrompt(event as BeforeInstallPromptEvent)
      setInstallAvailable(true)
    }
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    window.addEventListener('beforeinstallprompt', onInstall)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
      window.removeEventListener('beforeinstallprompt', onInstall)
    }
  }, [])

  const activeLesson = lessons.find((lesson) => lesson.id === activeLessonId) ?? lessons[0]
  const completedCount = progress.completedLessons.length
  const progressPercent = Math.round((completedCount / lessons.length) * 100)
  const accuracy = progress.attempts ? Math.round((progress.correct / progress.attempts) * 100) : 0

  const openLesson = (id: number) => {
    setActiveLessonId(id)
    setPage('lesson')
    setMobileNav(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigate = (next: Page) => {
    setPage(next)
    setMobileNav(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const resetProgress = () => {
    if (window.confirm('Reset all lesson progress and mistake history on this device?')) {
      setProgress(emptyProgress())
    }
  }

  const installApp = async () => {
    if (!installPrompt) return
    await installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
    setInstallAvailable(false)
  }

  if (!ready) {
    return <div className="loading-screen"><div className="loading-mark">R</div><span>Loading your course…</span></div>
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand-lockup">
          <div className="brand-mark">R<span>.</span></div>
          <div><div className="brand-name">rioplatense</div><div className="brand-caption">SPANISH, STEP BY STEP</div></div>
          <button className="icon-button close-mobile" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>

        <div className="course-switcher">
          <div className="course-icon"><GraduationCap size={18} /></div>
          <div className="course-meta"><strong>Spanish foundations</strong><span>Beginner · A0 → A1</span></div>
          <ChevronDown size={15} className="muted-icon" />
        </div>

        <div className="nav-label">LEARN</div>
        <nav className="primary-nav" aria-label="Main navigation">
          <button className={`nav-item ${page === 'home' ? 'active' : ''}`} onClick={() => navigate('home')}><Home size={17} /><span>Overview</span></button>
          <button className={`nav-item ${page === 'vocabulary' ? 'active' : ''}`} onClick={() => navigate('vocabulary')}><Layers3 size={17} /><span>Vocabulary cards</span><span className="nav-count">{lessons.reduce((n, l) => n + l.vocabulary.length, 0)}</span></button>
          <button className={`nav-item ${page === 'progress' ? 'active' : ''}`} onClick={() => navigate('progress')}><Target size={17} /><span>Your progress</span></button>
        </nav>

        <div className="nav-label course-label">COURSE CONTENT</div>
        <div className="lesson-nav">
          {lessons.map((lesson) => {
            const isComplete = progress.completedLessons.includes(lesson.id)
            return <button key={lesson.id} className={`lesson-nav-item ${page === 'lesson' && activeLessonId === lesson.id ? 'selected' : ''}`} onClick={() => openLesson(lesson.id)}>
              <span className={`lesson-number ${isComplete ? 'done' : ''}`}>{isComplete ? <Check size={12} /> : String(lesson.id).padStart(2, '0')}</span>
              <span className="lesson-nav-text">{lesson.title}</span>
              {isComplete && <span className="lesson-done-dot" />}
            </button>
          })}
        </div>

        <div className="sidebar-bottom">
          <div className="offline-card">
            <div className="offline-icon"><Wifi size={15} /></div>
            <div><strong>Works offline</strong><span>Lessons saved on this device</span></div>
          </div>
          <div className="sidebar-footer"><span className="footer-dot" /> Personal learning space <span>v0.1</span></div>
        </div>
      </aside>

      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button menu-mobile" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={19} /></button>
            <div className="breadcrumb">Spanish foundations <span>/</span> <strong>{page === 'home' ? 'Overview' : page === 'lesson' ? activeLesson.title : page === 'vocabulary' ? 'Vocabulary' : 'Your progress'}</strong></div>
          </div>
          <div className="topbar-right">
            <div className={`connection-pill ${online ? 'online' : 'offline'}`}>{online ? <Wifi size={13} /> : <WifiOff size={13} />}<span>{online ? 'Online' : 'Offline mode'}</span></div>
            {installAvailable && <button className="install-button" onClick={() => void installApp()}>Install app <ArrowDownIcon /></button>}
            <div className="avatar">M</div>
          </div>
        </header>

        <div className="page-content">
          {page === 'home' && <HomePage progress={progress} progressPercent={progressPercent} onOpenLesson={openLesson} onNavigate={navigate} />}
          {page === 'lesson' && <LessonPage key={activeLesson.id} lesson={activeLesson} completed={progress.completedLessons.includes(activeLesson.id)} onComplete={() => setProgress((current) => ({ ...current, completedLessons: current.completedLessons.includes(activeLesson.id) ? current.completedLessons : [...current.completedLessons, activeLesson.id] }))} onRecord={(exercise, answer, correct) => setProgress((current) => ({
            ...current,
            attempts: current.attempts + 1,
            correct: current.correct + (correct ? 1 : 0),
            mistakes: correct ? current.mistakes : [{ lessonId: activeLesson.id, prompt: exercise.prompt, expected: bestAnswer(exercise), given: answer, at: Date.now() }, ...current.mistakes].slice(0, 30),
          }))} onBack={() => navigate('home')} onNext={() => activeLesson.id < lessons.length ? openLesson(activeLesson.id + 1) : navigate('home')} />}
          {page === 'vocabulary' && <VocabularyPage revealed={vocabRevealed} onToggle={(key) => setVocabRevealed((current) => current.includes(key) ? current.filter((item) => item !== key) : [...current, key])} />}
          {page === 'progress' && <ProgressPage progress={progress} accuracy={accuracy} onReset={resetProgress} onOpenLesson={openLesson} />}
        </div>
        <footer className="app-footer"><span>Built for everyday Rioplatense Spanish.</span><span>English explanations · Argentine voseo</span></footer>
      </main>
    </div>
  )
}

function ArrowDownIcon() { return <ArrowRight size={14} /> }

function HomePage({ progress, progressPercent, onOpenLesson, onNavigate }: { progress: Progress; progressPercent: number; onOpenLesson: (id: number) => void; onNavigate: (page: Page) => void }) {
  const nextLesson = lessons.find((lesson) => !progress.completedLessons.includes(lesson.id)) ?? lessons[lessons.length - 1]
  const totalWords = lessons.reduce((n, lesson) => n + lesson.vocabulary.length, 0)
  return <>
    <section className="welcome-row">
      <div>
        <div className="eyebrow"><span className="eyebrow-line" /> YOUR LEARNING SPACE</div>
        <h1>Spanish that sounds<br /><em>like Buenos Aires.</em></h1>
        <p className="welcome-copy">A structured path to everyday Argentine Spanish. Learn the rule, meet the words, then use them.</p>
        <div className="welcome-actions"><button className="primary-button" onClick={() => onOpenLesson(nextLesson.id)}>{progress.completedLessons.length ? 'Continue learning' : 'Start learning'} <ArrowRight size={16} /></button><button className="text-button" onClick={() => onNavigate('vocabulary')}>Browse vocabulary <ArrowRight size={14} /></button></div>
      </div>
      <div className="hero-art" aria-label="Abstract illustration of Buenos Aires architecture">
        <div className="sun-disc" /><div className="hero-cloud cloud-one" /><div className="hero-cloud cloud-two" />
        <div className="building building-back"><i /><i /><i /><i /></div>
        <div className="building building-front"><i /><i /><i /><i /><i /></div>
        <div className="hero-balcony" /><div className="hero-caption"><span>01 / 05</span><span>BUENOS AIRES, ARGENTINA</span></div>
      </div>
    </section>

    <section className="stats-grid">
      <StatCard icon={<BookOpen size={17} />} label="Lessons completed" value={`${progress.completedLessons.length} / ${lessons.length}`} sub={`${progressPercent}% of foundations`} tone="sage" />
      <StatCard icon={<Layers3 size={17} />} label="Words introduced" value={String(totalWords)} sub="Across 5 lessons" tone="clay" />
      <StatCard icon={<Zap size={17} />} label="Practice attempts" value={String(progress.attempts)} sub="Keep building accuracy" tone="gold" />
    </section>

    <section className="section-block course-section">
      <div className="section-heading"><div><div className="eyebrow">THE CURRICULUM</div><h2>Your learning path</h2></div><span className="section-side-note">5 foundations · beginner</span></div>
      <div className="course-progress"><div className="progress-line"><span style={{ width: `${progressPercent}%` }} /></div><span>{progressPercent}% complete</span></div>
      <div className="lesson-list">
        {lessons.map((lesson) => {
          const done = progress.completedLessons.includes(lesson.id)
          const active = lesson.id === nextLesson.id && !done
          return <button className={`lesson-row ${active ? 'lesson-row-active' : ''}`} key={lesson.id} onClick={() => onOpenLesson(lesson.id)}>
            <div className={`row-index ${done ? 'row-index-done' : ''}`}>{done ? <Check size={16} /> : String(lesson.id).padStart(2, '0')}</div>
            <div className="row-main"><div className="row-title">{lesson.title}<span>{lesson.category}</span></div><p>{lesson.subtitle}</p></div>
            <div className="row-time"><Clock3 size={13} /> {lesson.duration}</div>
            <div className={`row-status ${done ? 'status-done' : active ? 'status-next' : ''}`}>{done ? 'Completed' : active ? 'Next up' : 'Start'}<ArrowRight size={15} /></div>
          </button>
        })}
      </div>
    </section>

    <section className="bottom-pair">
      <div className="tip-card"><div className="tip-icon"><Lightbulb size={18} /></div><div><div className="eyebrow">A USEFUL RULE</div><h3>In Argentina, use <em>vos</em>.</h3><p>Vos sos, vos tenés, vos podés. These are the everyday forms you will hear in Buenos Aires.</p></div></div>
      <button className="vocab-promo" onClick={() => onNavigate('vocabulary')}><div className="promo-top"><span className="eyebrow">QUICK REVIEW</span><Layers3 size={18} /></div><div className="promo-word">¿Cómo estás?</div><div className="promo-translation">How are you?</div><div className="promo-bottom">Open vocabulary cards <ArrowRight size={14} /></div></button>
    </section>
  </>
}

function StatCard({ icon, label, value, sub, tone }: { icon: ReactNode; label: string; value: string; sub: string; tone: string }) {
  return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div className="stat-label">{label}</div><div className="stat-value">{value}</div><div className="stat-sub">{sub}</div></div>
}

function LessonPage({ lesson, completed, onComplete, onRecord, onBack, onNext }: { lesson: Lesson; completed: boolean; onComplete: () => void; onRecord: (exercise: Exercise, answer: string, correct: boolean) => void; onBack: () => void; onNext: () => void }) {
  const [exerciseIndex, setExerciseIndex] = useState(0)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [showAllExamples, setShowAllExamples] = useState(false)
  const exercise = lesson.exercises[exerciseIndex]
  const isLast = exerciseIndex === lesson.exercises.length - 1
  const answeredCount = exerciseIndex + (feedback ? 1 : 0)
  const practicePercent = Math.round((answeredCount / lesson.exercises.length) * 100)

  const submit = () => {
    if (!answer.trim() || feedback) return
    const correct = checkAnswer(answer, exercise.answers)
    setFeedback({ correct, explanation: exercise.explanation, expected: bestAnswer(exercise) })
    onRecord(exercise, answer.trim(), correct)
  }

  const next = () => {
    if (!feedback) return
    if (isLast) {
      onComplete()
      return
    }
    setExerciseIndex((current) => current + 1)
    setAnswer('')
    setFeedback(null)
  }

  const retry = () => {
    setAnswer('')
    setFeedback(null)
  }

  return <>
    <div className="lesson-topline"><button className="back-link" onClick={onBack}><ArrowLeft size={15} /> Course overview</button><div className="lesson-breadcrumb">LESSON {String(lesson.id).padStart(2, '0')} <span>·</span> {lesson.category.toUpperCase()}</div></div>
    <section className="lesson-hero"><div className="lesson-hero-copy"><div className="eyebrow"><span className="eyebrow-line" /> {lesson.duration} LEARNING TIME</div><h1>{lesson.title === 'Personal pronouns' ? <>Personal<br /><em>pronouns.</em></> : <>{lesson.title}<span className="title-period">.</span></>}</h1><p>{lesson.subtitle}</p><div className="lesson-tags"><span><BookOpen size={13} /> Grammar</span><span><Layers3 size={13} /> {lesson.vocabulary.length} words</span><span><Target size={13} /> {lesson.exercises.length} exercises</span></div></div><div className={`lesson-number-art art-${lesson.id}`}><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><span>{lesson.id === 1 ? 'yo' : lesson.id === 2 ? 'soy' : lesson.id === 3 ? 'estoy' : lesson.id === 4 ? 'voy' : 'tengo'}</span><small>ARGENTINE SPANISH</small></div></section>

    <div className="lesson-layout">
      <div className="lesson-main-column">
        <section className="content-panel intro-panel"><div className="panel-heading"><span className="panel-number">01</span><div><div className="eyebrow">START HERE</div><h2>What this means</h2></div></div><p className="intro-text">{lesson.intro}</p></section>

        <section className="content-panel"><div className="panel-heading"><span className="panel-number">02</span><div><div className="eyebrow">THE GRAMMAR</div><h2>{lesson.ruleTitle}</h2></div></div><p className="panel-body-copy">{lesson.rule}</p>
          {lesson.table && <div className="conjugation-table"><div className="table-head"><span>PERSON</span><span>SPANISH</span></div>{lesson.table.map((row) => <div className="table-row" key={`${row.person}-${row.form}`}><span>{row.person}</span><strong>{row.form}</strong></div>)}</div>}
        </section>

        <section className="content-panel"><div className="panel-heading"><span className="panel-number">03</span><div><div className="eyebrow">IN CONTEXT</div><h2>Examples</h2></div></div><div className="example-list">{lesson.examples.slice(0, showAllExamples ? lesson.examples.length : 3).map((example, index) => <div className="example-row" key={`${example.spanish}-${index}`}><div className="example-quote">“</div><div className="example-content"><strong>{example.spanish}</strong><span>{example.english}</span>{example.note && <small>{example.note}</small>}</div></div>)}</div>{lesson.examples.length > 3 && <button className="expand-link" onClick={() => setShowAllExamples((value) => !value)}>{showAllExamples ? 'Show fewer examples' : 'Show all examples'} <ChevronDown size={14} className={showAllExamples ? 'rotate-up' : ''} /></button>}</section>

        <section className="content-panel vocabulary-panel"><div className="panel-heading"><span className="panel-number">04</span><div><div className="eyebrow">WORDS TO KNOW</div><h2>Vocabulary first</h2></div><span className="panel-count">{lesson.vocabulary.length} WORDS</span></div><p className="panel-body-copy small-copy">Study these words before attempting the exercises. Tap a card to reveal the English meaning.</p><div className="vocab-grid">{lesson.vocabulary.map((word, index) => <VocabCard key={`${word.spanish}-${index}`} vocab={word} />)}</div></section>
      </div>

      <aside className="lesson-side-column">
        <div className="practice-card"><div className="practice-top"><div><div className="eyebrow">PUT IT TO USE</div><h2>Practice</h2></div><div className="practice-badge"><Target size={16} /></div></div><div className="practice-progress-meta"><span>QUESTION {String(exerciseIndex + 1).padStart(2, '0')} / {String(lesson.exercises.length).padStart(2, '0')}</span><span>{practicePercent}%</span></div><div className="practice-progress"><span style={{ width: `${practicePercent}%` }} /></div>
          {!feedback ? <><div className="question-label">TRANSLATE INTO SPANISH</div><div className="question-text">{exercise.prompt}</div>{exercise.hint && <div className="question-hint"><Lightbulb size={14} /> {exercise.hint}</div>}<textarea className="answer-input" value={answer} onChange={(event) => setAnswer(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) submit() }} placeholder="Write your answer here…" rows={3} aria-label="Your Spanish answer" /><div className="answer-shortcut">Tip: Ctrl + Enter to check</div><button className="primary-button full-button" disabled={!answer.trim()} onClick={submit}>Check answer <ArrowRight size={15} /></button></> : <div className={`feedback-panel ${feedback.correct ? 'feedback-correct' : 'feedback-incorrect'}`}><div className="feedback-title">{feedback.correct ? <><CheckCircle2 size={19} /> Correct</> : <><CircleHelp size={19} /> Not quite</>}</div><p>{feedback.correct ? 'That answer is accepted.' : <>A correct answer is <strong>{feedback.expected}</strong>.</>}</p><div className="feedback-explanation">{feedback.explanation}</div><div className="feedback-actions">{!feedback.correct && <button className="secondary-button" onClick={retry}><RotateCcw size={14} /> Try again</button>}<button className="primary-button full-button" onClick={next}>{isLast ? 'Finish lesson' : 'Next question'} <ArrowRight size={15} /></button></div></div>}
          <div className="practice-footnote"><Check size={13} /> Only vocabulary introduced in this lesson is tested.</div>
        </div>
        <div className="takeaway-card"><div className="takeaway-icon"><Sparkles size={16} /></div><div className="eyebrow">REMEMBER THIS</div><p>{lesson.takeaway}</p></div>
        {completed && <div className="completed-note"><CheckCircle2 size={17} /><div><strong>Lesson completed</strong><span>Your progress is saved on this device.</span></div></div>}
      </aside>
    </div>
    {completed && <div className="next-lesson-row"><div><div className="eyebrow">NICE WORK</div><h3>Lesson {lesson.id} is complete.</h3><p>You can revisit it anytime. Your progress stays on this device.</p></div><button className="primary-button" onClick={onNext}>{lesson.id < lessons.length ? 'Next lesson' : 'Course overview'} <ArrowRight size={15} /></button></div>}
  </>
}

function VocabCard({ vocab }: { vocab: Vocab }) {
  const [revealed, setRevealed] = useState(false)
  return <button className={`vocab-card vocab-${vocab.color} ${revealed ? 'revealed' : ''}`} onClick={() => setRevealed((value) => !value)} aria-label={`${vocab.spanish}, reveal translation`}>
    <div className="vocab-symbol">{vocab.symbol}</div><div className="vocab-word">{vocab.spanish}</div><div className="vocab-meaning">{revealed ? vocab.english : 'Tap to reveal meaning'}</div><div className="vocab-tap">{revealed ? 'HIDE' : 'REVEAL'} <ArrowRight size={11} /></div>
  </button>
}

function VocabularyPage({ revealed, onToggle }: { revealed: string[]; onToggle: (key: string) => void }) {
  const groups = lessons.map((lesson) => ({ lesson, words: lesson.vocabulary }))
  return <>
    <div className="page-heading-row"><div><div className="eyebrow"><span className="eyebrow-line" /> BUILD YOUR WORD BANK</div><h1>Vocabulary <em>cards.</em></h1><p>Words are introduced inside lessons first. Review them here whenever you need.</p></div><div className="vocab-count-bubble"><strong>{groups.reduce((total, group) => total + group.words.length, 0)}</strong><span>WORDS</span></div></div>
    {groups.map(({ lesson, words }) => <section className="vocab-group" key={lesson.id}><div className="vocab-group-heading"><div><span className="eyebrow">LESSON {String(lesson.id).padStart(2, '0')}</span><h2>{lesson.title}</h2></div><span>{words.length} words</span></div><div className="vocab-grid page-vocab-grid">{words.map((word, index) => { const key = `${lesson.id}-${index}`; const isRevealed = revealed.includes(key); return <button className={`vocab-card vocab-${word.color} ${isRevealed ? 'revealed' : ''}`} key={key} onClick={() => onToggle(key)}><div className="vocab-symbol">{word.symbol}</div><div className="vocab-word">{word.spanish}</div><div className="vocab-meaning">{isRevealed ? word.english : 'Tap to reveal meaning'}</div><div className="vocab-tap">{isRevealed ? 'HIDE' : 'REVEAL'} <ArrowRight size={11} /></div></button> })}</div></section>)}
  </>
}

function ProgressPage({ progress, accuracy, onReset, onOpenLesson }: { progress: Progress; accuracy: number; onReset: () => void; onOpenLesson: (id: number) => void }) {
  const completed = progress.completedLessons.length
  const recentMistakes = progress.mistakes.slice(0, 8)
  return <>
    <div className="page-heading-row"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR LEARNING DATA</div><h1>Progress <em>report.</em></h1><p>Your progress is stored locally in this browser. No account is required.</p></div><button className="quiet-button" onClick={onReset}><RotateCcw size={14} /> Reset progress</button></div>
    <div className="progress-summary-grid"><div className="progress-summary-card"><div className="eyebrow">LESSONS COMPLETED</div><div className="big-stat">{completed}<span> / {lessons.length}</span></div><div className="progress-line"><span style={{ width: `${(completed / lessons.length) * 100}%` }} /></div></div><div className="progress-summary-card"><div className="eyebrow">ANSWER ACCURACY</div><div className="big-stat">{accuracy}<span>%</span></div><p>{progress.attempts} total attempts</p></div><div className="progress-summary-card"><div className="eyebrow">ITEMS TO REVIEW</div><div className="big-stat">{progress.mistakes.length}<span></span></div><p>Recent incorrect answers saved</p></div></div>
    <section className="content-panel progress-course-panel"><div className="panel-heading"><span className="panel-number">01</span><div><div className="eyebrow">COURSE STATUS</div><h2>Lesson completion</h2></div></div>{lessons.map((lesson) => { const done = progress.completedLessons.includes(lesson.id); return <button className="progress-lesson-row" key={lesson.id} onClick={() => onOpenLesson(lesson.id)}><span className={`progress-check ${done ? 'done' : ''}`}>{done && <Check size={13} />}</span><span>{lesson.title}<small>{lesson.subtitle}</small></span><strong>{done ? 'Completed' : 'Not completed'}</strong><ArrowRight size={15} /></button> })}</section>
    <section className="content-panel mistakes-panel"><div className="panel-heading"><span className="panel-number">02</span><div><div className="eyebrow">REVIEW MATERIAL</div><h2>Recent mistakes</h2></div></div>{recentMistakes.length ? <div className="mistake-list">{recentMistakes.map((mistake, index) => <div className="mistake-row" key={`${mistake.at}-${index}`}><div className="mistake-mark"><X size={14} /></div><div className="mistake-copy"><strong>{mistake.prompt}</strong><span>Your answer: {mistake.given || '—'}</span></div><div className="mistake-expected"><small>EXPECTED</small><strong>{mistake.expected}</strong></div></div>)}</div> : <div className="empty-state"><div className="empty-state-icon"><CheckCircle2 size={22} /></div><strong>No recorded mistakes yet</strong><span>Incorrect exercise answers will appear here for review.</span></div>}</section>
  </>
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export default App
