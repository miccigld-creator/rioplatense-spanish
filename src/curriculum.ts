import type { Lesson } from './data'
import { expandedA1LessonMeta } from './expanded-a1-lessons.ts'

export type LessonType = 'grammar' | 'vocabulary' | 'pronunciation' | 'communication' | 'review'
export type CurriculumStatus = 'active' | 'planned'

export type CurriculumLevel = {
  id: string
  code: 'A1' | 'A2' | 'B1' | 'B2' | 'C1' | 'C2'
  title: string
  description: string
  status: CurriculumStatus
  outcomes: string[]
  chapterIds: string[]
}

export type CurriculumChapter = {
  id: string
  levelId: string
  order: number
  title: string
  description: string
  outcomes: string[]
  unitIds: string[]
}

export type CurriculumUnit = {
  id: string
  chapterId: string
  order: number
  title: string
  description: string
  outcomes: string[]
  lessonIds: number[]
}

export type CurriculumConcept = {
  id: string
  title: string
  area: string
}

export type LessonPlan = {
  lessonId: number
  unitId: string
  type: LessonType
  outcomes: string[]
  requires: string[]
  introduces: string[]
  reuses: string[]
  teachingPattern: 'legacy-staged' | 'standard-staged'
}

export type CurriculumDefinition = {
  levels: CurriculumLevel[]
  chapters: CurriculumChapter[]
  units: CurriculumUnit[]
  concepts: CurriculumConcept[]
  plans: LessonPlan[]
}

export const curriculumLevels: CurriculumLevel[] = [
  { id: 'a1', code: 'A1', title: 'Beginner', description: 'Build the foundations for everyday communication in Buenos Aires.', status: 'active', outcomes: ['Exchange personal information and take part in first conversations.', 'Navigate familiar places, ask for directions and handle simple purchases.', 'Describe people and things, ask questions and talk about daily routines and plans.'], chapterIds: ['people-identity', 'places-movement', 'needs-things', 'descriptions-questions', 'everyday-actions'] },
  { id: 'a2', code: 'A2', title: 'Elementary', description: 'Planned next level: handle routine exchanges with greater independence.', status: 'planned', outcomes: [], chapterIds: [] },
  { id: 'b1', code: 'B1', title: 'Intermediate', description: 'Planned level: manage familiar situations and connected conversation.', status: 'planned', outcomes: [], chapterIds: [] },
  { id: 'b2', code: 'B2', title: 'Upper intermediate', description: 'Planned level: communicate fluently across a wider range of contexts.', status: 'planned', outcomes: [], chapterIds: [] },
  { id: 'c1', code: 'C1', title: 'Advanced', description: 'Planned level: use Spanish flexibly and precisely in demanding contexts.', status: 'planned', outcomes: [], chapterIds: [] },
  { id: 'c2', code: 'C2', title: 'Mastery', description: 'Planned level: approach highly proficient, nuanced language use.', status: 'planned', outcomes: [], chapterIds: [] },
]

