import { lessons, type Lesson } from './data.ts'
import { curriculumDefinition, getLessonSequenceNumber, type CurriculumDefinition } from './curriculum.ts'
import { getAuthoredTestClueKeys, getExerciseClues } from './exercise-clues.ts'
import { courseCharacters, courseStoryEvents, courseStoryLessonOrder, courseStorySettings } from './course-story.ts'
import { getUnmarkedSpanishTerms, getUnregisteredSpanishTerms, translationEntries } from './translation-registry.ts'

export type CurriculumIssue = { code: string; path: string; message: string }

const duplicates = (values: string[]) => values.filter((value, index) => values.indexOf(value) !== index)
const normalize = (value: string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[¿?¡!.,;:]/g, '').replace(/\s+/g, ' ').trim()
const containsCompleteAnswer = (text: string, answer: string) => {
  const textWords = normalize(text).split(' ').filter(Boolean)
  const answerWords = normalize(answer).split(' ').filter(Boolean)
  if (!answerWords.length || answerWords.length > textWords.length) return false
  return textWords.some((_, index) =>
    answerWords.every((word, offset) => textWords[index + offset] === word),
  )
}

function storyMentionsCharacter(narrative: string, displayName: string): boolean {
  const words = narrative.normalize('NFC').toLocaleLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)
  const target = displayName.normalize('NFC').toLocaleLowerCase().split(/[^\p{L}\p{N}]+/u).filter(Boolean)
  return target.length > 0 && words.some((_, index) =>
    target.every((word, offset) => words[index + offset] === word),
  )
}

