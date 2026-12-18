import type { Lesson } from './data'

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
  teachingPattern: 'legacy-staged' | 'teacher-cycle'
}

export type CurriculumDefinition = {
  levels: CurriculumLevel[]
  chapters: CurriculumChapter[]
  units: CurriculumUnit[]
  concepts: CurriculumConcept[]
  plans: LessonPlan[]
}

export const curriculumLevels: CurriculumLevel[] = [
  { id: 'a1', code: 'A1', title: 'Beginner', description: 'Build the foundations for everyday communication in Buenos Aires.', status: 'active', outcomes: ['Exchange basic personal information.', 'Describe people, locations, movement and everyday needs.', 'Form basic questions, descriptions and present-tense statements.'], chapterIds: ['people-identity', 'places-movement', 'needs-things', 'descriptions-questions', 'everyday-actions'] },
  { id: 'a2', code: 'A2', title: 'Elementary', description: 'Planned next level: handle routine exchanges with greater independence.', status: 'planned', outcomes: [], chapterIds: [] },
  { id: 'b1', code: 'B1', title: 'Intermediate', description: 'Planned level: manage familiar situations and connected conversation.', status: 'planned', outcomes: [], chapterIds: [] },
  { id: 'b2', code: 'B2', title: 'Upper intermediate', description: 'Planned level: communicate fluently across a wider range of contexts.', status: 'planned', outcomes: [], chapterIds: [] },
  { id: 'c1', code: 'C1', title: 'Advanced', description: 'Planned level: use Spanish flexibly and precisely in demanding contexts.', status: 'planned', outcomes: [], chapterIds: [] },
  { id: 'c2', code: 'C2', title: 'Mastery', description: 'Planned level: approach highly proficient, nuanced language use.', status: 'planned', outcomes: [], chapterIds: [] },
]

export const curriculumChapters: CurriculumChapter[] = [
  { id: 'people-identity', levelId: 'a1', order: 1, title: 'People and identity', description: 'Refer to people, introduce yourself and describe who someone is.', outcomes: ['Identify yourself and other people.', 'Introduce people and state basic personal information.'], unitIds: ['people-pronouns', 'identity-ser'] },
  { id: 'places-movement', levelId: 'a1', order: 2, title: 'Places and movement', description: 'Say where people are and where they are going.', outcomes: ['Say where a person is and describe a temporary state.', 'Describe where a person or group is going.'], unitIds: ['location-estar', 'destinations-ir'] },
  { id: 'needs-things', levelId: 'a1', order: 3, title: 'Needs and everyday things', description: 'Talk about possession, everyday needs, objects and noun forms.', outcomes: ['Describe possession and common needs.', 'Use articles and plural nouns for familiar everyday objects.'], unitIds: ['needs-tener', 'nouns-articles'] },
  { id: 'descriptions-questions', levelId: 'a1', order: 4, title: 'Descriptions and questions', description: 'Describe people and things, ask questions and form negative statements.', outcomes: ['Describe familiar people and things using agreement.', 'Ask basic questions and form negative statements.'], unitIds: ['describing-things', 'asking-questions'] },
  { id: 'everyday-actions', levelId: 'a1', order: 5, title: 'Everyday actions', description: 'Build present-tense sentences with regular and common irregular verbs.', outcomes: ['Use regular present-tense verbs in familiar contexts.', 'Use common irregular verbs to express actions, wishes and ability.'], unitIds: ['regular-present', 'irregular-present'] },
]