export const curriculumChapters: CurriculumChapter[] = [
  {
    id: 'people-identity', levelId: 'a1', order: 1, title: 'People and identity',
    description: 'Introduce yourself, exchange personal information and establish basic social connections.',
    outcomes: ['Introduce yourself and other people using local forms of address.', 'Give names, origin, nationality, occupation and basic personal details.', 'Open, maintain and close a short first-meeting conversation.'],
    unitIds: ['people-introductions', 'identity-background', 'family-work', 'social-conversation'],
  },
  {
    id: 'places-movement', levelId: 'a1', order: 2, title: 'Places and movement',
    description: 'Locate places, describe a neighborhood, use local transport and navigate the city.',
    outcomes: ['Distinguish existence from location using hay and estar.', 'Describe relative position and ask where places are.', 'Ask for and understand simple routes and transport information.'],
    unitIds: ['city-existence', 'location-prepositions', 'transport-routes', 'navigate-city'],
  },
  {
    id: 'needs-things', levelId: 'a1', order: 3, title: 'Needs and everyday things',
    description: 'Handle everyday objects, quantities, food, cafés, shops and simple payments.',
    outcomes: ['Choose articles and plural forms for familiar nouns.', 'Describe quantities, ask prices and express preferences.', 'Order food, request products and manage a basic purchase.'],
    unitIds: ['objects-articles', 'quantities-prices', 'food-cafe', 'shopping-payments'],
  },
  {
    id: 'descriptions-questions', levelId: 'a1', order: 4, title: 'Descriptions and questions',
    description: 'Describe people, objects and places, ask follow-up questions and clarify meaning.',
    outcomes: ['Describe appearance, character, color, size and weather.', 'Ask who, what, which, when and where questions.', 'Negate statements, compare things and clarify a conversation.'],
    unitIds: ['basic-description', 'people-description', 'questions', 'comparison-expression'],
  },
  {
    id: 'everyday-actions', levelId: 'a1', order: 5, title: 'Everyday actions and plans',
    description: 'Use familiar present-tense verbs to describe routines, abilities, invitations and plans.',
    outcomes: ['Describe daily actions and their frequency.', 'Use reflexive verbs and common irregular forms.', 'Make invitations and describe near-future plans and weekly schedules.'],
    unitIds: ['present-foundations', 'daily-routines', 'common-verbs', 'plans-schedules'],
  },
]

