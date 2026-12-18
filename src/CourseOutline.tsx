import { useEffect, useState } from 'react'
import { Check, ChevronDown, ChevronRight, Lock } from 'lucide-react'
import { curriculumChapters, curriculumLevels, curriculumUnits, getOrderedLessonIds, isLessonUnlocked } from './curriculum'
import { lessons } from './data'

type CourseOutlineProps = {
  completedLessonIds: number[]
  onOpenLesson: (lessonId: number) => void
  activeLessonId?: number
  variant?: 'overview' | 'sidebar' | 'progress'
}

export function CourseOutline({ completedLessonIds, onOpenLesson, activeLessonId, variant = 'overview' }: CourseOutlineProps) {
  const completed = new Set(completedLessonIds)
  const sequenceByLessonId = new Map(getOrderedLessonIds().map((id, index) => [id, index + 1]))
  const activeChapter = curriculumChapters.find((chapter) =>
    chapter.unitIds.some((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds.includes(activeLessonId ?? -1)),
  )
  const firstIncompleteChapter = curriculumChapters.find((chapter) =>
    chapter.unitIds.some((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds.some((id) => !completed.has(id))),
  )
  const initialChapterId = activeChapter?.id ?? firstIncompleteChapter?.id ?? curriculumChapters[0]?.id ?? null
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(initialChapterId)

  useEffect(() => {
    if (activeLessonId === undefined) return
    const chapter = curriculumChapters.find((item) =>
      item.unitIds.some((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds.includes(activeLessonId)),
    )
    if (chapter) setExpandedChapterId(chapter.id)
  }, [activeLessonId])

  const isCompact = variant === 'sidebar'
  const isProgress = variant === 'progress'

  return (
    <div className={`curriculum-outline ${isCompact ? 'is-compact' : ''} ${isProgress ? 'is-progress' : ''}`}>
      {curriculumLevels.filter((level) => level.status === 'active').map((level) => {
        const levelChapters = curriculumChapters.filter((chapter) => level.chapterIds.includes(chapter.id))
        const levelLessonIds = levelChapters.flatMap((chapter) =>
          chapter.unitIds.flatMap((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds ?? []),
        )
        const levelDone = levelLessonIds.filter((id) => completed.has(id)).length

        return (
          <div className="curriculum-level" key={level.id}>
            {!isCompact && (
              <div className="curriculum-level-heading">
                <span>{level.code} · {level.title}</span>
                <small>{levelDone} / {levelLessonIds.length} lessons</small>
              </div>
            )}

            {levelChapters.map((chapter) => {
              const chapterUnits = chapter.unitIds.flatMap((unitId) => {
                const unit = curriculumUnits.find((item) => item.id === unitId)
                return unit ? [unit] : []
              })
              const chapterLessonIds = chapterUnits.flatMap((unit) => unit.lessonIds)
              const chapterDone = chapterLessonIds.filter((id) => completed.has(id)).length
              const chapterOpen = expandedChapterId === chapter.id
              const chapterContentId = `curriculum-chapter-${chapter.id}`

              return (
                <section className="curriculum-chapter" key={chapter.id}>
                  <button
                    type="button"
                    className={`curriculum-chapter-toggle ${chapterOpen ? 'is-open' : ''}`}
                    aria-expanded={chapterOpen}
                    aria-controls={chapterContentId}
                    onClick={() => setExpandedChapterId(chapterOpen ? null : chapter.id)}
                  >
                    <span className="curriculum-chapter-order">{String(chapter.order).padStart(2, '0')}</span>
                    <span className="curriculum-chapter-title">{chapter.title}</span>
                    <span className="curriculum-chapter-progress">{chapterDone}/{chapterLessonIds.length}</span>
                    {chapterOpen ? <ChevronDown size={16} aria-hidden="true" /> : <ChevronRight size={16} aria-hidden="true" />}
                  </button>

                  {chapterOpen && (
                    <div className="curriculum-chapter-content" id={chapterContentId}>
                      {chapterUnits.map((unit) => (
                        <section className="curriculum-unit" key={unit.id}>
                          <div className="curriculum-unit-heading">
                            <span>{unit.title}</span>
                            <span className="curriculum-unit-divider" aria-hidden="true" />
                          </div>

                          <div className="curriculum-lesson-list">
                            {unit.lessonIds.map((lessonId) => {
                              const lesson = lessons.find((item) => item.id === lessonId)
                              if (!lesson) return null

                              const isDone = completed.has(lessonId)
                              const isLocked = !isLessonUnlocked(lessonId, completedLessonIds)
                              const isActive = activeLessonId === lessonId

                              return (
                                <button
                                  type="button"
                                  key={lessonId}
                                  className={`curriculum-lesson-link ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''} ${isLocked ? 'is-locked' : ''}`}
                                  aria-current={isActive ? 'page' : undefined}
                                  aria-label={isLocked ? `Lesson ${sequenceByLessonId.get(lessonId) ?? lessonId}: ${lesson.title}. Locked. Complete the previous lesson to unlock.` : `Lesson ${sequenceByLessonId.get(lessonId) ?? lessonId}: ${lesson.title}`}
                                  title={isLocked ? 'Complete the previous lesson to unlock' : undefined}
                                  disabled={isLocked}
                                  onClick={() => onOpenLesson(lessonId)}
                                >
                                  <span
                                    className={`curriculum-lesson-progress ${isDone ? 'is-done' : ''}`}
                                    aria-label={isDone ? 'Completed' : isLocked ? 'Locked' : 'Available'}
                                    title={isDone ? 'Completed' : isLocked ? 'Locked — complete the previous lesson' : 'Available'}
                                  >
                                    {isDone ? <Check size={12} aria-hidden="true" /> : isLocked ? <Lock size={11} aria-hidden="true" /> : null}
                                  </span>
                                  <span className="curriculum-lesson-number">{String(sequenceByLessonId.get(lessonId) ?? lessonId).padStart(2, '0')}</span>
                                  <span className="curriculum-lesson-title">{lesson.title}</span>
                                </button>
                              )
                            })}
                          </div>
                        </section>
                      ))}
                    </div>
                  )}
                </section>
              )
            })}
          </div>
        )
      })}
      {!isCompact && (
        <p className="curriculum-outline-note">Expand a chapter to view its units and lessons.</p>
      )}
    </div>
  )
}
