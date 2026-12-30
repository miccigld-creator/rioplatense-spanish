import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, BookOpen, Check, CheckCircle2, CircleHelp, Folder, GraduationCap, Home, Layers3, Lightbulb, Menu, RotateCcw, Shuffle, Target, Wifi, WifiOff, X } from 'lucide-react'
import { lessons, type Exercise, type Lesson, type Vocab } from './data'
import { ipaForSpanish } from './ipa.ts'
import { checkAnswer, checkVocabularyAnswer } from './answer-check'
import { emptyProgress, loadProgress, saveProgress, type LessonCheckpoint, type Progress, type ReviewItem } from './storage'
import { getDueReviewItems, recordReviewResult, scheduleLessonReview } from './review'
import { getExerciseAnswerTargetTerms, getExerciseTargetTerms, getLessonAnswerTargetTerms, getLessonTargetTerms, getObjectiveTargetTerms } from './lesson-highlighting'
import { CourseOutline } from './CourseOutline'
import { getExerciseClues } from './exercise-clues'
import { getLessonGlossary, splitCopyWithTranslations } from './translation-registry.ts'
import { getLessonSequenceNumber, getNextAvailableLessonId, getOrderedLessonIds, isLessonUnlocked } from './curriculum'
import { filterVocabularyCards, getAllVocabularyCards, getVocabularyFolders, sampleVocabularyCards, shuffleVocabularyCards, type VocabularyCard } from './vocabulary-library'

const vocabularyCardCount = getAllVocabularyCards().length

type Page = 'home' | 'lesson' | 'vocabulary' | 'progress' | 'review'
type Feedback = { correct: boolean; explanation: string; expected: string }

function bestAnswer(exercise: Exercise) {
  return exercise.answers[0]
}

function TranslationTooltip({ term, translation, highlighted, interactive = true }: {
  term: string
  translation: string
  highlighted: boolean
  interactive?: boolean
}) {
  const [open, setOpen] = useState(false)
  const content = highlighted ? <span className="lesson-term-chip">{term}</span> : term
  const popup = <span className="lesson-translation-popup" role="tooltip">{translation}</span>

  if (!interactive) {
    return (
      <span className="lesson-translation-trigger is-parent-controlled">
        {content}
        {popup}
      </span>
    )
  }

  return (
    <span
      className={'lesson-translation-trigger' + (highlighted ? ' is-target' : '') + (open ? ' is-open' : '')}
      role="button"
      tabIndex={0}
      aria-label={term + ': ' + translation}
      aria-expanded={open}
      onClick={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      onKeyDown={(event) => {
        if (event.key === 'Escape') setOpen(false)
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          setOpen(true)
        }
      }}
    >
      {content}
      {popup}
    </span>
  )
}

function renderCopyWithTerms(
  copy: string,
  targetTerms: string[],
  lesson?: Lesson,
  spanishOnly = false,
  enableTranslations = true,
  interactiveTooltips = true,
) {
  const sequence = lesson ? (getLessonSequenceNumber(lesson.id) ?? lesson.id) : 0
  return splitCopyWithTranslations(copy, targetTerms, sequence, spanishOnly).map((part, index) => (
    enableTranslations && part.translation
      ? <TranslationTooltip key={index} term={part.text} translation={part.translation} highlighted={part.highlighted} interactive={interactiveTooltips} />
      : part.highlighted
        ? <span className="lesson-term-chip" key={index}>{part.text}</span>
        : part.text
  ))
}

function renderLessonCopy(
  copy: string,
  lesson?: Lesson,
  targetTerms?: string[],
  spanishOnly = false,
  enableTranslations = true,
  interactiveTooltips = true,
) {
  return renderCopyWithTerms(
    copy,
    targetTerms ?? (lesson ? getLessonTargetTerms(lesson) : []),
    lesson,
    spanishOnly,
    enableTranslations,
    interactiveTooltips,
  )
}

function renderSpanishAnswer(copy: string, lesson?: Lesson, targetTerms?: string[]) {
  return renderCopyWithTerms(copy, targetTerms ?? (lesson ? getLessonAnswerTargetTerms(lesson) : []), lesson, true, true)
}

function renderPronunciation(copy: string) {
  const transcription = ipaForSpanish(copy)
  return transcription ? (
    <small
      className="pronunciation-ipa"
      aria-label={`Phonetic IPA: ${transcription}`}
      title="Phonetic IPA. Square brackets show the pronounced sounds; β̞, ð̞ and ɣ̞ are the softer B/V, D and G sounds."
    >
      {transcription}
    </small>
  ) : null
}