export const curriculumUnits: CurriculumUnit[] = [
  { id: 'people-pronouns', chapterId: 'people-identity', order: 1, title: 'Talking about people', description: 'Choose the right subject pronoun for the person or group.', outcomes: ['Select pronouns for singular people and groups.'], lessonIds: [1] },
  { id: 'identity-ser', chapterId: 'people-identity', order: 2, title: 'Identity and professions', description: 'Use SER to identify people and state professions.', outcomes: ['Identify a person and state a profession using SER.'], lessonIds: [2] },
  { id: 'location-estar', chapterId: 'places-movement', order: 1, title: 'Location and states', description: 'Use ESTAR to say where someone is and how they feel.', outcomes: ['State where someone is and describe a temporary state using ESTAR.'], lessonIds: [3] },
  { id: 'destinations-ir', chapterId: 'places-movement', order: 2, title: 'Going places', description: 'Use IR with destinations, including the al contraction.', outcomes: ['State where a person or group is going using IR and destination phrases.'], lessonIds: [4] },
  { id: 'needs-tener', chapterId: 'needs-things', order: 1, title: 'Possession and needs', description: 'Use TENER for possession and common physical states.', outcomes: ['State possession and common physical needs using TENER.'], lessonIds: [5] },
  { id: 'nouns-articles', chapterId: 'needs-things', order: 2, title: 'Nouns and articles', description: 'Recognize grammatical gender, articles and plural forms.', outcomes: ['Choose articles that agree with familiar nouns.', 'Form regular plural nouns.'], lessonIds: [6] },
  { id: 'describing-things', chapterId: 'descriptions-questions', order: 1, title: 'Describing people and things', description: 'Match adjectives to noun gender and number.', outcomes: ['Make common adjectives agree in gender and number.'], lessonIds: [7] },
  { id: 'asking-questions', chapterId: 'descriptions-questions', order: 2, title: 'Questions and negative statements', description: 'Ask for information and place negation naturally.', outcomes: ['Ask basic questions and form negative statements.'], lessonIds: [8] },
  { id: 'regular-present', chapterId: 'everyday-actions', order: 1, title: 'Regular present-tense verbs', description: 'Use regular -AR, -ER and -IR verbs in the present tense.', outcomes: ['Conjugate regular -AR, -ER and -IR verbs in the present tense.'], lessonIds: [9, 10] },
  { id: 'irregular-present', chapterId: 'everyday-actions', order: 2, title: 'Common irregular verbs', description: 'Use HACER, QUERER and PODER in common everyday sentences.', outcomes: ['Use common present-tense forms of HACER, QUERER and PODER.'], lessonIds: [11] },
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
]