function orderedLessonIdsForDefinition(definition: CurriculumDefinition): number[] {
  const chapters = new Map(definition.chapters.map((chapter) => [chapter.id, chapter]))
  const units = new Map(definition.units.map((unit) => [unit.id, unit]))
  return definition.levels
    .filter((level) => level.status === 'active')
    .flatMap((level) => level.chapterIds.flatMap((chapterId) => {
      const chapter = chapters.get(chapterId)
      return chapter ? chapter.unitIds.flatMap((unitId) => units.get(unitId)?.lessonIds ?? []) : []
    }))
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
  unique('story-event', courseStoryEvents.map((item) => item.id))
  unique('story-event-lesson', courseStoryEvents.map((item) => String(item.lessonId)))
  unique('story-character', courseCharacters.map((item) => item.id))

  const storyEventByLessonId = new Map(courseStoryEvents.map((event) => [event.lessonId, event]))
  const characterById = new Map(courseCharacters.map((character) => [character.id, character]))
  const storySettingIds = new Set(courseStorySettings.map((setting) => setting.id))
  const translationById = new Map(translationEntries.map((entry) => [entry.id, entry]))
  const sequenceOrder = courseStoryLessonOrder
  if (sequenceOrder.length !== orderedLessonIdsForDefinition(definition).length ||
      sequenceOrder.some((lessonId, index) => lessonId !== orderedLessonIdsForDefinition(definition)[index])) {
    add('story-course-order', 'courseStoryLessonOrder', 'The canonical story timeline must follow the curriculum manifest order exactly.')
  }
  const firstCharacterMention = new Map<string, number>()
  courseStoryEvents.forEach((event, index) => {
    const eventPath = `courseStoryEvents.${event.id}`
    const expectedPreviousId = index === 0
      ? null
      : courseStoryEvents[index - 1].id
    if (event.sequence !== index + 1) add('story-sequence', eventPath, 'Story event sequence numbers must be continuous and start at one.')
    if (event.previousEventId !== expectedPreviousId) add('story-link', eventPath, 'Every story event must link to the immediately preceding event.')
    if (!event.narrative.trim()) add('empty-story-event', eventPath, 'A story event needs learner-facing narrative text.')
    if (event.settingId && !storySettingIds.has(event.settingId)) add('unknown-story-setting', eventPath, `Unknown story setting ${event.settingId}.`)
    if (!event.participantIds.includes('learner')) add('missing-story-protagonist', eventPath, 'Every story event must include the learner as its protagonist.')
    if (duplicates(event.participantIds).length) add('duplicate-story-participant', eventPath, 'Story participant IDs must be unique within an event.')

    for (const participantId of event.participantIds) {
      const character = characterById.get(participantId)
      if (!character) add('unknown-story-character', eventPath, `Unknown story character ${participantId}.`)
      else if (character.introducedAtSequence > event.sequence) {
        add('story-character-before-introduction', eventPath, `${character.displayName} appears before their introduction in the story.`)
      } else if (character.id !== 'learner' && !storyMentionsCharacter(event.narrative, character.displayName)) {
        add('story-participant-not-mentioned', eventPath, `${character.displayName} is listed as a participant but is not named in the story narrative.`)
      }
    }

    for (const character of courseCharacters) {
      if (character.id === 'learner' || !storyMentionsCharacter(event.narrative, character.displayName)) continue
      if (!event.participantIds.includes(character.id)) {
        add('unregistered-story-participant', eventPath, `${character.displayName} is named in the story but missing from participantIds.`)
      }
      if (!firstCharacterMention.has(character.id)) firstCharacterMention.set(character.id, event.sequence)
    }
  })

  for (const character of courseCharacters) {
    if (character.id === 'learner') continue
    const firstMention = firstCharacterMention.get(character.id)
    if (firstMention === undefined) add('unused-story-character', `courseCharacters.${character.id}`, 'A registered recurring character is never introduced in the story.')
    else if (firstMention !== character.introducedAtSequence) {
      add('story-character-introduction-order', `courseCharacters.${character.id}`, `Expected first introduction at sequence ${character.introducedAtSequence}, found ${firstMention}.`)
    }
  }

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
    const storyEvent = storyEventByLessonId.get(lesson.id)
    const lessonPath = `lessons.${lesson.id}`
    if (!storyEvent) {
      add('missing-story-event', lessonPath, 'Every lesson must reference an event in the canonical course story.')
    } else {
      if (lesson.storyEventId !== storyEvent.id) add('story-event-reference', lessonPath, 'Lesson storyEventId must point to its canonical story event.')
      if (lesson.story !== storyEvent.narrative) add('story-source-mismatch', lessonPath, 'Lesson.story must be sourced from the canonical story event, not separately authored.')
      for (const [index, objective] of lesson.objectives.entries()) {
        if (objective.storyEventId !== storyEvent.id) {
          add('objective-story-reference', `${lessonPath}.objectives[${index}]`, 'Every objective must belong to the same canonical story event as its lesson.')
        }
        if (plans.get(lesson.id)?.teachingPattern === 'standard-staged') {
          const objectivePath = `${lessonPath}.objectives[${index}]`
          if (!storyEvent.settingId || !storySettingIds.has(storyEvent.settingId)) {
            add('missing-story-setting', lessonPath, 'Every standard-staged lesson must declare a registered setting for its canonical story event.')
          }
          if (!objective.settingId?.trim()) {
            add('missing-objective-setting', objectivePath, 'Every objective must declare the setting in which its task happens.')
          } else if (objective.settingId !== storyEvent.settingId) {
            add('objective-setting-mismatch', objectivePath, 'The objective setting must match its canonical story event.')
          }
          if (!Array.isArray(objective.participantIds) || !objective.participantIds.includes('learner')) {
            add('missing-objective-participants', objectivePath, 'Every objective must list the learner and all other task participants.')
          } else {
            if (duplicates(objective.participantIds).length) add('duplicate-objective-participant', objectivePath, 'Objective participant IDs must be unique.')
            for (const participantId of objective.participantIds) {
              if (!storyEvent.participantIds.includes(participantId)) {
                add('objective-participant-outside-scene', objectivePath, `Participant ${participantId} is not present in the canonical story event.`)
              }
            }
          }
          if (!objective.objectiveId?.trim()) add('missing-objective-id', objectivePath, 'Standard-staged objectives need stable IDs.')
          if (!objective.scenario?.trim()) add('missing-objective-scene', objectivePath, 'Every standard-staged objective needs a situation inside the lesson story.')
          if (objective.explanation.length < 2 || objective.explanation.some((paragraph) => !paragraph.trim())) {
            add('incomplete-teaching-explanation', objectivePath, 'Standard-staged objectives need at least two non-empty teaching paragraphs.')
          }
          if (!objective.examples?.length || objective.examples.some((example) => !example.spanish.trim() || !example.english.trim())) {
            add('missing-translated-model', objectivePath, 'Every standard-staged objective needs at least one Spanish model with a complete English translation.')
          }

          const languageIds = objective.newLanguageIds
          if (!Array.isArray(languageIds)) {
            add('missing-new-language-registry', objectivePath, 'Standard-staged objectives must explicitly reference their new word and phrase translation entries.')
          } else {
            if (duplicates(languageIds).length) add('duplicate-new-language-id', objectivePath, 'New language IDs must be unique within an objective.')
            for (const translationId of languageIds) {
              const translation = translationById.get(translationId)
              if (!translation) add('unknown-translation-id', objectivePath, `Unknown translation entry ${translationId}.`)
              else if (translation.lessonId !== lesson.id) add('new-language-order', objectivePath, `Translation ${translationId} was not introduced in this lesson.`)
            }
          }

          const guidedIds = objective.guidedPracticeExerciseIds
          const applicationIds = objective.applicationExerciseIds
          const reviewIds = objective.cumulativeReviewExerciseIds
          if (!Array.isArray(guidedIds) || guidedIds.length === 0) {
            add('missing-guided-practice', objectivePath, 'Every standard-staged objective needs at least one linked guided-practice exercise.')
          } else {
            if (duplicates(guidedIds).length) add('duplicate-guided-practice-id', objectivePath, 'Guided-practice exercise IDs must be unique.')
            for (const exerciseId of guidedIds) {
              const exercise = lesson.exercises.find((item) => item.id === exerciseId)
              if (!exercise) add('unknown-guided-practice', objectivePath, `Guided-practice exercise ${exerciseId} does not exist in this lesson's practice set.`)
              else if (!['recognize', 'recall', 'build'].includes(exercise.mode ?? (exercise.choices?.length ? 'recognize' : 'apply'))) {
                add('invalid-guided-practice-mode', objectivePath, `Guided-practice exercise ${exerciseId} must use recognition, recall or guided construction.`)
              }
            }
          }

          if (!Array.isArray(applicationIds) || applicationIds.length === 0) {
            add('missing-application-practice', objectivePath, 'Every standard-staged objective needs at least one linked contextual application exercise.')
          } else {
            if (duplicates(applicationIds).length) add('duplicate-application-id', objectivePath, 'Application exercise IDs must be unique.')
            for (const exerciseId of applicationIds) {
              const exercise = [...lesson.exercises, ...lesson.testExercises].find((item) => item.id === exerciseId)
              if (!exercise) add('unknown-application-exercise', objectivePath, `Application exercise ${exerciseId} does not exist in this lesson.`)
              else if (!['apply', 'build'].includes(exercise.mode ?? (exercise.choices?.length ? 'recognize' : 'apply'))) {
                add('invalid-application-mode', objectivePath, `Application exercise ${exerciseId} must use contextual production or guided construction.`)
              }
            }
          }

          if (!Array.isArray(reviewIds) || reviewIds.length === 0) {
            add('missing-cumulative-review', objectivePath, 'Every standard-staged objective needs at least one linked cumulative-review exercise.')
          } else {
            if (duplicates(reviewIds).length) add('duplicate-cumulative-review-id', objectivePath, 'Cumulative-review exercise IDs must be unique.')
            for (const exerciseId of reviewIds) {
              const exists = [...lesson.exercises, ...lesson.testExercises].some((item) => item.id === exerciseId)
              if (!exists) add('unknown-cumulative-review', objectivePath, `Cumulative-review exercise ${exerciseId} does not exist in this lesson.`)
            }
          }
        }
      }

      if (plans.get(lesson.id)?.teachingPattern === 'standard-staged') {
        const sequence = getLessonSequenceNumber(lesson.id)
        if (sequence !== null) {
          const validateMixedCopy = (copy: string, path: string) => {
            for (const term of getUnmarkedSpanishTerms(copy, sequence)) {
              add('unmarked-spanish-term', path, `Previously taught Spanish term “${term}” must be marked as [[${term}]] in mixed English copy so its tooltip can appear.`)
            }
          }

          const validateSpanishOnlyCopy = (copy: string, path: string) => {
            for (const term of getUnregisteredSpanishTerms(copy)) {
              add('missing-spanish-translation', path, `Spanish term “${term}” has no individual English translation entry. Add it to the lesson vocabulary or translations registry.`)
            }
          }

          const validateMarkedSpanishCopy = (copy: string, path: string) => {
            for (const match of copy.matchAll(/\[\[([^\]]+)\]\]/gu)) {
              const markedTerm = match[1] ?? ''
              for (const term of getUnregisteredSpanishTerms(markedTerm)) {
                add('missing-marked-term-translation', path, `Marked Spanish term “${term}” has no individual English translation entry.`)
              }
            }
          }

          validateMixedCopy(
            [lesson.title, lesson.subtitle, lesson.story ?? '', lesson.intro, lesson.rule, lesson.takeaway].join(' '),
            lessonPath,
          )
          validateMarkedSpanishCopy(
            [lesson.title, lesson.subtitle, lesson.story ?? '', lesson.intro, lesson.rule, lesson.takeaway].join(' '),
            lessonPath,
          )
          for (const [exampleIndex, example] of lesson.examples.entries()) {
            validateSpanishOnlyCopy(example.spanish, `${lessonPath}.examples[${exampleIndex}].spanish`)
          }
          for (const [rowIndex, row] of (lesson.table ?? []).entries()) {
            validateSpanishOnlyCopy(row.form, `${lessonPath}.table[${rowIndex}].form`)
          }
          for (const [vocabularyIndex, word] of lesson.vocabulary.entries()) {
            validateSpanishOnlyCopy(word.spanish, `${lessonPath}.vocabulary[${vocabularyIndex}].spanish`)
          }
          for (const [objectiveIndex, objective] of lesson.objectives.entries()) {
            const objectivePath = `${lessonPath}.objectives[${objectiveIndex}]`
            validateMixedCopy(
              [
                objective.title,
                objective.scenario ?? '',
                ...objective.explanation,
                ...(objective.examples ?? []).map((example) => example.english),
                ...(objective.referenceExamples ?? []).flatMap((example) => [example.english, example.note ?? '']),
              ].join(' '),
              objectivePath,
            )
            validateMarkedSpanishCopy(
              [objective.title, objective.scenario ?? '', ...objective.explanation].join(' '),
              objectivePath,
            )
            for (const [exampleIndex, example] of (objective.examples ?? []).entries()) {
              validateSpanishOnlyCopy(example.spanish, `${objectivePath}.examples[${exampleIndex}].spanish`)
            }
            for (const [exampleIndex, example] of (objective.referenceExamples ?? []).entries()) {
              validateSpanishOnlyCopy(example.spanish, `${objectivePath}.referenceExamples[${exampleIndex}].spanish`)
            }
          }
          for (const [phase, exercises] of [['practice', lesson.exercises], ['test', lesson.testExercises]] as const) {
            for (const [exerciseIndex, exercise] of exercises.entries()) {
              const exercisePath = `${lessonPath}.${phase}[${exerciseIndex}]`
              validateMixedCopy(
                [exercise.prompt, exercise.hint ?? '', exercise.explanation, ...(exercise.clues ?? []).map((clue) => clue.text)].join(' '),
                exercisePath,
              )
              validateMarkedSpanishCopy(
                [exercise.prompt, exercise.hint ?? '', exercise.explanation, ...(exercise.clues ?? []).map((clue) => clue.text)].join(' '),
                exercisePath,
              )
              for (const [answerIndex, answer] of exercise.answers.entries()) {
                validateSpanishOnlyCopy(answer, `${exercisePath}.answers[${answerIndex}]`)
              }
              for (const [choiceIndex, choice] of (exercise.choices ?? []).entries()) {
                validateSpanishOnlyCopy(choice, `${exercisePath}.choices[${choiceIndex}]`)
              }
              for (const [wordIndex, word] of (exercise.wordBank ?? []).entries()) {
                validateSpanishOnlyCopy(word, `${exercisePath}.wordBank[${wordIndex}]`)
              }
            }
          }
        }

        const objectiveIds = lesson.objectives.map((objective) => objective.objectiveId ?? '').filter(Boolean)
        if (duplicates(objectiveIds).length) add('duplicate-objective-id', lessonPath, 'Standard-staged objective IDs must be unique within a lesson.')
        const declaredNewLanguageIds = lesson.objectives.flatMap((objective) => objective.newLanguageIds ?? [])
        const declaredSet = new Set(declaredNewLanguageIds)
        for (const entry of translationEntries.filter((item) => item.lessonId === lesson.id)) {
          if (!declaredSet.has(entry.id)) add('unassigned-new-language', lessonPath, `New language entry ${entry.term} must be assigned to an objective.`)
        }
      }
    }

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

  const orderedLessonIds = orderedLessonIdsForDefinition(definition)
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
        if (phase === 'practice' && plans.get(lesson.id)?.teachingPattern === 'standard-staged' && clues.some((clue) => clue.source !== 'authored')) {
          add('unauthored-practice-clue', path, 'Standard-staged lessons must provide question-specific authored practice clues.')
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
