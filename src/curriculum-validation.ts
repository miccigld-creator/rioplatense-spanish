import { lessons, type Lesson } from './data.ts'
import { curriculumDefinition, type CurriculumDefinition } from './curriculum.ts'
import { getAuthoredTestClueKeys, getExerciseClues } from './exercise-clues.ts'

export type CurriculumIssue = { code: string; path: string; message: string }

const duplicates = (values: string[]) => values.filter((value, index) => values.indexOf(value) !== index)
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim()
const containsCompleteAnswer = (text: string, answer: string) => {
  const normalizedText = normalize(text)
  const normalizedAnswer = normalize(answer)
  if (!normalizedAnswer) return false
  const escapedPhrase = normalizedAnswer
    .split(' ')
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim()'))
    .join('\\s+')
  return new RegExp(`(?:^|\\s)${escapedPhrase}(?:$|\\s)`).test(normalizedText)
}

export function validateCurriculum(
  sourceLessons: Lesson[] = lessons,
  definition: CurriculumDefinition = curriculumDefinition,
): CurriculumIssue[] {
  const issues: CurriculumIssue[] = []
  const add = (code: string, path: string, message: string) => issues.push({ code, path, message })
  const unique = (kind: string, ids: string[]) => {
    for (const id of duplicates(ids)) add('duplicate-id', kind, `Duplicate ${kind} ID: ${id}`)
  }

  unique('lesson', sourceLessons.map((item) => String(item.id)))
  unique('level', definition.levels.map((item) => item.id))
  unique('chapter', definition.chapters.map((item) => item.id))
  unique('unit', definition.units.map((item) => item.id))
  unique('concept', definition.concepts.map((item) => item.id))
  unique('lesson-plan', definition.plans.map((item) => String(item.lessonId)))

  const levels = new Map(definition.levels.map((item) => [item.id, item]))
  const chapters = new Map(definition.chapters.map((item) => [item.id, item]))
  const units = new Map(definition.units.map((item) => [item.id, item]))
  const concepts = new Set(definition.concepts.map((item) => item.id))
  const lessonById = new Map(sourceLessons.map((lesson) => [lesson.id, lesson]))
  const chapterOccurrences = new Map<string, number>()
  const unitOccurrences = new Map<string, number>()
  const lessonOccurrences = new Map<number, number>()

  for (const level of definition.levels) {
    for (const chapterId of level.chapterIds) {
      chapterOccurrences.set(chapterId, (chapterOccurrences.get(chapterId) ?? 0) + 1)
      const chapter = chapters.get(chapterId)
      if (!chapter) add('missing-chapter', `levels.${level.id}`, `Unknown chapter ${chapterId}`)
      else if (chapter.levelId !== level.id) add('chapter-level-mismatch', `chapters.${chapterId}`, 'Chapter levelId does not match its parent level.')
    }
    if (level.status === 'active' && level.chapterIds.length === 0) add('empty-active-level', `levels.${level.id}`, 'An active level must contain at least one chapter.')
    if (level.status === 'active' && (!level.outcomes.length || level.outcomes.some((outcome) => !outcome.trim()))) add('missing-level-outcome', `levels.${level.id}`, 'An active level needs non-empty observable learning outcomes.')
  }

  for (const chapter of definition.chapters) {
    if (!levels.has(chapter.levelId)) add('missing-level', `chapters.${chapter.id}`, `Unknown level ${chapter.levelId}`)
    if (chapter.unitIds.length === 0) add('empty-chapter', `chapters.${chapter.id}`, 'A published chapter must contain at least one unit.')
    const chapterLessonCount = chapter.unitIds.reduce((count, unitId) => count + (units.get(unitId)?.lessonIds.length ?? 0), 0)
    if (levels.get(chapter.levelId)?.status === 'active' && chapterLessonCount < 20) {
      add('undersized-chapter', `chapters.${chapter.id}`, `An active chapter must contain at least 20 lessons; found ${chapterLessonCount}.`)
    }
    if (levels.get(chapter.levelId)?.status === 'active' && (!chapter.outcomes.length || chapter.outcomes.some((outcome) => !outcome.trim()))) add('missing-chapter-outcome', `chapters.${chapter.id}`, 'Every published chapter needs non-empty observable outcomes.')
    for (const unitId of chapter.unitIds) {
      unitOccurrences.set(unitId, (unitOccurrences.get(unitId) ?? 0) + 1)
      const unit = units.get(unitId)
      if (!unit) add('missing-unit', `chapters.${chapter.id}`, `Unknown unit ${unitId}`)
      else if (unit.chapterId !== chapter.id) add('unit-chapter-mismatch', `units.${unitId}`, 'Unit chapterId does not match its parent chapter.')
    }
  }

  for (const chapter of definition.chapters) {
    const count = chapterOccurrences.get(chapter.id) ?? 0
    if (count !== 1) add('chapter-placement', `chapters.${chapter.id}`, `Expected exactly one level placement; found ${count}.`)
  }
  for (const unit of definition.units) {
    const count = unitOccurrences.get(unit.id) ?? 0
    if (count !== 1) add('unit-placement', `units.${unit.id}`, `Expected exactly one chapter placement; found ${count}.`)
  }

  for (const unit of definition.units) {
    if (!chapters.has(unit.chapterId)) add('missing-parent-chapter', `units.${unit.id}`, `Unknown chapter ${unit.chapterId}`)
    if (unit.lessonIds.length === 0) add('empty-unit', `units.${unit.id}`, 'A unit must contain at least one lesson.')
    const parentChapter = definition.chapters.find((chapter) => chapter.id === unit.chapterId)
    if (parentChapter && levels.get(parentChapter.levelId)?.status === 'active' && (!unit.outcomes.length || unit.outcomes.some((outcome) => !outcome.trim()))) add('missing-unit-outcome', `units.${unit.id}`, 'Every published unit needs non-empty observable outcomes.')
    for (const lessonId of unit.lessonIds) {
      lessonOccurrences.set(lessonId, (lessonOccurrences.get(lessonId) ?? 0) + 1)
      if (!lessonById.has(lessonId)) add('missing-lesson', `units.${unit.id}`, `Unknown lesson ID ${lessonId}`)
    }
  }

  for (const lesson of sourceLessons) {
    const count = lessonOccurrences.get(lesson.id) ?? 0
    if (count !== 1) add('lesson-placement', `lessons.${lesson.id}`, `Expected exactly one unit placement; found ${count}.`)
  }
  for (const lessonId of lessonOccurrences.keys()) {
    if (!lessonById.has(lessonId)) add('orphan-placement', 'units', `The hierarchy references unknown lesson ${lessonId}.`)
  }

  const plans = new Map(definition.plans.map((item) => [item.lessonId, item]))
  for (const lesson of sourceLessons) {
    const plan = plans.get(lesson.id)
    if (!plan) {
      add('missing-lesson-plan', `lessons.${lesson.id}`, 'Every lesson needs a type, outcomes and concept metadata.')
      continue
    }
    if (!units.has(plan.unitId) || !units.get(plan.unitId)?.lessonIds.includes(lesson.id)) add('lesson-unit-mismatch', `lessonPlans.${lesson.id}`, 'The lesson plan unit must contain this lesson.')
    if (!plan.outcomes.length || plan.outcomes.some((outcome) => !outcome.trim())) add('missing-outcome', `lessonPlans.${lesson.id}`, 'Every lesson needs at least one observable learning outcome.')
    if (!plan.introduces.length) add('missing-introduction', `lessonPlans.${lesson.id}`, 'Every lesson must introduce at least one concept.')
    for (const conceptId of [...plan.requires, ...plan.introduces, ...plan.reuses]) {
      if (!concepts.has(conceptId)) add('unknown-concept', `lessonPlans.${lesson.id}`, `Unknown concept ${conceptId}.`)
    }
  }
  for (const plan of definition.plans) {
    if (!lessonById.has(plan.lessonId)) add('orphan-lesson-plan', `lessonPlans.${plan.lessonId}`, 'Lesson plan references a lesson that does not exist.')
  }

  const orderedLessonIds = definition.levels
    .filter((level) => level.status === 'active')
    .flatMap((level) => level.chapterIds.flatMap((chapterId) => {
      const chapter = chapters.get(chapterId)
      return chapter ? chapter.unitIds.flatMap((unitId) => units.get(unitId)?.lessonIds ?? []) : []
    }))
  const courseOrder = new Map(orderedLessonIds.map((lessonId, index) => [lessonId, index]))
  const firstCourseLessonId = orderedLessonIds[0] ?? sourceLessons[0]?.id
  const lessonsInCourseOrder = [...sourceLessons].sort((a, b) =>
    (courseOrder.get(a.id) ?? Number.MAX_SAFE_INTEGER) - (courseOrder.get(b.id) ?? Number.MAX_SAFE_INTEGER) || a.id - b.id,
  )

  const introducedBefore = new Set<string>()
  for (const lesson of lessonsInCourseOrder) {
    const plan = plans.get(lesson.id)
    if (!plan) continue
    for (const conceptId of plan.requires) {
      if (!introducedBefore.has(conceptId)) add('prerequisite-order', `lessonPlans.${lesson.id}`, `Required concept ${conceptId} was not introduced earlier.`)
    }
    for (const conceptId of plan.reuses) {
      if (!introducedBefore.has(conceptId)) add('cumulative-reuse-order', `lessonPlans.${lesson.id}`, `Reused concept ${conceptId} was not introduced in an earlier lesson.`)
    }
    if (lesson.id !== firstCourseLessonId && plan.reuses.length === 0) add('missing-cumulative-reuse', `lessonPlans.${lesson.id}`, 'Every lesson after the first must deliberately retrieve earlier learning.')
    for (const conceptId of plan.introduces) {
      if (introducedBefore.has(conceptId)) add('duplicate-concept-introduction', `lessonPlans.${lesson.id}`, `Concept ${conceptId} is introduced more than once.`)
      introducedBefore.add(conceptId)
    }
  }

  const authoredKeys = new Set(getAuthoredTestClueKeys())
  const expectedAuthoredKeys = new Set<string>()
  const allExerciseIds = sourceLessons.flatMap((lesson) => [...lesson.exercises, ...lesson.testExercises].map((exercise) => exercise.id))
  for (const id of duplicates(allExerciseIds)) add('duplicate-exercise-id', 'lessons', `Duplicate exercise ID: ${id}`)
  for (const lesson of sourceLessons) {
    for (const [phase, exercises] of [['practice', lesson.exercises], ['test', lesson.testExercises]] as const) {
      exercises.forEach((exercise, index) => {
        const clues = getExerciseClues(phase, exercise)
        const path = `lessons.${lesson.id}.${phase}[${index}]`
        if (!exercise.id?.trim()) add('missing-exercise-id', path, 'Every exercise needs a stable, unique ID.')
        if (!clues.length) add('missing-clue', path, 'Every puzzle and test question must offer at least one clue.')
        if (phase === 'practice' && plans.get(lesson.id)?.teachingPattern === 'teacher-cycle' && clues.some((clue) => clue.source !== 'authored')) {
          add('unauthored-practice-clue', path, 'Teacher-cycle lessons must provide question-specific authored practice clues.')
        }
        if (clues.some((clue, clueIndex) => clue.level !== clueIndex + 1)) add('clue-order', path, 'Clue levels must be sequential starting at 1.')
        for (const clue of clues) {
          if (!clue.text.trim()) add('empty-clue', path, 'Clue text cannot be empty.')
          if (exercise.answers.some((answer) => containsCompleteAnswer(clue.text, answer))) add('answer-revealed-in-clue', path, 'A clue must not contain a complete accepted answer.')
        }
        if (phase === 'test') {
          const key = exercise.id
          expectedAuthoredKeys.add(key)
          if (clues.length < 2) add('insufficient-test-clues', path, 'Test questions need at least two progressive clues.')
        }
      })
    }
  }
  for (const key of authoredKeys) {
    if (!expectedAuthoredKeys.has(key)) add('orphan-clue', `exerciseClues.${key}`, 'Clue is assigned to an exercise that does not exist.')
  }

  return issues
}