export const lessonPlans: LessonPlan[] = [
  { lessonId: 1, unitId: 'people-pronouns', type: 'grammar', outcomes: ['Choose subject pronouns for singular people and groups.', 'Use vos for informal singular address and ustedes for plural address.'], requires: [], introduces: ['pronouns.subject', 'pronouns.voseo'], reuses: [], teachingPattern: 'legacy-staged' },
  { lessonId: 2, unitId: 'identity-ser', type: 'grammar', outcomes: ['Conjugate SER with subject pronouns.', 'Use SER to identify people and state professions.'], requires: ['pronouns.subject', 'pronouns.voseo'], introduces: ['verbs.ser.present'], reuses: ['pronouns.subject', 'pronouns.voseo'], teachingPattern: 'legacy-staged' },
  { lessonId: 3, unitId: 'location-estar', type: 'grammar', outcomes: ['Conjugate ESTAR with common subject pronouns.', 'Use ESTAR to describe location and temporary states.'], requires: ['pronouns.subject', 'pronouns.voseo', 'verbs.ser.present'], introduces: ['verbs.estar.present'], reuses: ['pronouns.subject', 'pronouns.voseo', 'verbs.ser.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 4, unitId: 'destinations-ir', type: 'grammar', outcomes: ['Conjugate IR in the present tense.', 'Use a before destinations and al before a masculine singular destination noun.'], requires: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present'], introduces: ['verbs.ir.present', 'destination.a', 'contraction.al'], reuses: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 5, unitId: 'needs-tener', type: 'grammar', outcomes: ['Conjugate TENER in the present tense.', 'Use common TENER expressions for everyday needs and states.', 'Combine TENER with previously learned verbs in short statements.'], requires: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present', 'verbs.ir.present'], introduces: ['verbs.tener.present', 'tener.expressions'], reuses: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present', 'verbs.ir.present', 'destination.a'], teachingPattern: 'legacy-staged' },
  { lessonId: 6, unitId: 'nouns-articles', type: 'grammar', outcomes: ['Choose definite and indefinite articles for familiar nouns.', 'Identify grammatical gender and form regular noun plurals.', 'Apply the stressed-initial-a article exception without changing feminine agreement.'], requires: ['verbs.ser.present', 'verbs.tener.present'], introduces: ['nouns.gender', 'articles.definite-indefinite', 'nouns.plural'], reuses: ['verbs.ser.present', 'verbs.tener.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 7, unitId: 'describing-things', type: 'grammar', outcomes: ['Match common adjectives to noun gender and number.', 'Keep feminine agreement with nouns such as agua even when singular el is used.'], requires: ['nouns.gender', 'articles.definite-indefinite', 'nouns.plural'], introduces: ['adjectives.agreement'], reuses: ['nouns.gender', 'articles.definite-indefinite', 'nouns.plural', 'verbs.ser.present', 'verbs.estar.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 8, unitId: 'asking-questions', type: 'grammar', outcomes: ['Form basic yes/no questions and use common question words.', 'Place no immediately before the conjugated verb.', 'Ask simple questions using previously learned verbs.'], requires: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present', 'verbs.ir.present', 'verbs.tener.present'], introduces: ['questions.yes-no', 'questions.words', 'sentences.negation'], reuses: ['pronouns.subject', 'verbs.ser.present', 'verbs.estar.present', 'verbs.ir.present', 'verbs.tener.present'], teachingPattern: 'legacy-staged' },
  { lessonId: 9, unitId: 'regular-present', type: 'grammar', outcomes: ['Conjugate regular -AR verbs in the present tense.', 'Use the Buenos Aires vos ending -ás in familiar conversation.'], requires: ['pronouns.subject', 'pronouns.voseo'], introduces: ['verbs.ar.present'], reuses: ['pronouns.subject', 'pronouns.voseo', 'questions.words', 'sentences.negation'], teachingPattern: 'legacy-staged' },
  { lessonId: 10, unitId: 'regular-present', type: 'grammar', outcomes: ['Conjugate regular -ER and -IR verbs in the present tense.', 'Distinguish the nosotros endings -emos and -imos.', 'Use the Buenos Aires vos endings -és and -ís.'], requires: ['pronouns.subject', 'pronouns.voseo', 'verbs.ar.present'], introduces: ['verbs.er.present', 'verbs.ir.regular.present'], reuses: ['pronouns.subject', 'pronouns.voseo', 'verbs.ar.present', 'questions.words', 'sentences.negation'], teachingPattern: 'legacy-staged' },
  { lessonId: 11, unitId: 'irregular-present', type: 'grammar', outcomes: ['Use common present-tense forms of HACER, QUERER and PODER.', 'Keep the second verb in the infinitive after querer and poder.', 'Combine new verb forms with familiar nouns, articles and sentence patterns.'], requires: ['pronouns.subject', 'pronouns.voseo', 'verbs.ar.present', 'verbs.er.present', 'verbs.ir.regular.present'], introduces: ['verbs.hacer.present', 'verbs.querer.present', 'verbs.poder.present', 'infinitive.after-querer-poder'], reuses: ['pronouns.subject', 'pronouns.voseo', 'verbs.ar.present', 'verbs.er.present', 'verbs.ir.regular.present', 'articles.definite-indefinite', 'questions.words', 'sentences.negation'], teachingPattern: 'legacy-staged' },
]

export const curriculumDefinition: CurriculumDefinition = {
  levels: curriculumLevels,
  chapters: curriculumChapters,
  units: curriculumUnits,
  concepts: curriculumConcepts,
  plans: lessonPlans,
}

export const activeCourseLevels = curriculumLevels.filter((level) => level.status === 'active')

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
  return allLessons.filter((lesson) => lessonIds.includes(lesson.id))
}