export const curriculumUnits: CurriculumUnit[] = [
  { id: 'people-introductions', chapterId: 'people-identity', order: 1, title: 'First introductions', description: 'Use pronouns, greetings and basic name questions.', outcomes: ['Start a conversation and introduce yourself.'], lessonIds: [1, 2, 12, 13, 14] },
  { id: 'identity-background', chapterId: 'people-identity', order: 2, title: 'Names and background', description: 'Spell names and describe nationality, origin and occupation.', outcomes: ['Give and ask for identifying information.'], lessonIds: [15, 16, 17, 18, 19] },
  { id: 'family-work', chapterId: 'people-identity', order: 3, title: 'Family and personal details', description: 'Talk about relatives, relationships and contact details.', outcomes: ['Describe close relationships and share basic personal details.'], lessonIds: [20, 21, 22, 23, 24] },
  { id: 'social-conversation', chapterId: 'people-identity', order: 4, title: 'Social conversation', description: 'Use courtesy phrases, repair misunderstandings and combine an introduction.', outcomes: ['Manage a short first-meeting conversation.'], lessonIds: [25, 26, 27, 28, 29] },

  { id: 'city-existence', chapterId: 'places-movement', order: 1, title: 'City places and existence', description: 'Name places and distinguish hay from estar.', outcomes: ['Name common city facilities and say what exists.'], lessonIds: [3, 4, 30, 31, 32] },
  { id: 'location-prepositions', chapterId: 'places-movement', order: 2, title: 'Relative location', description: 'Use prepositions, distance and neighborhood vocabulary.', outcomes: ['Explain where one place is in relation to another.'], lessonIds: [33, 34, 35, 36, 37] },
  { id: 'transport-routes', chapterId: 'places-movement', order: 3, title: 'Transport and routes', description: 'Name transport, state how you travel and ask for a route.', outcomes: ['Ask how to reach a destination and understand basic directions.'], lessonIds: [38, 39, 40, 41, 42] },
  { id: 'navigate-city', chapterId: 'places-movement', order: 4, title: 'Navigating the city', description: 'Use deictic location, addresses, building spaces and route checks.', outcomes: ['Confirm a route and describe a destination using landmarks.'], lessonIds: [43, 44, 45, 46, 47] },

  { id: 'objects-articles', chapterId: 'needs-things', order: 1, title: 'Nouns and articles', description: 'Learn noun gender, indefinite articles and plural forms.', outcomes: ['Choose articles and plural forms for familiar objects.'], lessonIds: [5, 6, 48, 49, 50] },
  { id: 'quantities-prices', chapterId: 'needs-things', order: 2, title: 'Quantities and prices', description: 'Point to objects, quantify them and ask what they cost.', outcomes: ['State amounts and understand simple prices.'], lessonIds: [51, 52, 53, 54, 55] },
  { id: 'food-cafe', chapterId: 'needs-things', order: 3, title: 'Food and cafés', description: 'Name common food, order and express basic preferences.', outcomes: ['Order food and drinks and ask for the bill.'], lessonIds: [56, 57, 58, 59, 60] },
  { id: 'shopping-payments', chapterId: 'needs-things', order: 4, title: 'Shopping and payment', description: 'Ask for products and quantities and discuss payment methods.', outcomes: ['Complete a simple purchase from request to payment.'], lessonIds: [61, 62, 63, 64, 65] },

  { id: 'basic-description', chapterId: 'descriptions-questions', order: 1, title: 'Describing things', description: 'Use color, size and shape adjectives with correct agreement.', outcomes: ['Describe familiar objects with agreeing adjectives.'], lessonIds: [7, 8, 66, 67, 68] },
  { id: 'people-description', chapterId: 'descriptions-questions', order: 2, title: 'Describing people and asking questions', description: 'Describe people and choose the right question word.', outcomes: ['Describe people and ask for identities and information.'], lessonIds: [69, 70, 71, 72, 73] },
  { id: 'questions', chapterId: 'descriptions-questions', order: 3, title: 'Questions and responses', description: 'Form negative statements, add agreement and adjust descriptions.', outcomes: ['Respond clearly and add nuance to basic statements.'], lessonIds: [74, 75, 76, 77, 78] },
  { id: 'comparison-expression', chapterId: 'descriptions-questions', order: 4, title: 'Clarification and description lab', description: 'Describe places, clarify meaning and manage simple opinions.', outcomes: ['Sustain a short exchange with clarification and description.'], lessonIds: [79, 80, 81, 82, 83] },

  { id: 'present-foundations', chapterId: 'everyday-actions', order: 1, title: 'Present-tense foundations', description: 'Place familiar actions in time and build simple sentences.', outcomes: ['Use a present-tense verb in a clear basic sentence.'], lessonIds: [9, 10, 11, 84, 85] },
  { id: 'daily-routines', chapterId: 'everyday-actions', order: 2, title: 'Daily routines', description: 'Describe repeated actions and reflexive routines.', outcomes: ['Explain what you do and how often you do it.'], lessonIds: [86, 87, 88, 89, 90] },
  { id: 'common-verbs', chapterId: 'everyday-actions', order: 3, title: 'Common verbs and skills', description: 'Use high-frequency verbs to describe actions, wants and abilities.', outcomes: ['Use common verb forms to talk about everyday activities and skills.'], lessonIds: [91, 92, 93, 94, 95] },
  { id: 'plans-schedules', chapterId: 'everyday-actions', order: 4, title: 'Plans and schedules', description: 'Invite people, talk about schedules and describe near-future plans.', outcomes: ['Make a simple invitation and describe a weekly plan.'], lessonIds: [96, 97, 98, 99, 100] },
]

