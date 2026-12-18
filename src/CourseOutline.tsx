import { useEffect, useState } from 'react'
import { Check, ChevronDown, ChevronRight, Layers3 } from 'lucide-react'
import { curriculumChapters, curriculumLevels, curriculumUnits } from './curriculum'
import { lessons } from './data'

type CourseOutlineProps = {
  completedLessonIds: number[]
  onOpenLesson: (lessonId: number) => void
  activeLessonId?: number
  variant?: 'overview' | 'sidebar' | 'progress'
}

export function CourseOutline({ completedLessonIds, onOpenLesson, activeLessonId, variant = 'overview' }: CourseOutlineProps) {
  const completed = new Set(completedLessonIds)
  const activeChapter = curriculumChapters.find((chapter) =>
    chapter.unitIds.some((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds.includes(activeLessonId ?? -1)),
  )
  const firstIncompleteChapter = curriculumChapters.find((chapter) =>
    chapter.unitIds.some((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds.some((id) => !completed.has(id))),
  )
  const initialChapterId = activeChapter?.id ?? firstIncompleteChapter?.id ?? curriculumChapters[0]?.id ?? null
  const initialChapter = curriculumChapters.find((chapter) => chapter.id === initialChapterId)
  const initialUnitId = initialChapter?.unitIds.find((unitId) => {
    const unit = curriculumUnits.find((item) => item.id === unitId)
    return unit?.lessonIds.includes(activeLessonId ?? -1) || unit?.lessonIds.some((id) => !completed.has(id))
  }) ?? initialChapter?.unitIds[0] ?? null
  const [expandedChapterId, setExpandedChapterId] = useState<string | null>(initialChapterId)
  const [expandedUnitId, setExpandedUnitId] = useState<string | null>(initialUnitId)
  useEffect(() => {
    if (activeLessonId === undefined) return
    const chapter = curriculumChapters.find((item) => item.unitIds.some((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds.includes(activeLessonId)))
    const unit = curriculumUnits.find((item) => item.lessonIds.includes(activeLessonId))
    if (chapter) setExpandedChapterId(chapter.id)
    if (unit) setExpandedUnitId(unit.id)
  }, [activeLessonId])
  const isCompact = variant === 'sidebar'
  const isProgress = variant === 'progress'

  return (
    <div className={`course-outline ${isCompact ? 'is-compact' : ''} ${isProgress ? 'is-progress' : ''}`}>
      {curriculumLevels.filter((level) => level.status === 'active').map((level) => {
        const levelChapters = curriculumChapters.filter((chapter) => level.chapterIds.includes(chapter.id))
        const levelLessonIds = levelChapters.flatMap((chapter) => chapter.unitIds.flatMap((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds ?? []))
        const levelDone = levelLessonIds.filter((id) => completed.has(id)).length
        return (
          <div className="course-level" key={level.id}>
            {!isCompact && (
              <div className="course-level-heading">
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
              return (
                <section className="course-chapter" key={chapter.id}>
                  <button
                    type="button"
                    className={`course-chapter-toggle ${chapterOpen ? 'is-open' : ''}`}
                    aria-expanded={chapterOpen}
                    onClick={() => {
                      const open = expandedChapterId !== chapter.id
                      setExpandedChapterId(open ? chapter.id : null)
                      if (open) setExpandedUnitId(chapter.unitIds[0] ?? null)
                    }}
                  >
                    <span className="course-chapter-order">{String(chapter.order).padStart(2, '0')}</span>
                    <span className="course-chapter-title">{chapter.title}</span>
                    <span className="course-chapter-count">{chapterDone}/{chapterLessonIds.length}</span>
                    {chapterOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                  </button>
                  {!isCompact && <p className="course-chapter-description">{chapter.description}</p>}
                  {chapterOpen && (
                    <div className="course-unit-list">
                      {chapterUnits.map((unit) => {
                        const unitDone = unit.lessonIds.filter((id) => completed.has(id)).length
                        const unitOpen = expandedUnitId === unit.id
                        return (
                          <div className="course-unit" key={unit.id}>
                            <button
                              type="button"
                              className={`course-unit-toggle ${unitOpen ? 'is-open' : ''}`}
                              aria-expanded={unitOpen}
                              onClick={() => setExpandedUnitId(unitOpen ? null : unit.id)}
                            >
                              <span>{unit.title}</span>
                              <small>{unitDone}/{unit.lessonIds.length}</small>
                            </button>
                            {!isCompact && <p className="course-unit-description">{unit.description}</p>}
                            {unitOpen && (
                              <div className="course-lesson-list">
                                {unit.lessonIds.map((lessonId) => {
                                  const lesson = lessons.find((item) => item.id === lessonId)
                                  if (!lesson) return null
                                  const isDone = completed.has(lessonId)
                                  const isActive = activeLessonId === lessonId
                                  return (
                                    <button
                                      type="button"
                                      key={lessonId}
                                      className={`course-lesson-link ${isActive ? 'is-active' : ''} ${isDone ? 'is-done' : ''}`}
                                      onClick={() => onOpenLesson(lessonId)}
                                    >
                                      <span className="course-lesson-status">{isDone ? <Check size={13} /> : String(lessonId).padStart(2, '0')}</span>
                                      <span className="course-lesson-title">{lesson.title}</span>
                                      {!isCompact && <small>{lesson.duration}</small>}
                                    </button>
                                  )
                                })}
                              </div>
                            )}
                          </div>
                        )
                      })}
                    </div>
                  )}
                </section>
              )
            })}
          </div>
        )
      })}
      {!isCompact && (
        <div className="course-outline-note">
          <Layers3 size={15} />
          <span>Open a chapter, then a unit, to see its lessons.</span>
        </div>
      )}
    </div>
  )
}