function App() {
  const [page, setPage] = useState<Page>('home')
  const [vocabularyMenuVersion, setVocabularyMenuVersion] = useState(0)
  const [activeLessonId, setActiveLessonId] = useState(1)
  const [progress, setProgress] = useState<Progress>(emptyProgress())
  const [ready, setReady] = useState(false)
  const [online, setOnline] = useState(navigator.onLine)
  const [mobileNav, setMobileNav] = useState(false)
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null)
  const [installAvailable, setInstallAvailable] = useState(false)

  useEffect(() => {
    loadProgress().then((saved) => {
      const resumeLessonId = saved.currentLessonId === null
        ? null
        : isLessonUnlocked(saved.currentLessonId, saved.completedLessons)
          ? saved.currentLessonId
          : getNextAvailableLessonId(saved.completedLessons)
      const restored = saved.currentLessonId === resumeLessonId
        ? saved
        : { ...saved, currentLessonId: resumeLessonId }

      setProgress(restored)
      if (resumeLessonId !== null) {
        setActiveLessonId(resumeLessonId)
        setPage('lesson')
      }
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
  const dueReviewCount = getDueReviewItems(progress.reviewItems).length

  const updateLessonCheckpoint = useCallback((lessonId: number, checkpoint: Partial<LessonCheckpoint>) => {
    setProgress((current) => ({
      ...current,
      lessonCheckpoints: {
        ...current.lessonCheckpoints,
        [lessonId]: {
          ...current.lessonCheckpoints[lessonId],
          ...checkpoint,
        },
      },
    }))
  }, [])

  const recordReview = useCallback((itemId: string, correct: boolean) => {
    setProgress((current) => ({
      ...current,
      reviewItems: recordReviewResult(current.reviewItems, itemId, correct),
    }))
  }, [])

  const openLesson = (id: number) => {
    if (!isLessonUnlocked(id, progress.completedLessons)) return
    setActiveLessonId(id)
    setProgress((current) => ({ ...current, currentLessonId: id }))
    setPage('lesson')
    setMobileNav(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const navigate = (next: Page) => {
    if (next === 'vocabulary') setVocabularyMenuVersion((version) => version + 1)
    if (next !== 'lesson') {
      setProgress((current) => ({ ...current, currentLessonId: null }))
    }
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
    return <div className="loading-screen"><span>Loading your course…</span></div>
  }

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="sidebar-mobile-header">
          <button className="icon-button close-mobile" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={18} /></button>
        </div>

        <div className="course-switcher">
          <div className="course-icon"><GraduationCap size={18} /></div>
          <div className="course-meta"><strong>Spanish foundations</strong><span>A1 · Beginner</span></div>
        </div>

        <div className="nav-label">LEARN</div>
        <nav className="primary-nav" aria-label="Main navigation">
          <button className={`nav-item ${page === 'home' ? 'active' : ''}`} onClick={() => navigate('home')}><Home size={17} /><span>Overview</span></button>
          <button className={`nav-item ${page === 'vocabulary' ? 'active' : ''}`} onClick={() => navigate('vocabulary')}><Layers3 size={17} /><span>Vocabulary cards</span><span className="nav-count">{vocabularyCardCount}</span></button>
          <button className={`nav-item ${page === 'review' ? 'active' : ''}`} onClick={() => navigate('review')}><RotateCcw size={17} /><span>Review due</span><span className="nav-count">{dueReviewCount}</span></button>
          <button className={`nav-item ${page === 'progress' ? 'active' : ''}`} onClick={() => navigate('progress')}><Target size={17} /><span>Your progress</span></button>
        </nav>

        <div className="nav-label course-label">COURSE CONTENT</div>
        <CourseOutline
          variant="sidebar"
          completedLessonIds={progress.completedLessons}
          activeLessonId={activeLessonId}
          onOpenLesson={openLesson}
        />


      </aside>

      {mobileNav && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNav(false)} />}

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button menu-mobile" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={19} /></button>
            <div className="breadcrumb"><strong>{page === 'home' ? 'Overview' : page === 'lesson' ? activeLesson.title : page === 'vocabulary' ? 'Vocabulary' : page === 'review' ? 'Spaced review' : 'Your progress'}</strong></div>
          </div>
          <div className="topbar-right">
            <div className={`connection-pill ${online ? 'online' : 'offline'}`}>{online ? <Wifi size={13} /> : <WifiOff size={13} />}<span>{online ? 'Online' : 'Offline mode'}</span></div>
            {installAvailable && <button className="install-button" onClick={() => void installApp()}>Install app <ArrowDownIcon /></button>}

          </div>
        </header>

        <div className="page-content">
          {page === 'home' && <HomePage progress={progress} progressPercent={progressPercent} dueReviewCount={dueReviewCount} onOpenLesson={openLesson} onNavigate={navigate} />}
          {page === 'lesson' && <LessonPage
            key={activeLesson.id}
            lesson={activeLesson}
            completed={progress.completedLessons.includes(activeLesson.id)}
            checkpoint={progress.lessonCheckpoints[activeLesson.id]}
            onCheckpointChange={updateLessonCheckpoint}
            onComplete={() => setProgress((current) => ({ ...current, completedLessons: current.completedLessons.includes(activeLesson.id) ? current.completedLessons : [...current.completedLessons, activeLesson.id], reviewItems: scheduleLessonReview(current.reviewItems, activeLesson) }))}
            onRecord={(exercise, answer, correct, cluesUsed) => setProgress((current) => ({
              ...current,
              attempts: current.attempts + 1,
              correct: current.correct + (correct ? 1 : 0),
              assistedAttempts: current.assistedAttempts + (cluesUsed > 0 ? 1 : 0),
              assistedCorrect: current.assistedCorrect + (cluesUsed > 0 && correct ? 1 : 0),
              mistakes: correct ? current.mistakes : [{ lessonId: activeLesson.id, prompt: exercise.prompt, expected: bestAnswer(exercise), given: answer, cluesUsed, at: Date.now() }, ...current.mistakes].slice(0, 30),
            }))}
            onBack={() => navigate('home')}
            onNext={() => { const nextLessonId = getNextAvailableLessonId([...progress.completedLessons, activeLesson.id]); if (nextLessonId !== null) openLesson(nextLessonId); else navigate('home') }}
          />}
          {page === 'vocabulary' && <VocabularyPage key={vocabularyMenuVersion} />}
          {page === 'review' && <ReviewPage items={progress.reviewItems} onResult={recordReview} />}
          {page === 'progress' && <ProgressPage progress={progress} accuracy={accuracy} onReset={resetProgress} onOpenLesson={openLesson} />}
        </div>
      </main>
    </div>
  )
}

function ArrowDownIcon() { return <ArrowRight size={14} /> }

function HomePage({ progress, progressPercent, dueReviewCount, onOpenLesson, onNavigate }: { progress: Progress; progressPercent: number; dueReviewCount: number; onOpenLesson: (id: number) => void; onNavigate: (page: Page) => void }) {
  const courseLessonIds = getOrderedLessonIds()
  const nextLessonId = getNextAvailableLessonId(progress.completedLessons) ?? courseLessonIds[courseLessonIds.length - 1]
  const nextLesson = lessons.find((lesson) => lesson.id === nextLessonId) ?? lessons[0]
  const completedCount = progress.completedLessons.length
  const allComplete = completedCount === lessons.length

  return (
    <div className="home-dashboard">
      <section className="home-welcome">
        <div className="home-welcome-copy">
          <div className="eyebrow">RIOPLATENSE SPANISH · BEGINNER</div>
          <h1>Spanish for <em>Buenos Aires.</em></h1>
          <p>Learn the Spanish people actually speak here.</p>
        </div>
        <div className="home-resume-card">
          <div className="home-resume-meta">
            <span>{allComplete ? 'REVIEW' : 'UP NEXT'}</span>
            <span>{nextLesson.duration}</span>
          </div>
          <h2>{renderLessonCopy(nextLesson.title)}</h2>
          <p>{renderLessonCopy(nextLesson.subtitle)}</p>
          <button className="primary-button" onClick={() => onOpenLesson(nextLesson.id)}>
            {allComplete ? 'Review lesson' : completedCount ? 'Continue' : 'Start lesson'}
            <ArrowRight size={18} />
          </button>
          <div className="home-progress-row">
            <div className="home-progress-track"><span style={{ width: progressPercent + '%' }} /></div>
            <strong>{completedCount}/{lessons.length}</strong>
          </div>
        </div>
      </section>
      <section className="home-course">
        <div className="home-section-heading">
          <h2>Your course</h2>
          <span>{completedCount} of {lessons.length} complete</span>
        </div>
        <CourseOutline
          completedLessonIds={progress.completedLessons}
          activeLessonId={nextLesson.id}
          onOpenLesson={onOpenLesson}
        />
        <button className="home-review-link" onClick={() => onNavigate('review')}>
          Review due items ({dueReviewCount}) <ArrowRight size={16} />
        </button>
      </section>
    </div>
  )
}

type LessonStage = 'learn' | 'words' | 'practice' | 'test' | 'complete'

function selectedWordBankIndexes(answer: string, wordBank: string[]): number[] {
  const answerTokens = answer
    .normalize('NFC')
    .replace(/[¿?¡!.,;:()[\]]/gu, ' ')
    .trim()
    .split(/\s+/u)
    .filter(Boolean)
  const used = new Set<number>()
  const result: number[] = []
  let position = 0

  while (position < answerTokens.length) {
    const match = wordBank
      .map((word, index) => ({
        index,
        tokens: word.trim().split(/\s+/u).filter(Boolean),
      }))
      .filter(({ index, tokens }) =>
        !used.has(index) &&
        tokens.length > 0 &&
        tokens.every((token, tokenIndex) =>
          answerTokens[position + tokenIndex]?.toLocaleLowerCase() === token.toLocaleLowerCase(),
        ),
      )
      .sort((left, right) => right.tokens.length - left.tokens.length)[0]

    if (!match) return []
    used.add(match.index)
    result.push(match.index)
    position += match.tokens.length
  }

  return result
}

function LessonPage({ lesson, completed, checkpoint, onCheckpointChange, onComplete, onRecord, onBack, onNext }: {
  lesson: Lesson
  completed: boolean
  checkpoint?: LessonCheckpoint
  onCheckpointChange: (lessonId: number, checkpoint: Partial<LessonCheckpoint>) => void
  onComplete: () => void
  onRecord: (exercise: Exercise, answer: string, correct: boolean, cluesUsed: number) => void
  onBack: () => void
  onNext: () => void
}) {
  const sequenceNumber = getLessonSequenceNumber(lesson.id) ?? lesson.id
  const [stage, setStage] = useState<LessonStage>(checkpoint?.stage ?? (completed ? 'complete' : 'learn'))
  const [objectiveIndex, setObjectiveIndex] = useState(Math.min(checkpoint?.objectiveIndex ?? 0, Math.max(lesson.objectives.length - 1, 0)))
  const [exerciseIndex, setExerciseIndex] = useState(checkpoint?.exerciseIndex ?? 0)
  const [answer, setAnswer] = useState(checkpoint?.answer ?? '')
  const [feedback, setFeedback] = useState<Feedback | null>(checkpoint?.exerciseFeedback ?? null)
  const [revealedClueCount, setRevealedClueCount] = useState(checkpoint?.revealedClues ?? (checkpoint?.hintOpen ? 1 : 0))
  const practiceAnswerRef = useRef<HTMLTextAreaElement>(null)
  const firstChoiceRef = useRef<HTMLButtonElement>(null)
  const practiceContinueRef = useRef<HTMLButtonElement>(null)
  const objective = lesson.objectives[objectiveIndex]
  const currentExercises = stage === 'test' ? lesson.testExercises : lesson.exercises
  const exercise = currentExercises[Math.min(exerciseIndex, Math.max(currentExercises.length - 1, 0))]
  const isTest = stage === 'test'
  const selectedBankIndexes = exercise?.mode === 'build'
    ? selectedWordBankIndexes(answer, exercise.wordBank ?? [])
    : []
  const selectedBankIndexSet = new Set(selectedBankIndexes)
  const buildAnswerReady = exercise?.mode === 'build'
    ? selectedBankIndexes.length > 0 && checkAnswer(answer, [exercise.answers[0]])
    : Boolean(answer.trim())
  const exerciseClues = exercise ? getExerciseClues(isTest ? 'test' : 'practice', exercise) : []
  const objectiveTargetTerms = objective ? getObjectiveTargetTerms(lesson, objective) : []
  const lessonGlossaryEntries = getLessonGlossary(lesson)
  const exerciseTargetTerms = exercise ? getExerciseTargetTerms(lesson, exercise, exerciseClues.map((clue) => clue.text)) : []
  const exerciseAnswerTargetTerms = exercise ? getExerciseAnswerTargetTerms(lesson, exercise) : []

  useEffect(() => {
    onCheckpointChange(lesson.id, {
      stage,
      objectiveIndex,
      exerciseIndex,
      answer,
      exerciseFeedback: feedback,
      hintOpen: revealedClueCount > 0,
      revealedClues: revealedClueCount,
    })
  }, [lesson.id, stage, objectiveIndex, exerciseIndex, answer, feedback, revealedClueCount, onCheckpointChange])

  useEffect(() => {
    if (stage !== 'practice' && stage !== 'test') return
    if (feedback) practiceContinueRef.current?.focus()
    else if (exercise?.mode === 'recognize' || exercise?.mode === 'build') firstChoiceRef.current?.focus()
    else practiceAnswerRef.current?.focus()
  }, [stage, exerciseIndex, feedback, exercise?.mode])

  const isLast = exerciseIndex === currentExercises.length - 1
  const answeredCount = exerciseIndex + (feedback ? 1 : 0)
  const exerciseProgress = Math.round((answeredCount / currentExercises.length) * 100)
  const flowProgress = stage === 'learn'
    ? Math.round(((objectiveIndex + 1) / lesson.objectives.length) * 25)
    : stage === 'words' ? 25
      : stage === 'practice' ? 25 + exerciseProgress * 0.35
        : stage === 'test' ? 60 + exerciseProgress * 0.4 : 100

  const clearExercise = () => {
    setExerciseIndex(0)
    setAnswer('')
    setFeedback(null)
    setRevealedClueCount(0)
  }

  const openStage = (nextStage: LessonStage) => {
    if (nextStage === 'learn') {
      if (completed) setObjectiveIndex(0)
      setStage(nextStage)
    }
    if (nextStage === 'words' && (completed || stage !== 'learn')) {
      if (completed) {
        onCheckpointChange(lesson.id, {
          wordIndex: 0,
          wordFlipped: false,
          wordTypedAnswer: '',
          wordFeedback: null,
          reviewedWords: [],
        })
      }
      setStage(nextStage)
    }
    if (nextStage === 'practice' && (completed || stage === 'practice' || stage === 'test' || stage === 'complete')) {
      if (stage !== nextStage) clearExercise()
      setStage(nextStage)
    }
    if (nextStage === 'test' && (completed || stage === 'test' || stage === 'complete')) {
      if (stage !== nextStage) clearExercise()
      setStage(nextStage)
    }
  }

  const submit = () => {
    if (!answer.trim() || feedback || !exercise) return
    const correct = checkAnswer(answer, exercise.answers)
    setFeedback({ correct, explanation: exercise.explanation, expected: bestAnswer(exercise) })
    onRecord(exercise, answer.trim(), correct, revealedClueCount)
  }

  const retry = () => {
    setAnswer('')
    setFeedback(null)
    // Keep clues visible across retries so a later correct answer is not misreported as unaided.
  }

  const next = () => {
    if (!feedback) return
    if (!isLast) {
      setExerciseIndex((current) => current + 1)
      setAnswer('')
      setFeedback(null)
      setRevealedClueCount(0)
      return
    }
    if (!isTest) {
      setStage('test')
      clearExercise()
      return
    }
    onComplete()
    setStage('complete')
  }

  const stepItems: { key: LessonStage; label: string; number: string; enabled: boolean }[] = [
    { key: 'learn', label: 'Learn', number: '01', enabled: true },
    { key: 'words', label: 'Words', number: '02', enabled: completed || stage !== 'learn' },
    { key: 'practice', label: 'Practice', number: '03', enabled: completed || stage === 'practice' || stage === 'test' || stage === 'complete' },
    { key: 'test', label: 'Test', number: '04', enabled: completed || stage === 'test' || stage === 'complete' },
  ]

  return (
    <div className="lesson-flow">
      <div className="lesson-flow-top">
        <button className="back-link" onClick={onBack}><ArrowLeft size={18} /> Course</button>
        <span>LESSON {String(sequenceNumber).padStart(2, '0')} / {String(lessons.length).padStart(2, '0')}</span>
        {completed && <span className="lesson-completed-pill"><Check size={14} /> Completed</span>}
      </div>
      <div className="lesson-flow-track"><span style={{ width: flowProgress + '%' }} /></div>
      <nav className="lesson-stepper" aria-label="Lesson steps">
        {stepItems.map((step) => (
          <button
            key={step.key}
            className={'lesson-step' + (stage === step.key ? ' is-active' : '') + (step.enabled && stage !== step.key ? ' is-available' : '')}
            disabled={!step.enabled}
            onClick={() => openStage(step.key)}
          >
            <span className="lesson-step-number">{stage === 'complete' || (stage !== 'learn' && step.key === 'learn') || (stage === 'practice' && step.key === 'words') || (stage === 'test' && (step.key === 'words' || step.key === 'practice')) ? <Check size={16} /> : step.number}</span>
            <span>{step.label}</span>
          </button>
        ))}
      </nav>

      {stage === 'learn' && objective && (
        <section className="lesson-stage-card lesson-learning-card">
          <div className="lesson-stage-kicker"><BookOpen size={17} /> OBJECTIVE {String(objectiveIndex + 1).padStart(2, '0')} / {String(lesson.objectives.length).padStart(2, '0')}</div>

          <header className="lesson-learning-heading">
            <p className="lesson-learning-course-title">{renderLessonCopy(lesson.title, lesson, objectiveTargetTerms, false, true)}</p>
            <h1>{renderLessonCopy(objective.title, lesson, objectiveTargetTerms, false, true)}</h1>
            <p className="lesson-learning-subtitle">{renderLessonCopy(lesson.subtitle, lesson, objectiveTargetTerms, false, true)}</p>
          </header>

          <section className="lesson-situation" aria-label={objective.scenario ? 'Practical situation' : 'Lesson focus'}>
            <div className="lesson-section-label">{objective.scenario ? 'THE SITUATION' : 'LESSON FOCUS'}</div>
            <p>{renderLessonCopy(objective.scenario ?? lesson.intro, lesson, objectiveTargetTerms, false, true)}</p>
          </section>

          {lessonGlossaryEntries.length > 0 && (
            <section className="lesson-new-language lesson-glossary" aria-label="Lesson glossary">
              <div className="lesson-new-language-title">LESSON GLOSSARY</div>
              <dl className="lesson-glossary-list">
                {lessonGlossaryEntries.map((entry) => (
                  <div className="lesson-glossary-item" key={entry.id}>
                    <dt className="lesson-glossary-term">
                      <strong>{entry.term}</strong>
                      {renderPronunciation(entry.term)}
                    </dt>
                    <dd>{entry.translation}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          <section className="lesson-teaching-section">
            <h2 className="lesson-section-heading">How it works</h2>
            <div className="lesson-rule-copy">
              {objective.explanation.map((paragraph, index) => (
                <p key={index}>{renderLessonCopy(paragraph, lesson, objectiveTargetTerms, false, true)}</p>
              ))}
            </div>
          </section>

          {objective.tableRows && lesson.table && (
            <section className="lesson-teaching-section">
              <h2 className="lesson-section-heading">{lesson.ruleTitle}</h2>
              <div className="lesson-conjugation">
                <div className="lesson-table-heading"><span>{lesson.tableHeaders?.left ?? 'SUBJECT PRONOUN'}</span><span>{lesson.tableHeaders?.right ?? lesson.title + ' FORM'}</span></div>
                {lesson.table.filter((_, index) => objective.tableRows?.includes(index)).map((row) => (
                  <div className="lesson-table-row" key={row.person + row.form}>
                    {lesson.title === 'Personal pronouns' ? (
                      <>
                        <div className="lesson-term-pronunciation">
                          <strong>{renderLessonCopy(row.form, lesson, objectiveTargetTerms, true, true)}</strong>
                          {renderPronunciation(row.form)}
                        </div>
                        <span>{renderLessonCopy(row.person, lesson, objectiveTargetTerms, true, true)}</span>
                      </>
                    ) : (
                      <>
                        <div className="lesson-term-pronunciation">
                          <span>{renderLessonCopy(row.person, lesson, objectiveTargetTerms, true, true)}</span>
                          {renderPronunciation(row.person)}
                        </div>
                        <div className="lesson-term-pronunciation">
                          <strong>{renderLessonCopy(row.form, lesson, objectiveTargetTerms, true, true)}</strong>
                          {renderPronunciation(row.form)}
                        </div>
                      </>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )}

          {objective.examples && objective.examples.length > 0 && (
            <section className="lesson-teaching-section">
              <h2 className="lesson-section-heading">Examples</h2>
              <div className="lesson-examples">
                {objective.examples.map((example, index) => (
                  <div className="lesson-example" key={example.spanish + index}>
                    <div className="lesson-term-pronunciation">
                      <strong>{renderLessonCopy(example.spanish, lesson, objectiveTargetTerms, true, true)}</strong>
                      {renderPronunciation(example.spanish)}
                    </div>
                    <span>{renderLessonCopy(example.english, lesson, objectiveTargetTerms, false, true)}</span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {objective.referenceExamples && objective.referenceExamples.length > 0 && (
            <section className="lesson-teaching-section">
              <h2 className="lesson-section-heading">More examples from this lesson</h2>
              <div className="lesson-examples lesson-reference-examples">
                {objective.referenceExamples.map((example, index) => (
                  <div className="lesson-example" key={example.spanish + index}>
                    <div className="lesson-term-pronunciation">
                      <strong>{renderLessonCopy(example.spanish, lesson, undefined, true, true)}</strong>
                      {renderPronunciation(example.spanish)}
                    </div>
                    <span>{renderLessonCopy(example.english, lesson, undefined, false, true)}</span>
                    {example.note && <small>{renderLessonCopy(example.note, lesson, undefined, false, true)}</small>}
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="lesson-stage-actions">
            <button className="secondary-button" onClick={() => setObjectiveIndex((current) => Math.max(0, current - 1))} disabled={objectiveIndex === 0}><ArrowLeft size={16} /> Previous</button>
            <span>Objective {objectiveIndex + 1} of {lesson.objectives.length}</span>
            <button className="primary-button" onClick={() => objectiveIndex < lesson.objectives.length - 1 ? setObjectiveIndex((current) => current + 1) : setStage('words')}>
              {objectiveIndex < lesson.objectives.length - 1 ? 'Next objective' : 'Next: words'} <ArrowRight size={19} />
            </button>
          </div>
        </section>
      )}

      {stage === 'words' && (
        <VocabularyDeck
          vocabulary={lesson.vocabulary}
          title="One word at a time"
          description="Read the English meaning, type the Spanish word you remember, then flip the card to check."
          lessonId={lesson.id}
          checkpoint={checkpoint}
          onCheckpointChange={onCheckpointChange}
          onComplete={() => { clearExercise(); setStage('practice') }}
        />
      )}

      {(stage === 'practice' || stage === 'test') && exercise && (
        <section className="lesson-stage-card practice-stage-card">
          <div className="practice-stage-meta">
            <span>{isTest ? 'MIXED TEST' : 'PRACTICE'} · QUESTION {String(exerciseIndex + 1).padStart(2, '0')} / {String(currentExercises.length).padStart(2, '0')}</span>
            <span>{exerciseProgress}%</span>
          </div>
          <div className="practice-stage-track"><span style={{ width: exerciseProgress + '%' }} /></div>
          <div className="lesson-stage-kicker">{isTest ? (exercise.mode === 'build' ? 'MIXED TEST · BUILD FROM THE WORD BANK' : 'MIXED TEST · OPTIONAL CLUES') : exercise.mode === 'recognize' ? 'RECOGNIZE THE CORRECT FORM' : exercise.mode === 'build' ? 'BUILD FROM THE WORD BANK' : exercise.mode === 'recall' ? 'RECALL WITHOUT LOOKING' : 'USE IT IN CONTEXT'}</div>
          <h1 className="practice-question">{renderLessonCopy(exercise.prompt, lesson, exerciseTargetTerms, false, true)}</h1>
          {exerciseClues.length > 0 && (
            <div className="practice-hint-wrap practice-clues-wrap">
              <button
                className="hint-toggle"
                onClick={() => setRevealedClueCount((count) => Math.min(count + 1, exerciseClues.length))}
                disabled={revealedClueCount >= exerciseClues.length}
                aria-label="Reveal the next clue"
              >
                <Lightbulb size={17} />
                {revealedClueCount === 0 ? 'Reveal a clue' : revealedClueCount < exerciseClues.length ? `Reveal next clue (${revealedClueCount}/${exerciseClues.length})` : 'All clues revealed'}
              </button>
              {revealedClueCount > 0 && (
                <ol className="practice-clues-list" aria-live="polite">
                  {exerciseClues.slice(0, revealedClueCount).map((clue) => (
                    <li className="practice-clue" key={clue.level}>
                      <span>CLUE {clue.level}</span>
                      <p>{renderLessonCopy(clue.text, lesson, exerciseTargetTerms, false, true)}</p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
          {!feedback ? (
            <>
              {exercise.mode === 'build' ? (
                <div className="word-build" role="group" aria-label="Build the answer from the word bank">
                  <div className="word-build-heading">Your answer</div>
                  <div className="word-build-selected" aria-live="polite">
                    {selectedBankIndexes.length === 0 ? (
                      <span className="word-build-empty">Choose the words in order.</span>
                    ) : selectedBankIndexes.map((bankIndex) => (
                      <button
                        key={bankIndex}
                        type="button"
                        className="word-build-selected-token"
                        aria-label={'Remove ' + (exercise.wordBank?.[bankIndex] ?? 'word')}
                        onClick={() => {
                          const nextIndexes = selectedBankIndexes.filter((index) => index !== bankIndex)
                          setAnswer(nextIndexes.map((index) => exercise.wordBank?.[index] ?? '').join(' '))
                        }}
                      >
                        {renderLessonCopy(exercise.wordBank?.[bankIndex] ?? '', lesson, exerciseTargetTerms, false, true, false)} <X size={13} />
                      </button>
                    ))}
                  </div>
                  <div className="word-build-heading">Word bank</div>
                  <div className="word-build-options">
                    {(exercise.wordBank ?? []).map((word, index) => selectedBankIndexSet.has(index) ? null : (
                      <button
                        key={index}
                        ref={selectedBankIndexes.length === 0 && index === (exercise.wordBank ?? []).findIndex((_, candidateIndex) => !selectedBankIndexSet.has(candidateIndex)) ? firstChoiceRef : undefined}
                        type="button"
                        className="word-build-option"
                        onClick={() => {
                          const nextIndexes = [...selectedBankIndexes, index]
                          setAnswer(nextIndexes.map((bankIndex) => exercise.wordBank?.[bankIndex] ?? '').join(' '))
                        }}
                      >
                        {renderLessonCopy(word, lesson, exerciseTargetTerms, false, true, false)}
                      </button>
                    ))}
                  </div>
                  <div className="word-build-footer">
                    <span>Tap a selected word to remove it.</span>
                    <button type="button" className="word-build-clear" onClick={() => setAnswer('')} disabled={!answer.trim()}>Clear</button>
                  </div>
                </div>
              ) : exercise.mode === 'recognize' ? (
                <div className="exercise-choice-list" role="group" aria-label="Answer choices">
                  {exercise.choices?.map((choice, index) => (
                    <button
                      key={choice}
                      ref={index === 0 ? firstChoiceRef : undefined}
                      type="button"
                      className={'exercise-choice' + (answer === choice ? ' is-selected' : '')}
                      aria-pressed={answer === choice}
                      onClick={() => setAnswer(choice)}
                    >
                      <span>{String.fromCharCode(65 + index)}</span>{renderLessonCopy(choice, lesson, exerciseTargetTerms, false, true, false)}
                    </button>
                  ))}
                </div>
              ) : (
                <>
                  <textarea
                    ref={practiceAnswerRef}
                    className="practice-answer-input"
                    value={answer}
                    onChange={(event) => setAnswer(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === 'Enter' && !event.shiftKey && !event.repeat) {
                        event.preventDefault()
                        submit()
                      }
                    }}
                    placeholder="Type your answer…"
                    rows={2}
                    aria-label="Your Spanish answer"
                    aria-describedby="practice-keyboard-hint"
                  />
                  <p className="practice-keyboard-hint" id="practice-keyboard-hint">Press Enter to check · Shift+Enter for a new line</p>
                </>
              )}
              <button className="primary-button practice-submit" disabled={!buildAnswerReady} onClick={submit}>Check answer <ArrowRight size={19} /></button>
            </>
          ) : (
            <div className={'practice-feedback ' + (feedback.correct ? 'is-correct' : 'is-incorrect')} role="status">
              <div className="practice-feedback-title">
                {feedback.correct ? <><CheckCircle2 size={23} /> Correct</> : <><CircleHelp size={23} /> Not quite</>}
              </div>
              {!feedback.correct && (
                <div className="practice-correct-answer">
                  <span>Correct answer</span>
                  <strong>{renderSpanishAnswer(feedback.expected, lesson, exerciseAnswerTargetTerms)}</strong>
                </div>
              )}
              <p>{renderLessonCopy(feedback.explanation, lesson, exerciseTargetTerms, false, true)}</p>
              {revealedClueCount > 0 && <p className="clue-use-note">Solved after using {revealedClueCount} clue{revealedClueCount === 1 ? '' : 's'}.</p>}
              <div className="practice-feedback-actions">
                {!feedback.correct && <button className="secondary-button" onClick={retry}><RotateCcw size={17} /> Try again</button>}
                {(feedback.correct || !isTest) && <button ref={practiceContinueRef} className="primary-button" onClick={next}>{isLast ? (isTest ? 'Finish test' : 'Start mixed test') : 'Continue'} <ArrowRight size={19} /></button>}
                {isTest && !feedback.correct && <p className="lesson-test-required">Answer correctly to pass this lesson and unlock the next one.</p>}
              </div>
            </div>
          )}
          <div className="practice-stage-footer">
            <button className="text-button" onClick={() => setStage('words')}><ArrowLeft size={15} /> Review words</button>
          </div>
        </section>
      )}

      {stage === 'complete' && (
        <section className="lesson-stage-card lesson-complete-card">
          <div className="lesson-complete-mark"><CheckCircle2 size={42} /></div>
          <div className="lesson-stage-kicker">LESSON COMPLETE</div>
          <h1>{renderLessonCopy(lesson.title, lesson, objectiveTargetTerms)}</h1>
          <p>Practice and the mixed test are finished. A review set is now scheduled for tomorrow.</p>
          <div className="lesson-stage-actions">
            <button className="secondary-button" onClick={onBack}>Course overview</button>
            <button className="primary-button" onClick={onNext}>{lesson.id < lessons.length ? 'Next lesson' : 'Finish course'} <ArrowRight size={19} /></button>
          </div>
        </section>
      )}
    </div>
  )
}

type DeckVocab = Vocab & { context?: string; id?: string }

function VocabularyDeck({ vocabulary, title, description, onComplete, onShuffle, shuffleLabel = 'Shuffle', lessonId, checkpoint, onCheckpointChange }: {
  vocabulary: DeckVocab[]
  title: string
  description: string
  onComplete?: () => void
  onShuffle?: () => void
  shuffleLabel?: string
  lessonId?: number
  checkpoint?: LessonCheckpoint
  onCheckpointChange?: (lessonId: number, checkpoint: Partial<LessonCheckpoint>) => void
}) {
  const [wordIndex, setWordIndex] = useState(Math.min(checkpoint?.wordIndex ?? 0, Math.max(vocabulary.length - 1, 0)))
  const [flipped, setFlipped] = useState(checkpoint?.wordFlipped ?? false)
  const [typedWord, setTypedWord] = useState(checkpoint?.wordTypedAnswer ?? '')
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | 'revealed' | null>(checkpoint?.wordFeedback ?? null)
  const [reviewed, setReviewed] = useState<number[]>(checkpoint?.reviewedWords ?? [])
  const answerInputRef = useRef<HTMLInputElement>(null)
  const [finished, setFinished] = useState(false)
  const currentWord = vocabulary[wordIndex]

  useEffect(() => {
    if (lessonId === undefined || !onCheckpointChange) return
    onCheckpointChange(lessonId, {
      wordIndex,
      wordFlipped: flipped,
      wordTypedAnswer: typedWord,
      wordFeedback: feedback,
      reviewedWords: reviewed,
    })
  }, [lessonId, onCheckpointChange, wordIndex, flipped, typedWord, feedback, reviewed])

  if (!currentWord) return null

  const reviewedCurrent = reviewed.includes(wordIndex)
  const isLastWord = wordIndex === vocabulary.length - 1
  const reviewPercent = Math.round((reviewed.length / vocabulary.length) * 100)

  const markReviewed = () => {
    setReviewed((current) => current.includes(wordIndex) ? current : [...current, wordIndex])
  }

  const showAnswer = () => {
    setFlipped(true)
    setFeedback('revealed')
    markReviewed()
    answerInputRef.current?.focus()
  }

  const flipCard = () => {
    const revealing = !flipped
    setFlipped(revealing)
    if (revealing) {
      setFeedback((current) => current === 'correct' ? current : 'revealed')
      markReviewed()
    }
    answerInputRef.current?.focus()
  }

  const submitWord = () => {
    if (!typedWord.trim() || feedback === 'correct') return
    const correct = checkVocabularyAnswer(typedWord, currentWord.spanish)
    if (correct) {
      setFeedback('correct')
      setFlipped(true)
      markReviewed()
    } else {
      setFeedback('incorrect')
    }
  }

  const moveToWord = (nextIndex: number) => {
    setWordIndex(nextIndex)
    setFlipped(false)
    setTypedWord('')
    setFeedback(null)
    answerInputRef.current?.focus()
  }

  const nextWord = () => {
    if (!reviewedCurrent) return
    if (isLastWord) {
      if (onComplete) onComplete()
      else setFinished(true)
      return
    }
    moveToWord(wordIndex + 1)
  }

  const restart = () => {
    setWordIndex(0)
    setFlipped(false)
    setTypedWord('')
    setFeedback(null)
    setReviewed([])
    setFinished(false)
  }

  if (finished) {
    return (
      <section className="lesson-stage-card word-deck-card word-deck-complete">
        <div className="lesson-complete-mark"><CheckCircle2 size={42} /></div>
        <div className="lesson-stage-kicker">VOCABULARY REVIEW COMPLETE</div>
        <h1>Every word, reviewed.</h1>
        <p>You worked through all {vocabulary.length} words one at a time.</p>
        <div className="lesson-stage-actions">
          <button className="secondary-button" onClick={restart}><RotateCcw size={17} /> Review again</button>
        </div>
      </section>
    )
  }

  return (
    <section className="lesson-stage-card word-deck-card">
      <div className="lesson-stage-kicker"><Layers3 size={17} /> ACTIVE RECALL · VOCABULARY</div>
      <div className="lesson-stage-heading word-deck-heading">
        <div>
          <h1>{title}</h1>
          <p>{description}</p>
        </div>
        <div className="word-deck-heading-actions">
          {onShuffle && <button className="secondary-button word-deck-shuffle" onClick={onShuffle}><Shuffle size={15} /> {shuffleLabel}</button>}
          <strong>{String(wordIndex + 1).padStart(2, '0')} / {String(vocabulary.length).padStart(2, '0')}</strong>
        </div>
      </div>

      <div className="word-deck-progress-meta">
        <span>WORD {String(wordIndex + 1).padStart(2, '0')} OF {String(vocabulary.length).padStart(2, '0')}</span>
        <span>{reviewed.length} REVIEWED</span>
      </div>
      <div className="word-deck-progress-track"><span style={{ width: reviewPercent + '%' }} /></div>

      <p className="word-card-instruction">Enter: check · Ctrl+Enter: reveal · Enter or →: next · ←: previous</p>
      <div className="word-card-viewport">
        <button
          type="button"
          className={'word-flip-card' + (flipped ? ' is-flipped' : '')}
          onClick={flipCard}
          aria-pressed={flipped}
          aria-keyshortcuts="Space"
          aria-label={flipped ? 'Show the English meaning' : 'Reveal the Spanish word'}
        >
          <span className="word-card-inner">
            <span className="word-card-face word-card-front">
              <span className="word-card-symbol" aria-hidden="true">{currentWord.symbol}</span>
              {currentWord.context && <span className="word-card-context">{renderLessonCopy(currentWord.context)}</span>}
              <span className="word-card-side-label">ENGLISH MEANING</span>
              <span className="word-card-primary">{renderLessonCopy(currentWord.english)}</span>
              <span className="word-card-flip-prompt">Press Space to flip · Spanish on the back</span>
            </span>
            <span className="word-card-face word-card-back">
              <span className="word-card-side-label">SPANISH</span>
              <span className="word-card-spanish">{renderLessonCopy(currentWord.spanish)}</span>
              {renderPronunciation(currentWord.spanish)}
              <span className="word-card-english">{renderLessonCopy(currentWord.english)}</span>
              <span className="word-card-flip-prompt">Press Space to return to the prompt</span>
            </span>
          </span>
        </button>
      </div>

      <div className="word-recall-panel">
        <label htmlFor="word-recall-input">TYPE THE SPANISH WORD YOU REMEMBER</label>
        <div className="word-answer-row">
          <input
            id="word-recall-input"
            ref={answerInputRef}
            className="word-answer-input"
            aria-keyshortcuts="Enter Control+Enter ArrowLeft ArrowRight"
            type="text"
            value={typedWord}
            onChange={(event) => {
              setTypedWord(event.target.value)
              if (feedback !== null) {
                setFeedback(null)
                setFlipped(false)
                setReviewed((current) => current.filter((index) => index !== wordIndex))
              }
            }}
            onKeyDown={(event) => {
              if (event.repeat) return
              const answerChecked = feedback === 'correct' || feedback === 'revealed'
              if (event.key === 'Enter' && event.ctrlKey && !answerChecked) {
                event.preventDefault()
                showAnswer()
                return
              }
              if (answerChecked && event.key === 'ArrowLeft' && wordIndex > 0) {
                event.preventDefault()
                moveToWord(wordIndex - 1)
                answerInputRef.current?.focus()
                return
              }
              if (answerChecked && (event.key === 'Enter' || event.key === 'ArrowRight')) {
                event.preventDefault()
                nextWord()
                return
              }
              if (event.key === 'Enter') {
                event.preventDefault()
                submitWord()
              }
            }}
            placeholder="Type in Spanish…"
            autoComplete="off"
            autoCapitalize="none"
            spellCheck={false}
          />
          <button
            className="primary-button word-check-button"
            onClick={() => feedback === 'correct' || feedback === 'revealed' ? nextWord() : submitWord()}
            disabled={!typedWord.trim() && feedback !== 'correct' && feedback !== 'revealed'}
          >
            {feedback === 'correct' || feedback === 'revealed' ? 'Next word' : 'Check word'} <ArrowRight size={18} />
          </button>
        </div>
        {feedback === 'correct' && <p className="word-recall-feedback is-correct" role="status"><CheckCircle2 size={17} /> Correct. Press Enter or → for the next word.</p>}
        {feedback === 'incorrect' && <p className="word-recall-feedback is-incorrect" role="status"><CircleHelp size={17} /> Not quite. Correct your answer and press Enter, or reveal it.</p>}
        {feedback === 'revealed' && <p className="word-recall-feedback" role="status">Answer revealed. Press Enter or → for the next word.</p>}
        <button className="text-button word-reveal-button" onClick={showAnswer}>I don't know yet — reveal answer</button>
      </div>

      <div className="word-deck-actions">
        <button className="secondary-button" onClick={() => moveToWord(wordIndex - 1)} disabled={wordIndex === 0}>
          <ArrowLeft size={17} /> Previous
        </button>
        <span>{reviewedCurrent ? 'Enter ↵ or → to continue' : 'Enter ↵ to check your answer'}</span>
        <button className="primary-button" onClick={nextWord} disabled={!reviewedCurrent}>
          {isLastWord ? (onComplete ? 'Start practice' : 'Finish review') : 'Next word'} <ArrowRight size={18} />
        </button>
      </div>
    </section>
  )
}

const LAST_VOCABULARY_CARD_KEY = 'rioplatense-vocabulary-last-card'
const LAST_VOCABULARY_MIX_KEY = 'rioplatense-vocabulary-last-mix'

function shuffleVocabularyForMenu(cards: VocabularyCard[], count?: number): VocabularyCard[] {
  let previousFirstCardId: string | null = null
  let recentlySeenIds: string[] = []
  try {
    previousFirstCardId = window.localStorage.getItem(LAST_VOCABULARY_CARD_KEY)
    if (count !== undefined) {
      const savedMix = window.localStorage.getItem(LAST_VOCABULARY_MIX_KEY)
      const parsedMix: unknown = savedMix ? JSON.parse(savedMix) : []
      if (Array.isArray(parsedMix)) recentlySeenIds = parsedMix.filter((id): id is string => typeof id === 'string')
    }
  } catch {
    // Randomization still works when browser storage is unavailable or malformed.
  }

  const shuffled = count === undefined
    ? shuffleVocabularyCards(cards, previousFirstCardId)
    : sampleVocabularyCards(cards, count, previousFirstCardId, Math.random, recentlySeenIds)
  try {
    if (shuffled[0]) window.localStorage.setItem(LAST_VOCABULARY_CARD_KEY, shuffled[0].id)
    if (count !== undefined) window.localStorage.setItem(LAST_VOCABULARY_MIX_KEY, JSON.stringify(shuffled.map((card) => card.id)))
  } catch {
    // Persistent rotation markers are an enhancement, not a requirement.
  }
  return shuffled
}

function remixVocabularyOrder(cards: VocabularyCard[]): VocabularyCard[] {
  let previousFirstCardId: string | null = null
  try {
    previousFirstCardId = window.localStorage.getItem(LAST_VOCABULARY_CARD_KEY)
  } catch {
    // Randomization still works when browser storage is unavailable.
  }

  const shuffled = shuffleVocabularyCards(cards, previousFirstCardId)
  try {
    if (shuffled[0]) window.localStorage.setItem(LAST_VOCABULARY_CARD_KEY, shuffled[0].id)
  } catch {
    // Persistent rotation markers are an enhancement, not a requirement.
  }
  return shuffled
}

type VocabularyMixSize = 10 | 20 | 40 | 'all'
type VocabularyDeckSelection = {
  title: string
  description: string
  vocabulary: VocabularyCard[]
}

function VocabularyPage() {
  const folders = useMemo(() => getVocabularyFolders(), [])
  const allCards = useMemo(() => folders.flatMap((folder) => folder.cards), [folders])
  const themes = useMemo(() => [...new Map(folders.map((folder) => [folder.chapterId, {
    id: folder.chapterId,
    title: folder.chapterTitle,
  }])).values()].map((theme) => ({
    ...theme,
    cardCount: folders
      .filter((folder) => folder.chapterId === theme.id)
      .reduce((total, folder) => total + folder.cards.length, 0),
  })), [folders])

  const [selectedThemeId, setSelectedThemeId] = useState('all')
  const [selectedFolderId, setSelectedFolderId] = useState('all')
  const [mixSize, setMixSize] = useState<VocabularyMixSize>(20)
  const [deckVersion, setDeckVersion] = useState(0)

  const topicFolders = selectedThemeId === 'all'
    ? folders
    : folders.filter((folder) => folder.chapterId === selectedThemeId)
  const filteredCards = useMemo(() => filterVocabularyCards(allCards, {
    chapterId: selectedThemeId === 'all' ? null : selectedThemeId,
    folderId: selectedFolderId === 'all' ? null : selectedFolderId,
  }), [allCards, selectedThemeId, selectedFolderId])
  const selectedTheme = themes.find((theme) => theme.id === selectedThemeId)
  const selectedFolder = folders.find((folder) => folder.id === selectedFolderId)

  const createDeck = (cards: VocabularyCard[], size: VocabularyMixSize, themeLabel: string, topicLabel: string): VocabularyDeckSelection => {
    const vocabulary = size === 'all'
      ? shuffleVocabularyForMenu(cards)
      : shuffleVocabularyForMenu(cards, Math.min(size, cards.length))
    return {
      title: (size === 'all' ? 'Complete set' : 'Random mix') + ' · ' + vocabulary.length + ' cards',
      description: themeLabel + ' · ' + topicLabel + ' · ' + vocabulary.length + ' cards selected from ' + cards.length + ' matching cards.',
      vocabulary,
    }
  }

  const [activeDeck, setActiveDeck] = useState<VocabularyDeckSelection>(() =>
    createDeck(allCards, 20, 'All themes', 'All topics'),
  )
  const appliedFilterKey = useRef(`${selectedThemeId}|${selectedFolderId}|${mixSize}`)

  useEffect(() => {
    const nextFilterKey = `${selectedThemeId}|${selectedFolderId}|${mixSize}`
    if (appliedFilterKey.current === nextFilterKey) return
    appliedFilterKey.current = nextFilterKey

    setActiveDeck(createDeck(
      filteredCards,
      mixSize,
      selectedTheme?.title ?? 'All themes',
      selectedFolder?.title ?? 'All topics',
    ))
    setDeckVersion((version) => version + 1)
  }, [filteredCards, mixSize, selectedThemeId, selectedFolderId, selectedTheme?.title, selectedFolder?.title])

  const remixDeck = () => {
    if (activeDeck.vocabulary.length < 2) return
    setActiveDeck({
      ...activeDeck,
      vocabulary: remixVocabularyOrder(activeDeck.vocabulary),
    })
    setDeckVersion((version) => version + 1)
  }

  return (
    <>
      <div className="page-heading-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> BUILD YOUR WORD BANK</div>
          <h1>Vocabulary <em>practice.</em></h1>
          <p>Choose a theme, topic and deck size to update the cards automatically. Remix changes their order only.</p>
        </div>
        <div className="vocab-count-bubble"><strong>{allCards.length}</strong><span>CARDS</span></div>
      </div>

      <section className="vocab-library" aria-label="Vocabulary filters">
        <div className="vocab-library-heading">
          <div>
            <span className="eyebrow"><Folder size={14} /> VOCABULARY LIBRARY</span>
            <h2>Build a deck</h2>
            <p>{themes.length} themes · {folders.length} topics · {allCards.length} cards</p>
          </div>
          <div className="vocab-library-card-count" aria-live="polite">
            <strong>{filteredCards.length}</strong>
            <span>CARDS IN FILTER</span>
          </div>
        </div>

        <div className="vocab-theme-filters" role="group" aria-label="Filter vocabulary by theme">
          <button
            type="button"
            className={'vocab-theme-filter' + (selectedThemeId === 'all' ? ' is-active' : '')}
            aria-pressed={selectedThemeId === 'all'}
            onClick={() => { setSelectedThemeId('all'); setSelectedFolderId('all') }}
          >
            <span>All themes</span><small>{allCards.length}</small>
          </button>
          {themes.map((theme) => (
            <button
              type="button"
              key={theme.id}
              className={'vocab-theme-filter' + (selectedThemeId === theme.id ? ' is-active' : '')}
              aria-pressed={selectedThemeId === theme.id}
              onClick={() => { setSelectedThemeId(theme.id); setSelectedFolderId('all') }}
            >
              <span>{theme.title}</span><small>{theme.cardCount}</small>
            </button>
          ))}
        </div>

        <div className="vocab-filter-controls">
          <label className="vocab-filter-field">
            <span>TOPIC / FOLDER</span>
            <select value={selectedFolderId} onChange={(event) => setSelectedFolderId(event.target.value)}>
              <option value="all">All topics</option>
              {topicFolders.map((folder) => (
                <option value={folder.id} key={folder.id}>{folder.title} · {folder.cards.length}</option>
              ))}
            </select>
          </label>
          <label className="vocab-filter-field">
            <span>DECK SIZE</span>
            <select value={mixSize} onChange={(event) => setMixSize(event.target.value === 'all' ? 'all' : Number(event.target.value) as 10 | 20 | 40)}>
              <option value={10}>10 cards</option>
              <option value={20}>20 cards</option>
              <option value={40}>40 cards</option>
              <option value="all">All matching cards</option>
            </select>
          </label>
          <div className="vocab-remix-meta" aria-live="polite">
            <strong>{activeDeck.vocabulary.length}</strong>
            <span>cards in deck</span>
          </div>
          <button type="button" className="primary-button vocab-remix-button" onClick={remixDeck} disabled={activeDeck.vocabulary.length < 2}>
            <Shuffle size={16} /> Remix
          </button>
        </div>
      </section>

      <section className="vocab-active-deck">
        <div className="vocab-active-heading">
          <div>
            <span className="eyebrow">CURRENT DECK</span>
            <h2>{activeDeck.title}</h2>
          </div>
          <span>{activeDeck.vocabulary.length} cards</span>
        </div>
        <VocabularyDeck
          key={deckVersion}
          vocabulary={activeDeck.vocabulary}
          title="One word at a time"
          description={activeDeck.description}
        />
      </section>
    </>
  )
}

function ProgressPage({ progress, accuracy, onReset, onOpenLesson }: { progress: Progress; accuracy: number; onReset: () => void; onOpenLesson: (id: number) => void }) {
  const completed = progress.completedLessons.length
  const recentMistakes = progress.mistakes.slice(0, 8)
  const unaidedAttempts = Math.max(0, progress.attempts - progress.assistedAttempts)
  const unaidedCorrect = Math.max(0, progress.correct - progress.assistedCorrect)
  const unaidedAccuracy = unaidedAttempts ? Math.round((unaidedCorrect / unaidedAttempts) * 100) : 0
  return <>
    <div className="page-heading-row"><div><div className="eyebrow"><span className="eyebrow-line" /> YOUR LEARNING DATA</div><h1>Progress <em>report.</em></h1><p>Your progress is stored locally in this browser. No account is required.</p></div><button className="quiet-button" onClick={onReset}><RotateCcw size={14} /> Reset progress</button></div>
    <div className="progress-summary-grid"><div className="progress-summary-card"><div className="eyebrow">LESSONS COMPLETED</div><div className="big-stat">{completed}<span> / {lessons.length}</span></div><div className="progress-line"><span style={{ width: `${(completed / lessons.length) * 100}%` }} /></div></div><div className="progress-summary-card"><div className="eyebrow">ANSWER ACCURACY</div><div className="big-stat">{accuracy}<span>%</span></div><p>{progress.attempts} total attempts · {progress.assistedAttempts} clue-assisted</p><p>Unaided accuracy: {unaidedAccuracy}% ({unaidedCorrect}/{unaidedAttempts})</p></div><div className="progress-summary-card"><div className="eyebrow">ITEMS TO REVIEW</div><div className="big-stat">{progress.mistakes.length}<span></span></div><p>Recent incorrect answers saved</p></div></div>
    <section className="content-panel progress-course-panel">
      <div className="panel-heading"><span className="panel-number">01</span><div><div className="eyebrow">COURSE STATUS</div><h2>Chapter completion</h2></div></div>
      <CourseOutline
        variant="progress"
        completedLessonIds={progress.completedLessons}
        onOpenLesson={onOpenLesson}
      />
    </section>
    <section className="content-panel mistakes-panel"><div className="panel-heading"><span className="panel-number">02</span><div><div className="eyebrow">REVIEW MATERIAL</div><h2>Recent mistakes</h2></div></div>{recentMistakes.length ? <div className="mistake-list">{recentMistakes.map((mistake, index) => {
      const mistakeLesson = lessons.find((lesson) => lesson.id === mistake.lessonId)
      return <div className="mistake-row" key={`${mistake.at}-${index}`}>
        <div className="mistake-mark"><X size={14} /></div>
        <div className="mistake-copy">
          <strong>{renderLessonCopy(mistake.prompt, mistakeLesson)}</strong>
          <span>Your answer: {mistake.given ? renderSpanishAnswer(mistake.given, mistakeLesson) : '—'} · {mistake.cluesUsed ? `used ${mistake.cluesUsed} clues` : 'no clues used'}</span>
        </div>
        <div className="mistake-expected">
          <small>EXPECTED</small>
          <strong>{renderSpanishAnswer(mistake.expected, mistakeLesson)}</strong>
        </div>
      </div>
    })}</div> : <div className="empty-state"><div className="empty-state-icon"><CheckCircle2 size={22} /></div><strong>No recorded mistakes yet</strong><span>Incorrect exercise answers will appear here for review.</span></div>}</section>
  </>
}

function findSourceReviewExercise(item: ReviewItem | null): Exercise | undefined {
  if (!item) return undefined
  const match = /^(\d+):(practice|test):(\d+)$/u.exec(item.id)
  if (!match) return undefined
  const lesson = lessons.find((candidate) => candidate.id === Number(match[1]))
  const index = Number(match[3])
  if (!lesson || !Number.isInteger(index)) return undefined
  return match[2] === 'practice' ? lesson.exercises[index] : lesson.testExercises[index]
}

function ReviewPage({ items, onResult }: {
  items: ReviewItem[]
  onResult: (itemId: string, correct: boolean) => void
}) {
  const dueItems = getDueReviewItems(items)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [answer, setAnswer] = useState('')
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [reviewedCount, setReviewedCount] = useState(0)
  const answerRef = useRef<HTMLTextAreaElement>(null)
  const firstReviewWordRef = useRef<HTMLButtonElement>(null)
  const item = items.find((candidate) => candidate.id === activeId) ?? null
  const itemLesson = item ? lessons.find((lesson) => lesson.id === item.lessonId) : undefined
  const sourceExercise = findSourceReviewExercise(item)
  const reviewMode = item?.mode ?? sourceExercise?.mode
  const reviewWordBank = item?.wordBank ?? sourceExercise?.wordBank ?? []
  const selectedReviewBankIndexes = reviewMode === 'build'
    ? selectedWordBankIndexes(answer, reviewWordBank)
    : []
  const selectedReviewBankIndexSet = new Set(selectedReviewBankIndexes)
  const reviewAnswerReady = reviewMode === 'build'
    ? selectedReviewBankIndexes.length > 0 && Boolean(item?.answers[0]) && checkAnswer(answer, [item?.answers[0] ?? ''])
    : Boolean(answer.trim())

  useEffect(() => {
    if (!activeId && dueItems.length > 0) setActiveId(dueItems[0].id)
  }, [activeId, dueItems])

  useEffect(() => {
    if (!item || feedback) return
    if (reviewMode === 'build') firstReviewWordRef.current?.focus()
    else answerRef.current?.focus()
  }, [activeId, item, feedback, reviewMode])

  const submit = () => {
    if (!item || !reviewAnswerReady || feedback) return
    const correct = checkAnswer(answer, item.answers)
    setFeedback({ correct, explanation: item.explanation, expected: item.answers[0] })
    onResult(item.id, correct)
  }

  const continueReview = () => {
    if (!item || !feedback) return
    const nextItem = getDueReviewItems(items).find((candidate) => candidate.id !== item.id)
    setReviewedCount((count) => count + 1)
    setActiveId(nextItem?.id ?? null)
    setAnswer('')
    setFeedback(null)
  }

  const nextScheduled = items
    .filter((candidate) => candidate.dueAt > Date.now())
    .sort((a, b) => a.dueAt - b.dueAt)[0]
  const nextScheduledLabel = nextScheduled
    ? new Date(nextScheduled.dueAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
    : null

  return (
    <div className="review-page">
      <div className="page-heading-row">
        <div>
          <div className="eyebrow"><span className="eyebrow-line" /> SPACED RETRIEVAL</div>
          <h1>Review <em>what you learned.</em></h1>
          <p>Produce the answer from memory. Correct answers move to a longer interval; missed answers return sooner.</p>
        </div>
        <div className="vocab-count-bubble"><strong>{dueItems.length}</strong><span>DUE NOW</span></div>
      </div>

      {item && feedback ? (
        <section className="lesson-stage-card review-session-card">
          <div className="lesson-stage-kicker">REVIEW FEEDBACK · {lessons.find((lesson) => lesson.id === item.lessonId)?.title ?? 'COURSE'}</div>
          <h2>{renderLessonCopy(item.prompt, itemLesson)}</h2>
          <div className={'practice-feedback ' + (feedback.correct ? 'is-correct' : 'is-incorrect')} role="status">
            <div className="practice-feedback-title">
              {feedback.correct ? <><CheckCircle2 size={23} /> Correct</> : <><CircleHelp size={23} /> Not quite</>}
            </div>
            {!feedback.correct && <div className="practice-correct-answer"><span>Expected answer</span><strong>{renderSpanishAnswer(feedback.expected, itemLesson)}</strong></div>}
            <p>{renderLessonCopy(feedback.explanation, itemLesson)}</p>
            <p className="review-interval-note">
              {feedback.correct ? 'Next review: in ' + item.intervalDays + ' days.' : 'This item has been reset to a one-day interval.'}
            </p>
          </div>
          <div className="lesson-stage-actions">
            <span>{reviewedCount + 1} reviewed this session</span>
            <button className="primary-button" onClick={continueReview}>Continue <ArrowRight size={18} /></button>
          </div>
        </section>
      ) : item ? (
        <section className="lesson-stage-card review-session-card">
          <div className="practice-stage-meta">
            <span>ITEM {String(reviewedCount + 1).padStart(2, '0')} · {lessons.find((lesson) => lesson.id === item.lessonId)?.title ?? 'COURSE'}</span>
            <span>{dueItems.length} DUE</span>
          </div>
          <div className="lesson-stage-kicker">{reviewMode === 'build' ? 'BUILD FROM THE WORD BANK' : 'RECALL WITHOUT HINTS'}</div>
          <h1 className="practice-question">{renderLessonCopy(item.prompt, itemLesson)}</h1>
          {reviewMode === 'build' ? (
            <div className="word-build" role="group" aria-label="Build the review answer from the word bank">
              <div className="word-build-heading">Your answer</div>
              <div className="word-build-selected" aria-live="polite">
                {selectedReviewBankIndexes.length === 0 ? (
                  <span className="word-build-empty">Choose the words in order.</span>
                ) : selectedReviewBankIndexes.map((bankIndex) => (
                  <button
                    key={bankIndex}
                    type="button"
                    className="word-build-selected-token"
                    aria-label={'Remove ' + (reviewWordBank[bankIndex] ?? 'word')}
                    onClick={() => {
                      const nextIndexes = selectedReviewBankIndexes.filter((index) => index !== bankIndex)
                      setAnswer(nextIndexes.map((index) => reviewWordBank[index] ?? '').join(' '))
                    }}
                  >
                    {renderLessonCopy(reviewWordBank[bankIndex] ?? '', itemLesson, undefined, false, true, false)} <X size={13} />
                  </button>
                ))}
              </div>
              <div className="word-build-heading">Word bank</div>
              <div className="word-build-options">
                {reviewWordBank.map((word, index) => selectedReviewBankIndexSet.has(index) ? null : (
                  <button
                    key={index}
                    ref={selectedReviewBankIndexes.length === 0 && index === reviewWordBank.findIndex((_, candidateIndex) => !selectedReviewBankIndexSet.has(candidateIndex)) ? firstReviewWordRef : undefined}
                    type="button"
                    className="word-build-option"
                    onClick={() => {
                      const nextIndexes = [...selectedReviewBankIndexes, index]
                      setAnswer(nextIndexes.map((bankIndex) => reviewWordBank[bankIndex] ?? '').join(' '))
                    }}
                  >
                    {renderLessonCopy(word, itemLesson, undefined, false, true, false)}
                  </button>
                ))}
              </div>
              <div className="word-build-footer">
                <span>Tap a selected word to remove it.</span>
                <button type="button" className="word-build-clear" onClick={() => setAnswer('')} disabled={!answer.trim()}>Clear</button>
              </div>
            </div>
          ) : (
            <>
              <textarea
                ref={answerRef}
                className="practice-answer-input"
                value={answer}
                onChange={(event) => setAnswer(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' && !event.shiftKey && !event.repeat) {
                    event.preventDefault()
                    submit()
                  }
                }}
                placeholder="Type your answer from memory…"
                rows={2}
                aria-label="Your review answer"
              />
              <p className="practice-keyboard-hint">Press Enter to check · Shift+Enter for a new line</p>
            </>
          )}
          <button className="primary-button practice-submit" disabled={!reviewAnswerReady} onClick={submit}>Check answer <ArrowRight size={19} /></button>
        </section>
      ) : (
        <section className="lesson-stage-card review-session-card review-empty-card">
          <div className="lesson-complete-mark"><CheckCircle2 size={42} /></div>
          <div className="lesson-stage-kicker">{items.length ? 'REVIEW SCHEDULE' : 'NO REVIEW ITEMS YET'}</div>
          <h2>{items.length ? 'Nothing is due right now.' : 'Complete a lesson to start review.'}</h2>
          <p>{items.length
            ? nextScheduledLabel ? 'Your next scheduled review is ' + nextScheduledLabel + '.' : 'There are no future review items scheduled.'
            : 'After you finish a lesson and its mixed test, its questions will return here for spaced retrieval.'}</p>
          {reviewedCount > 0 && <p>Session complete: {reviewedCount} items reviewed.</p>}
        </section>
      )}
    </div>
  )
}

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>
}

export default App