export const curriculumConcepts: CurriculumConcept[] = [
  { id: 'pronouns.subject', title: 'Subject pronouns', area: 'reference' },
  { id: 'pronouns.voseo', title: 'Buenos Aires informal singular address', area: 'dialect' },
  { id: 'verbs.ser.present', title: 'SER in the present tense', area: 'verbs' },
  { id: 'verbs.estar.present', title: 'ESTAR in the present tense', area: 'verbs' },
  { id: 'verbs.ir.present', title: 'IR in the present tense', area: 'verbs' },
  { id: 'destination.a', title: 'A with destinations', area: 'prepositions' },
  { id: 'contraction.al', title: 'The a + el contraction', area: 'contractions' },
  { id: 'verbs.tener.present', title: 'TENER in the present tense', area: 'verbs' },
  { id: 'tener.expressions', title: 'Common TENER expressions', area: 'expressions' },
  { id: 'nouns.gender', title: 'Grammatical gender', area: 'nouns' },
  { id: 'articles.definite-indefinite', title: 'Definite and indefinite articles', area: 'articles' },
  { id: 'nouns.plural', title: 'Noun plural formation', area: 'nouns' },
  { id: 'adjectives.agreement', title: 'Adjective gender and number agreement', area: 'adjectives' },
  { id: 'questions.yes-no', title: 'Yes/no question formation', area: 'questions' },
  { id: 'questions.words', title: 'Question words', area: 'questions' },
  { id: 'sentences.negation', title: 'Basic sentence negation', area: 'syntax' },
  { id: 'verbs.ar.present', title: 'Regular -AR present tense', area: 'verbs' },
  { id: 'verbs.er.present', title: 'Regular -ER present tense', area: 'verbs' },
  { id: 'verbs.ir.regular.present', title: 'Regular -IR present tense', area: 'verbs' },
  { id: 'verbs.hacer.present', title: 'HACER in the present tense', area: 'verbs' },
  { id: 'verbs.querer.present', title: 'QUERER in the present tense', area: 'verbs' },
  { id: 'verbs.poder.present', title: 'PODER in the present tense', area: 'verbs' },
  { id: 'infinitive.after-querer-poder', title: 'Infinitive after querer and poder', area: 'syntax' },
  ...expandedA1LessonMeta.map((item) => ({
    id: item.conceptId,
    title: item.title,
    area: item.unitId.split('-')[0],
  })),
]

const initialLessonPlans: LessonPlan[] = [
  { lessonId: 1, unitId: 'people-introductions', type: 'grammar', outcomes: ['Choose subject pronouns for singular people and groups.', 'Use vos for informal singular address and ustedes for plural address.'], requires: [], introduces: ['pronouns.subject', 'pronouns.voseo'], reuses: [], teachingPattern: 'legacy-staged' },
  { lessonId: 2, unitId: 'people-introductions', type: 'grammar', outcomes: ['Conjugate SER with subject pronouns.', 'Use SER to identify people and state professions.'], requires: ['pronouns.subject', 'pronouns.voseo'], introduces: ['verbs.ser.present'], reuses: ['pronouns.subject', 'pronouns.voseo'], teachingPattern: 'legacy-staged' },
  { lessonId: 3, unitId: 'city-existence', type: 'grammar', outcomes: ['Conjugate ESTAR with common subject pronouns.', 'Use ESTAR to describe location and temporary states.'], requires: ['pronouns.subject', 'pronouns.voseo', 'verbs.ser.present'], introduces: ['verbs.estar.present'], reuses: ['pronouns.subject', 'pronouns.voseo', 'verbs.ser.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 4, unitId: 'city-existence', type: 'grammar', outcomes: ['Conjugate IR in the present tense.', 'Use a before destinations and al before a masculine singular destination noun.'], requires: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present'], introduces: ['verbs.ir.present', 'destination.a', 'contraction.al'], reuses: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 5, unitId: 'objects-articles', type: 'grammar', outcomes: ['Conjugate TENER in the present tense.', 'Use common TENER expressions for everyday needs and states.', 'Combine TENER with previously learned verbs in short statements.'], requires: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present', 'verbs.ir.present'], introduces: ['verbs.tener.present', 'tener.expressions'], reuses: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present', 'verbs.ir.present', 'destination.a'], teachingPattern: 'legacy-staged' },
  { lessonId: 6, unitId: 'objects-articles', type: 'grammar', outcomes: ['Choose definite and indefinite articles for familiar nouns.', 'Identify grammatical gender and form regular noun plurals.', 'Apply the stressed-initial-a article exception without changing feminine agreement.'], requires: ['verbs.ser.present', 'verbs.tener.present'], introduces: ['nouns.gender', 'articles.definite-indefinite', 'nouns.plural'], reuses: ['verbs.ser.present', 'verbs.tener.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 7, unitId: 'basic-description', type: 'grammar', outcomes: ['Match common adjectives to noun gender and number.', 'Keep feminine agreement with nouns such as agua even when singular el is used.'], requires: ['nouns.gender', 'articles.definite-indefinite', 'nouns.plural'], introduces: ['adjectives.agreement'], reuses: ['nouns.gender', 'articles.definite-indefinite', 'nouns.plural', 'verbs.ser.present', 'verbs.estar.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 8, unitId: 'basic-description', type: 'grammar', outcomes: ['Form basic yes/no questions and use common question words.', 'Place no immediately before the conjugated verb.', 'Ask simple questions using previously learned verbs.'], requires: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present', 'verbs.ir.present', 'verbs.tener.present'], introduces: ['questions.yes-no', 'questions.words', 'sentences.negation'], reuses: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present', 'verbs.ir.present', 'verbs.tener.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 9, unitId: 'present-foundations', type: 'grammar', outcomes: ['Conjugate regular -AR verbs in the present tense.', 'Use the Buenos Aires vos ending -ás in familiar conversation.'], requires: ['pronouns.subject', 'pronouns.voseo'], introduces: ['verbs.ar.present'], reuses: ['pronouns.subject', 'pronouns.voseo', 'questions.words', 'sentences.negation'], teachingPattern: 'legacy-staged' },
  { lessonId: 10, unitId: 'present-foundations', type: 'grammar', outcomes: ['Conjugate regular -ER and -IR verbs in the present tense.', 'Distinguish the nosotros endings -emos and -imos.', 'Use the Buenos Aires vos endings -és and -ís.'], requires: ['pronouns.subject', 'pronouns.voseo', 'verbs.ar.present'], introduces: ['verbs.er.present', 'verbs.ir.regular.present'], reuses: ['pronouns.subject', 'pronouns.voseo', 'verbs.ar.present', 'questions.words', 'sentences.negation'], teachingPattern: 'legacy-staged' },
  { lessonId: 11, unitId: 'present-foundations', type: 'grammar', outcomes: ['Use common present-tense forms of HACER, QUERER and PODER.', 'Keep the second verb in the infinitive after querer and poder.', 'Combine new verb forms with familiar nouns, articles and sentence patterns.'], requires: ['pronouns.subject', 'pronouns.voseo', 'verbs.ar.present', 'verbs.er.present', 'verbs.ir.regular.present'], introduces: ['verbs.hacer.present', 'verbs.querer.present', 'verbs.poder.present', 'infinitive.after-querer-poder'], reuses: ['pronouns.subject', 'pronouns.voseo', 'verbs.ar.present', 'verbs.er.present', 'verbs.ir.regular.present', 'articles.definite-indefinite', 'questions.words', 'sentences.negation'], teachingPattern: 'legacy-staged' },
]

const unitToChapter = new Map(curriculumUnits.map((unit) => [unit.id, unit.chapterId]))
const chapterConcepts: Record<string, string[]> = {
  'people-identity': ['pronouns.subject', 'pronouns.voseo', 'verbs.ser.present'],
  'places-movement': ['verbs.estar.present', 'verbs.ir.present', 'destination.a'],
  'needs-things': ['verbs.tener.present', 'nouns.gender', 'articles.definite-indefinite', 'nouns.plural'],
  'descriptions-questions': ['adjectives.agreement', 'questions.words', 'sentences.negation'],
  'everyday-actions': ['verbs.ar.present', 'verbs.er.present', 'verbs.ir.regular.present', 'verbs.hacer.present', 'verbs.querer.present', 'verbs.poder.present'],
}
const legacyPublishedExpandedLessonIds = new Set(
  Array.from({ length: 89 }, (_, index) => index + 12),
)

export function getExpandedLessonTeachingPattern(lessonId: number): LessonPlan['teachingPattern'] {
  return legacyPublishedExpandedLessonIds.has(lessonId) ? 'legacy-staged' : 'standard-staged'
}

const communicationLessons = new Set([29, 47, 60, 65, 83, 100])
const vocabularyLessons = new Set([12, 15, 20, 30, 38, 43, 48, 53, 56, 61, 66, 84, 86, 98])

const expandedLessonPlans: LessonPlan[] = expandedA1LessonMeta.map((item) => {
  const chapterId = unitToChapter.get(item.unitId)
  const reusable = chapterId ? chapterConcepts[chapterId] ?? [] : []
  return {
    lessonId: item.lessonId,
    unitId: item.unitId,
    type: communicationLessons.has(item.lessonId) ? 'communication' : vocabularyLessons.has(item.lessonId) ? 'vocabulary' : 'grammar',
    outcomes: [item.outcome],
    requires: reusable,
    introduces: [item.conceptId],
    reuses: reusable,
    teachingPattern: getExpandedLessonTeachingPattern(item.lessonId),
  }
})

export const lessonPlans: LessonPlan[] = [...initialLessonPlans, ...expandedLessonPlans]

export const curriculumDefinition: CurriculumDefinition = {
  levels: curriculumLevels,
  chapters: curriculumChapters,
  units: curriculumUnits,
  concepts: curriculumConcepts,
  plans: lessonPlans,
}

export const activeCourseLevels = curriculumLevels.filter((level) => level.status === 'active')

export function getOrderedLessonIds(definition: CurriculumDefinition = curriculumDefinition): number[] {
  return definition.levels
    .filter((level) => level.status === 'active')
    .flatMap((level) => level.chapterIds.flatMap((chapterId) => {
      const chapter = definition.chapters.find((item) => item.id === chapterId)
      return chapter ? chapter.unitIds.flatMap((unitId) => definition.units.find((unit) => unit.id === unitId)?.lessonIds ?? []) : []
    }))
}

/**
 * The next lesson in sequence becomes available only after every earlier
 * lesson has been passed. Returns null when the active course is complete.
 */
export function getNextAvailableLessonId(completedLessonIds: number[], definition: CurriculumDefinition = curriculumDefinition): number | null {
  const completed = new Set(completedLessonIds)
  return getOrderedLessonIds(definition).find((lessonId) => !completed.has(lessonId)) ?? null
}

/** Completed lessons remain available for review; new lessons require all prerequisites. */
export function isLessonUnlocked(lessonId: number, completedLessonIds: number[], definition: CurriculumDefinition = curriculumDefinition): boolean {
  const orderedIds = getOrderedLessonIds(definition)
  const lessonIndex = orderedIds.indexOf(lessonId)
  if (lessonIndex < 0) return false

  const completed = new Set(completedLessonIds)
  return completed.has(lessonId) || orderedIds.slice(0, lessonIndex).every((previousId) => completed.has(previousId))
}

export function getNextLessonId(currentLessonId: number, definition: CurriculumDefinition = curriculumDefinition): number | null {
  const orderedIds = getOrderedLessonIds(definition)
  const currentIndex = orderedIds.indexOf(currentLessonId)
  return currentIndex >= 0 ? orderedIds[currentIndex + 1] ?? null : null
}

export function getLessonSequenceNumber(lessonId: number, definition: CurriculumDefinition = curriculumDefinition): number | null {
  const index = getOrderedLessonIds(definition).indexOf(lessonId)
  return index >= 0 ? index + 1 : null
}

export function getLessonPlan(lessonId: number) {
  return lessonPlans.find((plan) => plan.lessonId === lessonId)
}

export function getUnitForLesson(lessonId: number) {
  return curriculumUnits.find((unit) => unit.lessonIds.includes(lessonId))
}

export function getChapterForLesson(lessonId: number) {
  const unit = getUnitForLesson(lessonId)
  return unit ? curriculumChapters.find((chapter) => chapter.id === unit.chapterId) : undefined
}

export function getLessonsForChapter(chapterId: string, allLessons: Lesson[]) {
  const chapter = curriculumChapters.find((item) => item.id === chapterId)
  if (!chapter) return []
  const lessonIds = chapter.unitIds.flatMap((unitId) => curriculumUnits.find((unit) => unit.id === unitId)?.lessonIds ?? [])
  return lessonIds.flatMap((id) => allLessons.filter((lesson) => lesson.id === id))
}
