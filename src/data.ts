import { expandedA1Lessons, markVisiblePronouns } from './expanded-a1-lessons.ts'
import { standardizeVocabularyGloss } from './vocabulary-glossary.ts'
import { getOrderedLessonIds } from './curriculum.ts'
import { lessonPedagogyNotes, lessonSupplementalExamples } from './lesson-pedagogy.ts'

export type Vocab = {
  spanish: string
  english: string
  note?: string
  symbol: string
  color: 'sage' | 'clay' | 'gold' | 'blue'
}

export type ExerciseMode = 'recognize' | 'recall' | 'build' | 'apply'

export type LessonObjective = {
  objectiveId?: string
  title: string
  scenario?: string
  newLanguageIds?: string[]
  guidedPracticeExerciseIds?: string[]
  applicationExerciseIds?: string[]
  cumulativeReviewExerciseIds?: string[]
  explanation: string[]
  examples?: { spanish: string; english: string }[]
  referenceExamples?: { spanish: string; english: string; note?: string }[]
  tableRows?: number[]
}

export type Exercise = {
  id: string
  mode?: ExerciseMode
  choices?: string[]
  wordBank?: string[]
  prompt: string
  hint?: string
  answers: string[]
  explanation: string
  clues?: { level: number; kind: 'context' | 'rule' | 'structure'; text: string }[]
}

export type LessonTranslation = {
  term: string
  translation: string
  context?: string
}

export type Lesson = {
  id: number
  translations?: LessonTranslation[]
  title: string
  subtitle: string
  category: string
  duration: string
  intro: string
  objectives: LessonObjective[]
  testExercises: Exercise[]
  ruleTitle: string
  rule: string
  tableHeaders?: { left: string; right: string }
  table?: { person: string; form: string }[]
  examples: { spanish: string; english: string; note?: string }[]
  vocabulary: Vocab[]
  exercises: Exercise[]
  takeaway: string
}

const initialLessons: Lesson[] = [
  {
    id: 1,
    objectives: [
      {
        title: 'Choose the person word for yourself or one other person',
        explanation: [
          'Use [[yo]] when you speak about yourself. It means [[I]].',
          'Use [[vos]] when speaking informally to one person. In Buenos Aires, [[vos]] is the normal informal choice; [[tú]] is not the local default.',
        ],
        tableRows: [0, 1],

      },
      {
        title: 'Choose the person word for another person',
        explanation: [
          'Use [[él]] for a man and [[ella]] for a woman.',
          '[[Usted]] is the formal or respectful singular form of [[you]]. Use [[vos]] for informal conversation in Buenos Aires.',
        ],
        tableRows: [2, 3, 4],

      },
      {
        title: 'Choose the person words for a group',
        explanation: [
          'Use [[nosotros]] or [[nosotras]] for [[we]]. The form depends on the group.',
          'Use [[ustedes]] when speaking to two or more people. Use [[ellos]] or [[ellas]] for [[they]]. In Argentina, [[ustedes]] is standard; [[vosotros]] is not used in everyday speech.',
        ],
        tableRows: [5, 6, 7],

      },
    ],
    testExercises: [
      { id: 'l01-test-01', mode: 'recognize', prompt: 'Which pronoun refers to a woman?', choices: ['ella', 'él', 'usted', 'nosotros'], answers: ['ella'], explanation: 'Use [[ella]] when the person being referred to is a woman.' },
      { id: 'l01-test-02', mode: 'recall', prompt: 'Write the formal singular person word for “you”.', answers: ['usted'], explanation: '[[Usted]] is the formal or respectful singular form. The everyday informal form in Buenos Aires is [[vos]].' },
      { id: 'l01-test-03', mode: 'apply', prompt: 'You are referring to yourself and a mixed group of friends. Which pronoun do you use?', answers: ['nosotros'], explanation: '[[Nosotros]] refers to a mixed-gender group or an all-male group. [[Nosotras]] is used for an all-female group.' },
    ],
    title: 'Personal pronouns',
    tableHeaders: { left: 'PRONOUN', right: 'MEANING' },
    subtitle: 'Who are we talking about?',
    category: 'Foundations',
    duration: '8 min',
    intro: "A pronoun is a short word used instead of a person's name. It tells us who is speaking or who we mean. In Buenos Aires, use [[vos]] when speaking informally to one person and [[ustedes]] when speaking to two or more people.",
    ruleTitle: 'Person words you need',
    rule: 'Use [[vos]] with one person you know or speak to informally. Use [[ustedes]] when speaking to two or more people. [[Vosotros]] is not used in everyday Argentine Spanish.',
    table: [
      { person: '[[I]]', form: '[[yo]]' },
      { person: '[[you]] (informal, singular)', form: '[[vos]]' },
      { person: '[[he]]', form: '[[él]]' },
      { person: '[[she]]', form: '[[ella]]' },
      { person: '[[you]] (formal, singular)', form: '[[usted]]' },
      { person: '[[we]]', form: '[[nosotros]] / [[nosotras]]' },
      { person: '[[you]] (plural)', form: '[[ustedes]]' },
      { person: '[[they]]', form: '[[ellos]] / [[ellas]]' },
    ],
    examples: [
      { spanish: '¿Y [[vos]]?', english: 'And you? (one person, informal)', note: 'A common way to return a question to one person.' },
      { spanish: '¿Y [[ustedes]]?', english: 'And you all? (two or more people)', note: 'Use ustedes when addressing a group.' },
      { spanish: '[[Ella]] y [[yo]]', english: 'She and I', note: 'person words can be joined to refer to more than one person.' },
    ],
    vocabulary: [
      { spanish: 'yo', english: 'I (the speaker)', symbol: '👤', color: 'sage' },
      { spanish: 'vos', english: 'you (one person, informal)', symbol: '👤', color: 'gold' },
      { spanish: 'él', english: 'he', symbol: '👤', color: 'blue' },
      { spanish: 'ella', english: 'she', symbol: '👤', color: 'clay' },
      { spanish: 'usted', english: 'you (one person, formal or respectful)', symbol: '👤', color: 'blue' },
      { spanish: 'nosotros / nosotras', english: 'we (mixed or masculine / all-feminine group)', symbol: '👥', color: 'sage' },
      { spanish: 'ustedes', english: 'you (two or more people)', symbol: '👥', color: 'gold' },
      { spanish: 'ellos / ellas', english: 'they (masculine or mixed / all-feminine group)', symbol: '👥', color: 'clay' },
    ],
    exercises: [
      { id: 'l01-practice-01', mode: 'recognize', prompt: 'You are speaking informally to one friend. Which person word do you use?', choices: ['vos', 'tú', 'usted', 'ustedes'], answers: ['vos'], explanation: '[[Vos]] is the everyday informal singular choice in Buenos Aires.' },
      { id: 'l01-practice-02', mode: 'recall', prompt: 'Write the feminine plural pronoun for “we”.', answers: ['nosotras'], explanation: '[[Nosotras]] refers to an all-feminine group.' },
      { id: 'l01-practice-03', mode: 'apply', prompt: 'You are introducing yourself and a woman to a new group. Write the two pronouns for “she and I”.', answers: ['ella y yo'], explanation: '[[Ella]] means [[she]], [[yo]] means [[I]], and y joins them.' },
    ],
    takeaway: 'Prioritize [[vos]] and [[ustedes]]. You will hear them constantly in Buenos Aires.',
  },
  {
    id: 2,
    objectives: [
      {
        title: 'Use SER when speaking about one person',
        explanation: [
          'SER is a verb: a word that says what someone is, does or experiences. Its form changes to match the person.',
          'Learn these singular forms together: [[yo]] soy, [[vos]] sos, and [[él]] / [[ella]] / usted es.',
        ],
        tableRows: [0, 1, 2],
      },
      {
        title: 'Use SER when speaking about a group',
        explanation: [
          'Use somos with nosotros or nosotras.',
          'Use son with ustedes and ellos or ellas.',
        ],
        tableRows: [3, 4, 5],
      },
      {
        title: 'Use SER for identity and profession',
        explanation: [
          'Use SER to say who someone is or what job they do.',
          'For a job, say Soy diseñador (“I am a designer”). Do not put un or una before the job word in this sentence.',
        ],
        examples: [{ spanish: 'Soy diseñador.', english: 'I am a designer.' }, { spanish: '[[Ella]] es artista.', english: 'She is an artist.' }, { spanish: 'Somos amigos.', english: 'We are friends.' }],
      },
    ],
    testExercises: [
      { id: 'l02-test-01', mode: 'recognize', prompt: 'Which sentence correctly introduces two male friends?', choices: ['Son amigos.', 'Sos amigos.', 'Es amigos.', 'Somos amigo.'], answers: ['son amigos'], explanation: 'Use son with ellos to introduce two male friends. Amigos is the masculine plural of amigo.' },
      { id: 'l02-test-02', mode: 'recall', prompt: 'Write the nosotros form of SER.', answers: ['somos'], explanation: 'Nosotros / nosotras takes somos.' },
      { id: 'l02-test-03', mode: 'apply', prompt: 'At the gallery, introduce a mixed group of artists.', answers: ['son artistas', 'ellos son artistas'], explanation: 'For a mixed group, use ellos; son is the plural form of SER. Artista has the same form for men and women.' },
    ],
    title: 'SER',
    tableHeaders: { left: 'PERSON WORD', right: 'SER FORM' },
    subtitle: 'Identity, profession and origin',
    category: 'Core verbs',
    duration: '10 min',
    intro: 'SER tells who someone is, their job, where they come from and other defining information. English uses “to be” for both SER and ESTAR, so learn when Spanish uses each one.',
    ruleTitle: 'SER verb forms',
    rule: 'Use SER to say who someone is or what job they do. For a job, say soy diseñador (“I am a designer”); do not put un or una before the job word. For many words ending in a vowel, add -s to talk about more than one: amigo → amigos.',
    table: [
      { person: '[[yo]]', form: 'soy' },
      { person: '[[vos]]', form: 'sos' },
      { person: '[[él]] / [[ella]] / usted', form: 'es' },
      { person: 'nosotros / nosotras', form: 'somos' },
      { person: 'ustedes', form: 'son' },
      { person: 'ellos / ellas', form: 'son' },
    ],
    examples: [
      { spanish: '[[Vos]] sos estudiante.', english: 'You are a student.' },
      { spanish: '[[Ella]] es diseñadora.', english: 'She is a designer.' },
      { spanish: 'Ustedes son artistas.', english: 'You are artists.' },
      { spanish: 'Somos estudiantes.', english: 'We are students.' },
    ],
    vocabulary: [
      { spanish: 'el diseñador / la diseñadora', english: 'the designer', symbol: '✏️', color: 'gold' },
      { spanish: 'el artista / la artista', english: 'the artist', symbol: '🎨', color: 'clay' },
                  { spanish: 'argentino', english: 'Argentine man', symbol: '🇦🇷', color: 'blue' },
      { spanish: 'argentina', english: 'Argentine woman', symbol: '🇦🇷', color: 'blue' },
      { spanish: 'el amigo / la amiga', english: 'the friend', symbol: '👥', color: 'sage' },
      { spanish: 'el / la', english: 'the (article before a masculine / feminine singular noun)', symbol: '🔤', color: 'blue' },
    ],
    exercises: [
{ id: 'l02-practice-01', mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ argentino.”', choices: ['sos', 'soy', 'es', 'son'], answers: ['sos'], explanation: 'The [[vos]] form of SER is sos.' },
      { id: 'l02-practice-02', mode: 'recall', prompt: 'Write the [[vos]] form of SER.', answers: ['sos'], explanation: '[[Vos]] takes sos.' },
            { id: 'l02-practice-03', prompt: 'At a first meeting, tell someone that you are a designer.', hint: 'Say soy + the job word. Do not put un or una before the job word.', answers: ['soy diseñador', 'yo soy diseñador', 'soy diseñadora', 'yo soy diseñadora'], explanation: 'Soy is the [[yo]] form of SER. Use diseñador for a man and diseñadora for a woman.' },
      { id: 'l02-practice-04', prompt: 'Tell your classmate, addressing them as [[vos]], “You are Argentine.”', hint: 'Use [[vos]] and the Argentine form of SER.', answers: ['vos sos argentino', 'sos argentino', 'vos sos argentina', 'sos argentina'], explanation: '[[Vos]] takes sos. Argentine nationality changes with the person: argentino or argentina.' },
      { id: 'l02-practice-05', prompt: 'Introduce your group as friends.', answers: ['somos amigos', 'nosotros somos amigos', 'somos amigas', 'nosotras somos amigas'], explanation: 'Nosotros takes somos. Use amigos for a masculine or mixed group, amigas for an all-feminine group.' },
      { id: 'l02-practice-06', prompt: 'Point to a friend and identify her as an artist.', answers: ['ella es artista', 'es artista'], explanation: '[[Ella]] takes es. Artista has the same form for men and women.' },
    ],
    takeaway: 'SER = identity, profession, origin and defining characteristics. Remember: [[yo]] soy, [[vos]] sos, nosotros somos.',
  },
  {
    id: 3,
    objectives: [
      {
        title: 'Use ESTAR when speaking about one person',
        explanation: [
          'The form of ESTAR changes to match the person.',
          'Match estoy with [[yo]], estás with [[vos]], and está with [[él]] / [[ella]] / usted. Keep the written accents in estás and está.',
        ],
        tableRows: [0, 1, 2],
      },
      {
        title: 'Use ESTAR when speaking about a group',
        explanation: [
          'Use estamos with nosotros or nosotras.',
          'Use están with ustedes and ellos or ellas.',
        ],
        tableRows: [3, 4, 5],
      },
      {
        title: 'Use ESTAR for location and states',
        explanation: [
          'Use ESTAR for location and many feelings or temporary states.',
          'Compare Soy argentino (identity) with Estoy en Buenos Aires (location).',
        ],
        examples: [{ spanish: '¿[[Vos]] estás ocupado?', english: 'Are you busy?' }, { spanish: '[[Ella]] está feliz.', english: 'She is happy.' }, { spanish: 'Estamos en Buenos Aires.', english: 'We are in Buenos Aires.' }],
      },
    ],
    testExercises: [
      { id: 'l03-test-01', mode: 'recognize', prompt: 'Choose the natural sentence for “I am in Buenos Aires.”', choices: ['Estoy en Buenos Aires.', 'Soy en Buenos Aires.', 'Está en Buenos Aires.', 'Estoy Buenos Aires.'], answers: ['estoy en buenos aires'], explanation: 'Use ESTAR for location: Estoy en Buenos Aires.' },
      { id: 'l03-test-02', mode: 'recall', prompt: 'Write the ustedes form of ESTAR, including its written accent.', answers: ['están'], explanation: 'Ustedes takes están, with a written accent on the á.' },
      { id: 'l03-test-03', mode: 'apply', prompt: 'Tell a friend that your group is at home.', answers: ['estamos en casa', 'nosotros estamos en casa', 'nosotras estamos en casa'], explanation: 'Nosotros / nosotras takes estamos. The natural phrase is en casa.' },
    ],
    title: 'ESTAR',
    tableHeaders: { left: 'PERSON WORD', right: 'ESTAR FORM' },
    subtitle: 'Location and temporary states',
    category: 'Core verbs',
    duration: '10 min',
    intro: 'ESTAR is used for location, feelings and many temporary states. English uses “to be” for both SER and ESTAR, so learn the Spanish distinction.',
    ruleTitle: 'ESTAR verb forms',
    rule: 'Use ESTAR to say where someone is or how someone feels. A useful contrast: Soy argentino (identity) but Estoy en Buenos Aires (location).',
    table: [
      { person: '[[yo]]', form: 'estoy' },
      { person: '[[vos]]', form: 'estás' },
      { person: '[[él]] / [[ella]] / usted', form: 'está' },
      { person: 'nosotros / nosotras', form: 'estamos' },
      { person: 'ustedes', form: 'están' },
      { person: 'ellos / ellas', form: 'están' },
    ],
    examples: [
      { spanish: 'Estoy ocupado.', english: 'I am busy.' },
      { spanish: '¿[[Vos]] estás cansada?', english: 'Are you tired? (to a woman)' },
      { spanish: '[[Ella]] está ocupada.', english: 'She is busy.' },
      { spanish: 'Están en Buenos Aires.', english: 'They are in Buenos Aires.' },
    ],
    vocabulary: [
      { spanish: 'cansado / cansada', english: 'tired', symbol: '😴', color: 'blue' },
      { spanish: 'feliz', english: 'happy', symbol: '🙂', color: 'gold' },
      { spanish: 'en casa', english: 'at home', symbol: '🏠', color: 'sage' },
      { spanish: 'en Buenos Aires', english: 'in Buenos Aires', symbol: '📍', color: 'clay' },
      { spanish: 'en', english: 'in / at (preposition marking a location)', symbol: '📍', color: 'gold' },
      { spanish: 'ocupado / ocupada', english: 'busy', symbol: '🗓️', color: 'blue' },
    ],
    exercises: [
{ id: 'l03-practice-01', mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ en casa.”', choices: ['estás', 'estoy', 'está', 'están'], answers: ['estás'], explanation: 'The [[vos]] form of ESTAR is estás.' },
      { id: 'l03-practice-02', mode: 'recall', prompt: 'Write the [[vos]] form of ESTAR.', answers: ['estás'], explanation: '[[Vos]] takes estás, with an accent on the á.' },
            { id: 'l03-practice-03', prompt: 'You get home after a long day. Tell a friend that you are tired.', answers: ['estoy cansado', 'yo estoy cansado', 'estoy cansada', 'yo estoy cansada'], explanation: 'Use estoy for [[yo]] + ESTAR. Cansado/cansada agrees with the person speaking.' },
      { id: 'l03-practice-04', prompt: 'Point to a friend and say that she is at home.', answers: ['ella está en casa', 'está en casa'], explanation: '[[Ella]] takes está. The natural expression is en casa, without an article.' },
      { id: 'l03-practice-05', prompt: 'Tell the teacher where you and your group are.', answers: ['estamos en buenos aires', 'nosotros estamos en buenos aires', 'nosotras estamos en buenos aires'], explanation: 'Nosotros takes estamos. Use estar for location.' },
      { id: 'l03-practice-06', prompt: 'Tell a friend, addressing her as [[vos]], “You are happy today.”', answers: ['vos estás feliz', 'estás feliz'], explanation: '[[Vos]] takes estás. Feliz has the same form for masculine and feminine.' },
    ],
    takeaway: 'ESTAR = location and states. Remember: estoy, estás, está, estamos, están.',
  },
  {
    id: 4,
    objectives: [
      {
        title: 'Choose the IR form for one person',
        explanation: [
          'IR does not follow the usual pattern. Learn its singular forms as a set: voy, vas, va.',
          'They match [[yo]], [[vos]], and [[él]] / [[ella]] / usted.',
        ],
        tableRows: [0, 1, 2],
      },
      {
        title: 'Choose the IR form for a group',
        explanation: [
          'Use vamos with nosotros or nosotras.',
          'Use van with ustedes and ellos or ellas.',
        ],
        tableRows: [3, 4, 5],
      },
      {
        title: 'Name a destination with IR + a',
        explanation: [
          'For a destination, use IR + [[a]] + place: voy [[a]] casa, vas [[a]] Argentina.',
          'Before a masculine noun with el, [[a]] + el contracts to [[al]]: [[al]] trabajo.',
        ],
        examples: [{ spanish: 'Voy [[a]] Buenos Aires.', english: 'I am going to Buenos Aires.' }, { spanish: '¿[[Vos]] vas [[a]] casa?', english: 'Are [[you]] going home?' }, { spanish: 'Ellos van [[al]] trabajo.', english: 'They are going to work.' }],
      },
    ],
    testExercises: [
      { id: 'l04-test-01', mode: 'recognize', prompt: 'Which phrase is correct for “to the workplace”?', choices: ['al trabajo', 'a el trabajo', 'a la trabajo', 'el trabajo a'], answers: ['al trabajo'], explanation: 'The short word [[a]] joins el to make [[al]] before a masculine noun.' },
      { id: 'l04-test-02', mode: 'recall', prompt: 'Write the ustedes form of IR.', answers: ['van'], explanation: 'Ustedes takes van.' },
      { id: 'l04-test-03', mode: 'apply', prompt: 'A friend asks where your group is heading. Answer: “We are going home.”', answers: ['vamos a casa', 'nosotros vamos a casa', 'nosotras vamos a casa'], explanation: 'Use vamos for nosotros / nosotras. The destination phrase is a casa; keep the short word a.' },
    ],
    title: 'IR',
    tableHeaders: { left: 'PERSON WORD', right: 'IR FORM' },
    subtitle: 'Movement and destinations',
    category: 'Core verbs',
    duration: '8 min',
    intro: 'IR means “to go”. It is irregular, so learn its forms as a set. To name a destination, use IR + [[A]] + place.',
    ruleTitle: 'IR verb forms',
    rule: 'The short word [[a]] means “to” when you say where someone is going. Say Voy [[a]] Argentina and Vamos [[a]] Buenos Aires. Do not omit the [[a]].',
    table: [
      { person: '[[yo]]', form: 'voy' },
      { person: '[[vos]]', form: 'vas' },
      { person: '[[él]] / [[ella]] / usted', form: 'va' },
      { person: 'nosotros / nosotras', form: 'vamos' },
      { person: 'ustedes', form: 'van' },
      { person: 'ellos / ellas', form: 'van' },
    ],
    examples: [
      { spanish: 'Voy [[a]] casa.', english: 'I am going home.' },
      { spanish: '¿[[Vos]] vas [[a]] Argentina?', english: 'Are you going to Argentina?' },
      { spanish: 'Vamos [[al]] trabajo.', english: 'We are going to work.' },
      { spanish: 'Van [[a]] Buenos Aires.', english: 'They are going to Buenos Aires.' },
    ],
    vocabulary: [
      { spanish: 'ir', english: 'to go', symbol: '➡️', color: 'blue' },
      { spanish: 'a', english: 'to (destination)', symbol: '→', color: 'gold' },
      { spanish: 'la casa', english: 'the house', symbol: '🏠', color: 'sage' },
      { spanish: 'a casa', english: 'home (destination; without an article)', symbol: '🏡', color: 'sage' },
      { spanish: 'el trabajo', english: 'work / the workplace', symbol: '💼', color: 'clay' },
      { spanish: 'al', english: 'to the (contraction of a + el)', symbol: '➡️', color: 'gold' },
      { spanish: 'Buenos Aires', english: 'Buenos Aires', symbol: '🏙️', color: 'blue' },
      { spanish: 'Argentina', english: 'Argentina', symbol: '🇦🇷', color: 'sage' },
    ],
    exercises: [
{ id: 'l04-practice-01', mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ a casa.”', choices: ['vas', 'voy', 'va', 'vamos'], answers: ['vas'], explanation: 'The [[vos]] form of IR is vas.' },
      { id: 'l04-practice-02', mode: 'recall', prompt: 'Write the [[vos]] form of IR.', answers: ['vas'], explanation: '[[Vos]] takes vas.' },
            { id: 'l04-practice-03', prompt: 'Your friend asks where you are going. Say that you are going to Buenos Aires.', answers: ['voy a buenos aires', 'yo voy a buenos aires'], explanation: 'Voy is the [[yo]] form of IR. Keep the short word [[a]] before the destination.' },
      { id: 'l04-practice-04', prompt: 'Tell a friend that your group is going to Argentina next.', answers: ['vamos a argentina', 'nosotros vamos a argentina', 'nosotras vamos a argentina'], explanation: 'Nosotros takes vamos. The destination needs [[a]]: vamos [[a]] Argentina.' },
      { id: 'l04-practice-05', prompt: 'Tell a friend, addressing her as [[vos]], “You are going home.”', answers: ['vos vas a casa', 'vas a casa'], explanation: '[[Vos]] takes vas. The destination phrase is [[a]] casa.' },
      { id: 'l04-practice-06', prompt: 'Point to two colleagues leaving for work.', answers: ['ellos van al trabajo', 'van al trabajo', 'ellas van al trabajo'], explanation: 'Ellos/ellas take van. [[A]] + el contracts to [[al]]: [[al]] trabajo.' },
    ],
    takeaway: 'IR = movement. For a destination, remember the pattern: IR + [[A]] + place.',
  },
  {
    id: 5,
    objectives: [
      {
        title: 'Use TENER for one person',
        explanation: [
          'TENER means to have.',
          'Learn its singular forms together: [[yo]] tengo, [[vos]] tenés, and [[él]] / [[ella]] / usted tiene.',
        ],
        tableRows: [0, 1, 2],
      },
      {
        title: 'Use TENER for a group',
        explanation: [
          'Use tenemos with nosotros or nosotras.',
          'Use tienen with ustedes and ellos or ellas.',
        ],
        tableRows: [3, 4, 5],
      },
      {
        title: 'Use TENER for possession and everyday needs',
        explanation: [
          'Use TENER for possession and everyday expressions such as tener hambre, tener sed, and tener sueño.',
          'Spanish says have hunger; English says I am hungry. Learn the Spanish expression rather than translating it word for word.',
        ],
        examples: [{ spanish: 'Tengo hambre.', english: 'I am hungry.' }, { spanish: 'Tenés sed.', english: 'You are thirsty.' }, { spanish: 'Tenemos tiempo.', english: 'We have time.' }, { spanish: '[[Ella]] tiene sueño.', english: 'She is sleepy.' }],
      },
    ],
    testExercises: [
      { id: 'l05-test-01', mode: 'recognize', prompt: 'Choose the correct sentence for “You are hungry” in everyday Buenos Aires Spanish.', choices: ['Tenés hambre.', 'Tengo hambre.', 'Tiene hambre.', 'Tienen hambre.'], answers: ['tenés hambre'], explanation: 'Spanish uses tener hambre. The [[vos]] form is tenés.' },
      { id: 'l05-test-02', mode: 'recall', prompt: 'Write the [[yo]] form of TENER.', answers: ['tengo'], explanation: 'The [[yo]] form is tengo.' },
      { id: 'l05-test-03', mode: 'apply', prompt: 'At a gallery introduction, say you are a designer and that you are in Buenos Aires.', answers: ['soy diseñador y estoy en buenos aires', 'yo soy diseñador y estoy en buenos aires', 'soy diseñadora y estoy en buenos aires', 'yo soy diseñadora y estoy en buenos aires'], explanation: 'Use SER for profession (soy diseñador/diseñadora) and ESTAR for location (estoy en Buenos Aires).' },
      { id: 'l05-test-04', mode: 'apply', prompt: 'Tell a friend, addressing her as [[vos]], “You are going home and you are thirsty.”', answers: ['vas a casa y tenés sed', 'vos vas a casa y tenés sed'], explanation: 'Use vas a casa for the destination and tenés sed for the everyday state.' },
      { id: 'l05-test-05', mode: 'apply', prompt: 'Introduce your group as friends, then say you have time.', answers: ['somos amigos y tenemos tiempo', 'nosotros somos amigos y tenemos tiempo', 'somos amigas y tenemos tiempo', 'nosotras somos amigas y tenemos tiempo'], explanation: 'Use somos for identity and tenemos for possession.' },
    ],
    title: 'TENER',
    tableHeaders: { left: 'PERSON WORD', right: 'TENER FORM' },
    subtitle: 'Possession and everyday needs',
    category: 'Core verbs',
    duration: '10 min',
    intro: 'TENER means “to have”. Spanish also uses it for several everyday states that English expresses with “to be”. You say tengo hambre, literally “I have hunger”.',
    ruleTitle: 'TENER verb forms',
    rule: 'Use TENER for possession and common expressions such as hunger, thirst and sleepiness. Do not translate these expressions word for word from English.',
    table: [
      { person: '[[yo]]', form: 'tengo' },
      { person: '[[vos]]', form: 'tenés' },
      { person: '[[él]] / [[ella]] / usted', form: 'tiene' },
      { person: 'nosotros / nosotras', form: 'tenemos' },
      { person: 'ustedes', form: 'tienen' },
      { person: 'ellos / ellas', form: 'tienen' },
    ],
    examples: [
      { spanish: '¿Tenés sueño?', english: 'Are you sleepy?' },
      { spanish: '[[Ella]] tiene sed.', english: 'She is thirsty.' },
      { spanish: 'Tienen hambre.', english: 'They are hungry.' },
      { spanish: 'Tengo tiempo.', english: 'I have time.' },
    ],
    vocabulary: [
      { spanish: 'hambre', english: 'hunger', symbol: '🍽️', color: 'gold' },
      { spanish: 'sed', english: 'thirst', symbol: '🥛', color: 'blue' },
      { spanish: 'sueño', english: 'sleepiness', symbol: '🌙', color: 'sage' },
      { spanish: 'tiempo', english: 'time', symbol: '⏳', color: 'clay' },
      
    ],
    exercises: [
{ id: 'l05-practice-01', mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ sed.”', choices: ['tenés', 'tengo', 'tiene', 'tienen'], answers: ['tenés'], explanation: 'The [[vos]] form of TENER is tenés.' },
      { id: 'l05-practice-02', mode: 'recall', prompt: 'Write the [[vos]] form of TENER.', answers: ['tenés'], explanation: '[[Vos]] takes tenés, with an accent on the é.' },
            { id: 'l05-practice-03', prompt: 'Before lunch, tell a friend that you are hungry.', answers: ['tengo hambre', 'yo tengo hambre'], explanation: 'Spanish uses tener hambre, literally “to have hunger”. Tengo is the [[yo]] form.' },
      { id: 'l05-practice-04', prompt: 'Tell a friend, addressing her as [[vos]], “You are thirsty.”', answers: ['tenés sed', 'vos tenés sed'], explanation: '[[Vos]] takes tenés. The natural expression is tener sed.' },
      { id: 'l05-practice-05', prompt: 'Tell a friend that your group has time.', answers: ['tenemos tiempo', 'nosotros tenemos tiempo', 'nosotras tenemos tiempo'], explanation: 'Nosotros takes tenemos.' },
      { id: 'l05-practice-06', mode: 'apply', prompt: 'Explain that a friend is sleepy.', answers: ['ella tiene sueño', 'tiene sueño'], explanation: 'Use tiene with [[ella]]. Spanish uses tener sueño to describe sleepiness.' },
    ],
    takeaway: 'TENER = to have. Learn the everyday expressions: tengo hambre, tenés sed, tenemos sueño.',
  },

  {
    id: 6,
    title: 'Articles and nouns',
    subtitle: 'Words before nouns: el, la, un and una',
    category: 'Grammar foundations',
    duration: '10 min',
    intro: 'Spanish names for people and things are called nouns. Before many nouns, you see a short word such as el, la, un or una; this is called an article. Each noun belongs to a masculine or feminine group. This masculine or feminine group is part of how Spanish words work; it does not tell you whether the thing itself is male or female. A noun can name one thing (singular) or more than one (plural). Learn the noun with its article.',
    ruleTitle: 'Match the article to the noun',
    rule: 'Use el or la when you mean a specific thing: el libro, la mesa. Use los or las for more than one specific thing. Use un or una when you introduce one non-specific thing, and unos or unas for a group. The article changes to match the noun’s masculine or feminine group and whether it names one thing or more than one.',
    objectives: [
      {
        title: 'Choose el, la, los or las for a specific thing',
        explanation: [
          'Use el before a masculine noun and la before a feminine noun when talking about a specific thing: el libro, la mesa.',
          'The masculine or feminine group a noun belongs to is part of its grammar. It does not tell you whether a thing is male or female. Some endings are useful clues, but learn each noun with its article. Use el before singular agua because its first a is pronounced strongly at the start of the word. Agua is still feminine, so the describing word stays feminine: el agua fría and las aguas frías. When another word comes between the article and agua, use la: la misma agua.',
        ],
        examples: [
          { spanish: 'el libro', english: 'the book' },
          { spanish: 'la mesa', english: 'the table' },
          { spanish: 'el café', english: 'the coffee' },
          { spanish: 'la estación', english: 'the station' },
          { spanish: 'el agua', english: 'the water' },
        ],
      },
      {
        title: 'Change a noun from one thing to more than one',
        explanation: [
          'Use los before more than one masculine noun and las before more than one feminine noun. The article and noun both show that you mean more than one.',
          'For nouns ending in a vowel, add -s (libro → libros). For nouns ending in a consonant, add -es (ciudad → ciudades). For nouns ending in z, change z to c before adding -es: lápiz → lápices.',
        ],
        examples: [
          { spanish: 'los libros', english: 'the books' },
          { spanish: 'las mesas', english: 'the tables' },
          { spanish: 'las ciudades', english: 'the cities' },
          { spanish: 'los lápices', english: 'the pencils' },
        ],
      },
      {
        title: 'Use un, una, unos or unas to introduce something',
        explanation: [
          'Use un before a masculine noun and una before a feminine noun when introducing one thing: un libro, una mesa.',
          'Use un before agua because the first a is pronounced strongly at the start of the word. Agua remains feminine; in a café request, un agua means one serving of water. Use unos or unas before a group: unos libros, unas mesas. Choose the form that matches the noun’s masculine or feminine group.',
        ],
        examples: [
          { spanish: 'un café', english: 'a coffee' },
          { spanish: 'una mesa', english: 'a table' },
          { spanish: 'unos libros', english: 'some books' },
          { spanish: 'unas mesas', english: 'some tables' },
          { spanish: 'un agua', english: 'one serving of water (as in a café order)' },
        ],
      },
    ],
    examples: [
      { spanish: 'El libro está en casa.', english: 'The book is at home.' },
      { spanish: 'La mesa está en casa.', english: 'The table is at home.' },
      { spanish: 'Tengo dos libros.', english: 'I have two books.' },
      { spanish: 'Un café, por favor.', english: 'A coffee, please.' },
    ],
    vocabulary: [
      { spanish: 'el / la', english: 'the (masculine / feminine singular)', symbol: '🔤', color: 'sage' },
      { spanish: 'los / las', english: 'the (masculine / feminine plural)', symbol: '🔤', color: 'blue' },
      { spanish: 'un / una', english: 'a / an (masculine / feminine)', symbol: '🔠', color: 'gold' },
      { spanish: 'unos / unas', english: 'some (masculine / feminine plural)', symbol: '🔠', color: 'clay' },
      { spanish: 'el libro', english: 'the book', symbol: '📘', color: 'blue' },
      { spanish: 'la mesa', english: 'the table', symbol: '🪑', color: 'sage' },
      { spanish: 'el café', english: 'the coffee', symbol: '☕', color: 'gold' },
      { spanish: 'la ciudad', english: 'the city', symbol: '🏙️', color: 'clay' },
      { spanish: 'la estación', english: 'the station', symbol: '🚉', color: 'blue' },
      { spanish: 'el agua', english: 'the water', symbol: '💧', color: 'blue' },
      { spanish: 'el lápiz', english: 'the pencil', symbol: '✏️', color: 'gold' },
      { spanish: 'dos', english: 'two', symbol: '2️⃣', color: 'sage' },
      { spanish: 'por favor', english: 'please', symbol: '🙏', color: 'clay' },
    ],
    exercises: [
      { id: 'l06-practice-01', mode: 'recognize', prompt: 'Choose the correct phrase for “the station”.', choices: ['la estación', 'el estación', 'las estación', 'los estación'], answers: ['la estación'], explanation: 'Estación is feminine singular, so it takes la.' },
      { id: 'l06-practice-02', mode: 'recall', prompt: 'Write the plural form of “el libro”.', answers: ['los libros'], explanation: 'Libro ends in a vowel, so add -s and use the plural article los.' },
      { id: 'l06-practice-03', mode: 'apply', prompt: 'At a café, politely order one coffee.', answers: ['un café por favor'], explanation: 'Use un with the masculine noun café. Por favor makes the request polite.' },
      { id: 'l06-practice-04', mode: 'recognize', prompt: 'Which phrase means “some tables”?', choices: ['unas mesas', 'unos mesas', 'una mesas', 'las mesa'], answers: ['unas mesas'], explanation: 'Mesas is feminine plural, so use unas for “some”.' },
      { id: 'l06-practice-05', mode: 'recognize', prompt: 'Choose the correct phrase for “the water”.', choices: ['el agua', 'la agua', 'los agua', 'el aguas'], answers: ['el agua'], explanation: 'Agua is feminine. Use el before singular agua because its first a is pronounced strongly at the start of the word. The noun stays feminine.' },
      { id: 'l06-practice-06', mode: 'recognize', prompt: 'At a café, which form is preferred for one serving of water?', choices: ['un agua', 'una agua', 'unos agua', 'unas aguas'], answers: ['un agua'], explanation: 'Use un before agua because the first a is pronounced strongly at the start of the word. Agua remains feminine; in this café request, un agua means one serving of water.' },
    ],
    testExercises: [
      { id: 'l06-test-01', mode: 'recognize', prompt: 'Choose the correct article for ciudad.', choices: ['la ciudad', 'el ciudad', 'las ciudad', 'los ciudad'], answers: ['la ciudad'], explanation: 'Ciudad belongs to the feminine group and names one city, so use la ciudad.' },
      { id: 'l06-test-02', mode: 'recall', prompt: 'Write the plural form of “la estación”.', answers: ['las estaciones'], explanation: 'Estación ends in a consonant, so add -es and use las.' },
      { id: 'l06-test-03', mode: 'recall', prompt: 'Write the plural form of “el lápiz”.', answers: ['los lápices'], explanation: 'A noun ending in z changes z to c before -es: lápiz becomes lápices.' },
      { id: 'l06-test-04', mode: 'apply', prompt: 'At the station, write “the city” in Spanish on a map.', answers: ['la ciudad'], explanation: 'Ciudad belongs to the feminine group, so use la.' },
      { id: 'l06-test-05', mode: 'recognize', prompt: 'Choose the correct plural phrase for “the waters”.', choices: ['las aguas', 'los aguas', 'las agua', 'el aguas'], answers: ['las aguas'], explanation: 'The plural article is las because agua remains feminine.' },
    ],
    takeaway: 'Learn every noun with its article. Match both the article and the noun to singular or plural.',
  },
  {
    id: 7,
    title: 'Describing words: match the noun',
    subtitle: 'Describe people and things with words such as nuevo and grande',
    category: 'Grammar foundations',
    duration: '9 min',
    intro: 'An adjective is a describing word, such as nuevo (new), grande (big) or caro (expensive). In Spanish, its form often changes to match the noun it describes. This match is called agreement. The noun’s masculine or feminine group and whether it names one thing or more than one affect the adjective form.',
    ruleTitle: 'Make the describing word match the noun',
    rule: 'Many describing words ending in -o use -o with a masculine noun and -a with a feminine noun. Add -s for more than one: nuevo, nueva, nuevos, nuevas. Words ending in -e and many words ending in a consonant use the same form for masculine and feminine nouns, but still change when the noun names more than one thing. In a simple description, the describing word usually comes after the noun.',
    objectives: [
      {
        title: 'Match the describing word to a masculine or feminine noun',
        explanation: [
          'Many adjectives ending in -o use -o with a masculine noun and -a with a feminine noun: un libro nuevo, una mesa nueva.',
          'The describing word matches the noun, not the person speaking. Keep the noun and its describing word together.',
        ],
        examples: [
          { spanish: 'un libro nuevo', english: 'a new book' },
          { spanish: 'una mesa nueva', english: 'a new table' },
          { spanish: 'un café caro', english: 'an expensive coffee' },
          { spanish: 'una ciudad pequeña', english: 'a small city' },
        ],
      },
      {
        title: 'Match the describing word to one thing or more than one',
        explanation: [
          'With plural nouns, make the adjective plural too. After a vowel, many adjectives add -s: nuevo → nuevos.',
          'The article, noun and describing word all match: los libros nuevos, las mesas nuevas.',
        ],
        examples: [
          { spanish: 'los libros nuevos', english: 'the new books' },
          { spanish: 'las mesas nuevas', english: 'the new tables' },
          { spanish: 'los cafés caros', english: 'the expensive coffees' },
        ],
      },
      {
        title: 'Use describing words with the same masculine and feminine form',
        explanation: [
          'Many adjectives ending in -e and many ending in a consonant have the same masculine and feminine form: un libro interesante, una película interesante, un libro grande.',
          'These words still change when the noun names more than one thing: interesante becomes interesantes and grande becomes grandes. In a simple description, the adjective usually follows the noun.',
        ],
        examples: [
          { spanish: 'un libro interesante', english: 'an interesting book' },
          { spanish: 'una película interesante', english: 'an interesting movie' },
          { spanish: 'dos películas interesantes', english: 'two interesting movies' },
        ],
      },
      {
        title: 'Keep the feminine form with el agua',
        explanation: [
          'Use el before singular agua because its first a is pronounced strongly at the start of the word. The noun itself is still feminine.',
          'The describing word must therefore use its feminine form: el agua fría. For more than one, say las aguas frías.',
        ],
        examples: [
          { spanish: 'el agua fría', english: 'the cold water' },
          { spanish: 'las aguas frías', english: 'the cold waters' },
        ],
      },
    ],
    examples: [
      { spanish: 'El libro es barato.', english: 'The book is inexpensive.' },
      { spanish: 'La película es interesante.', english: 'The movie is interesting.' },
      { spanish: 'La mesa es grande.', english: 'The table is big.' },
      { spanish: 'La mesa es alta.', english: 'The table is tall.' },
      { spanish: 'El café es caro.', english: 'The coffee is expensive.' },
    ],
    vocabulary: [
      { spanish: 'nuevo / nueva', english: 'new', symbol: '✨', color: 'blue' },
      { spanish: 'pequeño / pequeña', english: 'small', symbol: '🤏', color: 'sage' },
      { spanish: 'alto / alta', english: 'tall / high', symbol: '📏', color: 'gold' },
      { spanish: 'grande', english: 'big / large', symbol: '🏢', color: 'clay' },
      { spanish: 'interesante', english: 'interesting', symbol: '💡', color: 'blue' },
      { spanish: 'caro / cara', english: 'expensive', symbol: '💳', color: 'gold' },
      { spanish: 'barato / barata', english: 'cheap / inexpensive', symbol: '🏷️', color: 'sage' },
      { spanish: 'frío / fría', english: 'cold', symbol: '❄️', color: 'blue' },
      { spanish: 'la película', english: 'the movie', symbol: '🎬', color: 'clay' },
    ],
    exercises: [
      { id: 'l07-practice-01', mode: 'recognize', prompt: 'Complete: “La mesa es ___.”', choices: ['nueva', 'nuevo', 'nuevos', 'nuevas'], answers: ['nueva'], explanation: 'Mesa belongs to the feminine group and names one thing, so use nueva.' },
      { id: 'l07-practice-02', mode: 'recall', prompt: 'Change pequeño to agree with a feminine singular noun.', answers: ['pequeña'], explanation: 'A feminine singular noun takes pequeña.' },
      { id: 'l07-practice-03', mode: 'apply', prompt: 'You are describing several books. Say that they are expensive.', answers: ['los libros son caros'], explanation: 'Libros belongs to the masculine group and names more than one book, so use caros.' },
      { id: 'l07-practice-04', mode: 'recognize', prompt: 'Which phrase has the correct describing word for the noun?', choices: ['las mesas nuevas', 'las mesas nuevo', 'los mesas nuevas', 'la mesas nuevos'], answers: ['las mesas nuevas'], explanation: 'Mesas belongs to the feminine group and names more than one table, so use las and nuevas.' },
      { id: 'l07-practice-05', mode: 'recognize', prompt: 'Complete: “El agua está ___.”', choices: ['fría', 'frío', 'frías', 'fríos'], answers: ['fría'], explanation: 'Agua is feminine, so the describing word is fría even though the singular article is el.' },
    ],
    testExercises: [
      { id: 'l07-test-01', mode: 'recognize', prompt: 'Choose the correct phrase for “a big city”.', choices: ['una ciudad grande', 'un ciudad grande', 'una ciudad grandes', 'unas ciudad grande'], answers: ['una ciudad grande'], explanation: 'Ciudad belongs to the feminine group, so use una. Grande has the same form with masculine and feminine nouns.' },
      { id: 'l07-test-02', mode: 'recall', prompt: 'Write the plural form of interesante.', answers: ['interesantes'], explanation: 'Adjectives ending in a vowel usually add -s for the plural.' },
      { id: 'l07-test-03', mode: 'apply', prompt: 'Say that the tables are small.', answers: ['las mesas son pequeñas'], explanation: 'Mesas is feminine plural, so pequeño becomes pequeñas.' },
      { id: 'l07-test-04', mode: 'recognize', prompt: 'Choose the correct phrase for “the cold water”.', choices: ['el agua fría', 'el agua frío', 'la agua fría', 'las aguas fría'], answers: ['el agua fría'], explanation: 'Use el before singular agua, but keep the noun and describing word feminine.' },
    ],
    takeaway: 'Match adjectives to the noun: gender first, then number. Grande and interesante do not change for gender.',
  },
  {
    id: 8,
    title: 'Questions and negation',
    subtitle: 'Ask for information and say no',
    category: 'Everyday communication',
    duration: '10 min',
    intro: 'Use question words to ask for information, and put no directly before a verb form that matches the person to make a negative sentence.',
    ruleTitle: 'Build a clear question or negative',
    rule: 'A yes/no question often uses the same word order as a statement. When speaking, your voice shows that it is a question; in writing, use an opening inverted question mark and a closing question mark. To make a statement negative, put no immediately before the verb form that matches the person.',
    objectives: [
      {
        title: 'Ask yes/no questions',
        explanation: [
          'A yes/no question can keep the same word order as a statement: ¿Tenés tiempo? When you speak, your voice helps show that it is a question. The voice pattern can vary, so do not rely on one fixed rise.',
          'In writing, put ¿ at the beginning and ? at the end of a question. The marks do not change the verb form.',
        ],
        examples: [
          { spanish: '¿Estás en casa?', english: 'Are you at home?' },
          { spanish: '¿Vas a casa mañana?', english: 'Are you going home tomorrow?' },
        ],
      },
      {
        title: 'Choose the right question word',
        explanation: [
          'Use qué for what, quién for who, dónde for where, cuándo for when, and cómo for how.',
          'Use por qué to ask why. Keep the written accent in question words such as qué, quién, dónde, cuándo and cómo. The accent helps distinguish a question word such as qué from que, which joins parts of a sentence.',
        ],
        examples: [
          { spanish: '¿Qué tenés?', english: 'What do you have?' },
          { spanish: '¿Dónde está la estación?', english: 'Where is the station?' },
          { spanish: '¿Quién está acá?', english: 'Who is here?' },
          { spanish: '¿Cuándo vas a casa?', english: 'When are you going home?' },
          { spanish: '¿Cómo estás?', english: 'How are you?' },
          { spanish: '¿Por qué no estás en casa?', english: 'Why are you not at home?' },
        ],
      },
      {
        title: 'Make a sentence negative',
        explanation: [
          'Put no immediately before the verb form that matches the person: estoy → no estoy, tengo → no tengo, voy → no voy.',
          'Do not put no after the verb. The rest of the sentence stays in its usual order: No estoy en casa.',
        ],
        examples: [
          { spanish: 'No estoy en casa.', english: 'I am not at home.' },
          { spanish: 'No tengo tiempo.', english: 'I do not have time.' },
          { spanish: 'No voy hoy.', english: 'I am not going today.' },
        ],
      },
    ],
    examples: [
      { spanish: '¿Qué tenés hoy?', english: 'What do you have today?' },
      { spanish: '¿Cómo estás hoy?', english: 'How are you today?' },
      { spanish: 'No voy mañana.', english: 'I am not going tomorrow.' },
      { spanish: 'Sí, estoy en casa.', english: 'Yes, I am at home.' },
    ],
    vocabulary: [
      { spanish: 'qué', english: 'what', symbol: '❔', color: 'blue' },
      { spanish: 'quién', english: 'who', symbol: '👤', color: 'sage' },
      { spanish: 'dónde', english: 'where', symbol: '📍', color: 'clay' },
      { spanish: 'cuándo', english: 'when', symbol: '🗓️', color: 'gold' },
      { spanish: 'cómo', english: 'how', symbol: '💬', color: 'blue' },
      { spanish: 'por qué', english: 'why', symbol: '❓', color: 'sage' },
      { spanish: 'no', english: 'no / not', symbol: '🚫', color: 'clay' },
      { spanish: 'sí', english: 'yes', symbol: '✅', color: 'gold' },
      { spanish: 'hoy', english: 'today', symbol: '☀️', color: 'gold' },
      { spanish: 'mañana', english: 'tomorrow; also “morning” in some phrases', symbol: '🌅', color: 'blue' },
    ],
    exercises: [
      { id: 'l08-practice-01', mode: 'recognize', prompt: 'Which question word asks about a place?', choices: ['dónde', 'cuándo', 'quién', 'qué'], answers: ['dónde'], explanation: 'Dónde asks where something or someone is.' },
      { id: 'l08-practice-02', mode: 'recall', prompt: 'Make “tengo tiempo” negative.', answers: ['no tengo tiempo'], explanation: 'Put no immediately before the verb form that matches the person tengo.' },
      { id: 'l08-practice-03', mode: 'apply', prompt: 'Ask a friend informally whether they are at home.', answers: ['estás en casa', 'vos estás en casa'], explanation: 'Use the [[vos]] form estás. The person word is optional; the written question marks show that it is a question.' },
      { id: 'l08-practice-04', mode: 'recognize', prompt: 'Which sentence says “I am not going today”?', choices: ['No voy hoy.', 'Voy no hoy.', 'No estoy hoy voy.', 'Hoy no voy a casa.'], answers: ['no voy hoy'], explanation: 'No goes directly before the verb form that matches the person voy.' },
    ],
    testExercises: [
      { id: 'l08-test-01', mode: 'recognize', prompt: 'Choose the correctly formed negative sentence.', choices: ['No tengo tiempo.', 'Tengo no tiempo.', 'No tiempo tengo.', 'Tengo tiempo no.'], answers: ['no tengo tiempo'], explanation: 'Place no directly before the verb form that matches the person.' },
      { id: 'l08-test-02', mode: 'recall', prompt: 'Write the question word meaning “why”.', answers: ['por qué'], explanation: 'Por qué is written as two words with an accent on qué in a direct question.' },
      { id: 'l08-test-03', mode: 'apply', prompt: 'Ask a friend, addressing her as [[vos]], “What do you have?”', answers: ['qué tenés'], explanation: 'Qué asks what, and tenés is the Buenos Aires [[vos]] form of tener.' },
    ],
    takeaway: 'Ask with a question word or question intonation. To negate a verb, put no immediately before it.',
  },
  {
    id: 9,
    title: 'Regular -AR verbs',
    subtitle: 'Talk about work, study and daily actions',
    category: 'Core verbs',
    duration: '11 min',
    intro: 'A verb is a word that tells an action or state. The base form of a verb ending in -ar, such as hablar, changes when you use it in a sentence. These are forms used for actions happening now or regularly. In Buenos Aires, the informal [[vos]] form ends in -ás.',
    ruleTitle: 'Forms of -AR verbs for actions now or regularly',
    rule: 'A base form is the form shown on a vocabulary card, before it changes to fit a person: hablar. To use it in a sentence, remove -ar and add an ending: -o, -ás, -a, -amos or -an. With [[vos]], use hablás, trabajás and estudiás; do not use the [[tú]] form in this course.',
    tableHeaders: { left: 'PERSON WORD', right: 'HABLAR FORM' },
    table: [
      { person: '[[yo]]', form: 'hablo' },
      { person: '[[vos]]', form: 'hablás' },
      { person: '[[él]] / [[ella]] / usted', form: 'habla' },
      { person: 'nosotros / nosotras', form: 'hablamos' },
      { person: 'ustedes', form: 'hablan' },
      { person: 'ellos / ellas', form: 'hablan' },
    ],
    objectives: [
      {
        title: 'Use the -AR forms for one person',
        explanation: [
          'Start with the base form hablar, remove -ar, and add -o for [[yo]], -ás for [[vos]], and -a for [[él]], [[ella]] or usted.',
          'The middle part of the verb stays the same in these forms. Keep the accent in the [[vos]] ending: hablás, not hablas.',
        ],
        tableRows: [0, 1, 2],
      },
      {
        title: 'Use the -AR forms for a group',
        explanation: [
          'Use -amos with nosotros or nosotras. Use -an with ustedes and ellos or ellas.',
          'You can often leave out the person word when the verb ending already shows who is speaking: Hablamos español.',
        ],
        tableRows: [3, 4, 5],
      },
      {
        title: 'Describe everyday activities with regular -AR verbs',
        explanation: [
          'The same endings work with regular verbs such as trabajar, estudiar and comprar.',
          'Use the base form to name the action and the verb form that matches the person to say who does it: trabajo, trabajás, trabajamos.',
        ],
        examples: [
          { spanish: 'Trabajo en Buenos Aires.', english: 'I work in Buenos Aires.' },
          { spanish: '¿[[Vos]] trabajás hoy?', english: 'Do you work today?' },
          { spanish: 'Estudiamos español.', english: 'We study Spanish.' },
          { spanish: 'Comprás un café.', english: 'You buy a coffee.' },
        ],
      },
    ],
    examples: [
      { spanish: 'Camino al trabajo.', english: 'I walk to work.' },
      { spanish: 'Trabajo en la oficina.', english: 'I work in the office.' },
      { spanish: 'Estudiás español.', english: 'You study Spanish.' },
      { spanish: 'Compro un café.', english: 'I buy a coffee.' },
    ],
    vocabulary: [
      { spanish: 'hablar', english: 'to speak / talk', symbol: '💬', color: 'blue' },
      { spanish: 'trabajar', english: 'to work', symbol: '💼', color: 'sage' },
      { spanish: 'estudiar', english: 'to study', symbol: '📚', color: 'gold' },
      { spanish: 'comprar', english: 'to buy', symbol: '🛍️', color: 'clay' },
            { spanish: 'el trabajo', english: 'the job / work', symbol: '🧰', color: 'gold' },
      { spanish: 'el español', english: 'Spanish (the language)', symbol: '🇦🇷', color: 'sage' },
      { spanish: 'la oficina', english: 'the office', symbol: '🏢', color: 'clay' },
      { spanish: 'el centro', english: 'downtown / the city centre', symbol: '📍', color: 'blue' },
    ],
    exercises: [
      { id: 'l09-practice-01', mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ español.”', choices: ['hablás', 'hablo', 'habla', 'hablan'], answers: ['hablás'], explanation: 'The Buenos Aires [[vos]] form of hablar is hablás.' },
      { id: 'l09-practice-02', mode: 'recall', prompt: 'Write the [[vos]] form of trabajar.', answers: ['trabajás'], explanation: 'Remove -ar and add the [[vos]] ending -ás: trabajás.' },
      { id: 'l09-practice-03', mode: 'apply', prompt: 'A coworker asks what you study. Tell them that you study Spanish.', answers: ['estudio español', 'yo estudio español'], explanation: 'The [[yo]] ending for a regular -AR verb is -o: estudiar becomes estudio.' },
      { id: 'l09-practice-04', mode: 'recognize', prompt: 'Choose the nosotros form of comprar.', choices: ['compramos', 'compran', 'comprás', 'compro'], answers: ['compramos'], explanation: 'Regular -AR verbs use -amos with nosotros and nosotras.' },
    ],
    testExercises: [
      { id: 'l09-test-01', mode: 'recognize', prompt: 'Complete: “¿Qué ___ [[vos]]?”', choices: ['estudiás', 'estudio', 'estudia', 'estudian'], answers: ['estudiás'], explanation: 'The [[vos]] form of estudiar is estudiás.' },
      { id: 'l09-test-02', mode: 'recall', prompt: 'Write the nosotros form of comprar.', answers: ['compramos'], explanation: 'Nosotros / nosotras takes -amos: compramos.' },
      { id: 'l09-test-03', mode: 'apply', prompt: 'Tell the manager, addressing them as [[vos]], “You work downtown today.”', answers: ['trabajás en el centro hoy', 'vos trabajás en el centro hoy'], explanation: 'Use the local [[vos]] form trabajás and the phrase en el centro.' },
    ],
    takeaway: 'Regular -AR verbs use -o, -ás, -a, -amos and -an. In Buenos Aires, remember the [[vos]] accent: trabajás.',
  },
  {
    id: 10,
    title: 'Regular -ER and -IR verbs',
    subtitle: 'Talk about food, learning and where you live',
    category: 'Core verbs',
    duration: '12 min',
    intro: 'Verbs whose base forms end in -er or -ir follow two related patterns. The endings are added to match the person doing the action. The nosotros forms are different: -emos for -er and -imos for -ir. In Buenos Aires, the [[vos]] endings are -és for -er and -ís for -ir.',
    ruleTitle: 'Forms of -ER and -IR verbs for actions now or regularly',
    rule: 'For a base form ending in -er, remove -er and add -o, -és, -e, -emos or -en to match the person. For a base form ending in -ir, remove -ir and add -o, -ís, -e, -imos or -en. With [[vos]], the forms are comés and vivís.',
    tableHeaders: { left: 'VERB GROUP / PERSON', right: 'EXAMPLE FORM' },
    table: [
      { person: '-ER · [[yo]]', form: 'como' },
      { person: '-ER · [[vos]]', form: 'comés' },
      { person: '-ER · [[él]] / [[ella]] / usted', form: 'come' },
      { person: '-ER · nosotros / nosotras', form: 'comemos' },
      { person: '-ER · ustedes / ellos / ellas', form: 'comen' },
      { person: '-IR · [[yo]]', form: 'vivo' },
      { person: '-IR · [[vos]]', form: 'vivís' },
      { person: '-IR · [[él]] / [[ella]] / usted', form: 'vive' },
      { person: '-IR · nosotros / nosotras', form: 'vivimos' },
      { person: '-IR · ustedes / ellos / ellas', form: 'viven' },
    ],
    objectives: [
      {
        title: 'Use the -ER forms for each person',
        explanation: [
          'Start with the base form comer, remove -er, and add -o, -és, -e, -emos or -en to match the person.',
          'With [[vos]], the ending is -és: comés. The nosotros form is comemos, without a change in the middle vowel.',
        ],
        tableRows: [0, 1, 2, 3, 4],
        examples: [
          { spanish: 'Como en casa.', english: 'I eat at home.' },
          { spanish: '¿[[Vos]] comés en el barrio?', english: 'Do you eat in the neighbourhood?' },
        ],
      },
      {
        title: 'Use the -IR forms for each person',
        explanation: [
          'Start with the base form vivir, remove -ir, and add -o, -ís, -e, -imos or -en to match the person.',
          'The local [[vos]] form is vivís. Nosotros uses vivimos, while ustedes and ellos / ellas use viven.',
        ],
        tableRows: [5, 6, 7, 8, 9],
        examples: [
          { spanish: 'Vivimos en Buenos Aires.', english: 'We live in Buenos Aires.' },
          { spanish: '¿Dónde vivís?', english: 'Where do you live?' },
        ],
      },
      {
        title: 'Use regular verbs in context',
        explanation: [
          'The verb ending often shows who is speaking, so you can leave out the person word: Como en casa; vivimos en Buenos Aires.',
          'Use the same pattern with other regular verbs such as beber and aprender. The base form names the action; the verb form that matches the person places it in a sentence.',
        ],
        examples: [
          { spanish: 'Bebemos agua en casa.', english: 'We drink water at home.' },
          { spanish: 'Aprendés español en el barrio.', english: 'You learn Spanish in the neighbourhood.' },
          { spanish: 'La comida está en la mesa.', english: 'The food is on the table.' },
        ],
      },
    ],
    examples: [
      { spanish: 'Comemos acá.', english: 'We eat here.' },
      { spanish: 'Vivo en Buenos Aires.', english: 'I live in Buenos Aires.' },
      { spanish: '¿Bebés agua en casa?', english: 'Do you drink water at home?' },
      { spanish: 'Aprendemos español.', english: 'We learn Spanish.' },
    ],
    vocabulary: [
      { spanish: 'comer', english: 'to eat', symbol: '🍽️', color: 'gold' },
      { spanish: 'beber', english: 'to drink', symbol: '🥛', color: 'blue' },
      { spanish: 'aprender', english: 'to learn', symbol: '📖', color: 'sage' },
      { spanish: 'vivir', english: 'to live', symbol: '🏠', color: 'clay' },
      { spanish: 'la comida', english: 'food / the meal', symbol: '🍲', color: 'gold' },
      { spanish: 'el barrio', english: 'the neighbourhood', symbol: '🏘️', color: 'blue' },
    ],
    exercises: [
      { id: 'l10-practice-01', mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ en Buenos Aires.”', choices: ['vivís', 'vivo', 'vive', 'viven'], answers: ['vivís'], explanation: 'The [[vos]] form of vivir is vivís.' },
      { id: 'l10-practice-02', mode: 'recall', prompt: 'Write the [[yo]] form of comer.', answers: ['como'], explanation: 'The [[yo]] ending for a regular -ER verb is -o: como.' },
      { id: 'l10-practice-03', mode: 'apply', prompt: 'Someone asks where you live. Say that you live in Buenos Aires (answer as [[yo]]).', answers: ['vivo en buenos aires', 'yo vivo en buenos aires'], explanation: 'Use vivo, the [[yo]] form of vivir, to answer about yourself.' },
      { id: 'l10-practice-04', mode: 'recognize', prompt: 'Choose the [[vos]] form of comer.', choices: ['comés', 'como', 'come', 'comen'], answers: ['comés'], explanation: 'Regular -ER verbs use -és with [[vos]].' },
    ],
    testExercises: [
      { id: 'l10-test-01', mode: 'recognize', prompt: 'Which pair gives the nosotros forms of comer and vivir in that order?', choices: ['comemos / vivimos', 'comemos / vivís', 'comen / vivimos', 'comemos / vive'], answers: ['comemos / vivimos'], explanation: 'The regular -ER nosotros ending is -emos; the regular -IR nosotros ending is -imos.' },
      { id: 'l10-test-02', mode: 'recall', prompt: 'Write the nosotros form of beber.', answers: ['bebemos'], explanation: 'Regular -ER verbs use -emos with nosotros and nosotras.' },
      { id: 'l10-test-03', mode: 'apply', prompt: 'Ask a friend, addressing her as [[vos]], “Where do you live?”', answers: ['dónde vivís'], explanation: 'Use dónde for where and vivís for the Buenos Aires [[vos]] form of vivir.' },
    ],
    takeaway: 'Remember the local forms: comés with -ER verbs and vivís with -IR verbs.',
  },
  {
    id: 11,
    title: 'Everyday irregular verbs',
    subtitle: 'Say what you do, want and can do',
    category: 'Core verbs',
    duration: '12 min',
    intro: 'Three very common verbs have some forms that do not follow the usual pattern: hacer, querer and poder. Their Buenos Aires [[vos]] forms are [[hacés]], [[querés]] and [[podés]].',
    ruleTitle: 'HACER, QUERER and PODER',
    rule: 'Learn each verb as a set. Hacer has [[hago]] with [[yo]] and [[hacés]] with [[vos]]. Querer and poder have a middle-vowel change in some forms: e becomes ie in [[quiero]] and o becomes ue in [[puedo]]. With [[vos]], use [[querés]] and [[podés]].',
    tableHeaders: { left: 'PERSON', right: 'HACER · QUERER · PODER' },
    table: [
      { person: '[[yo]]', form: '[[hago]] · [[quiero]] · [[puedo]]' },
      { person: '[[vos]]', form: '[[hacés]] · [[querés]] · [[podés]]' },
      { person: '[[él]] / [[ella]] / usted', form: '[[hace]] · [[quiere]] · [[puede]]' },
      { person: 'nosotros / nosotras', form: '[[hacemos]] · [[queremos]] · [[podemos]]' },
      { person: 'ustedes / ellos / ellas', form: '[[hacen]] · [[quieren]] · [[pueden]]' },
    ],
    objectives: [
      {
        title: 'Compare the three verb patterns',
        explanation: [
          'These three common verbs have forms that do not follow the usual pattern. Learn each row as a set: HACER, QUERER, then PODER.',
          'The Buenos Aires [[vos]] forms are [[hacés]], [[querés]] and [[podés]]. Use the table as a reference, then learn what each verb means and how it works in a sentence.',
        ],
        tableRows: [0, 1, 2, 3, 4],
      },
      {
        title: 'Use HACER for activities',
        explanation: [
          'Hacer means to do or make. Its [[yo]] form is [[hago]]; the Buenos Aires [[vos]] form is [[hacés]].',
          'The other forms are [[hace]], [[hacemos]] and [[hacen]]. Use hacer for activities and tasks.',
        ],
        examples: [
          { spanish: '[[Hago]] la cena.', english: 'I make dinner.' },
          { spanish: '¿Qué [[hacés]] hoy?', english: 'What are you doing today?' },
          { spanish: '[[Hacemos]] la cena en casa.', english: 'We make dinner at home.' },
        ],
      },
      {
        title: 'Use QUERER to express what you want',
        explanation: [
          'Querer means to want. Use [[quiero]] with [[yo]] and [[querés]] with [[vos]]. When querer is followed by another action, change querer to match the person and keep the second verb in the base form: quiero comer, querés comer.',
          'The stem vowel e changes to ie in some forms: [[quiero]], [[quiere]] and [[quieren]]. The nosotros and [[vos]] forms are [[queremos]] and [[querés]], without the change in the middle vowel.',
        ],
        examples: [
          { spanish: '[[Quiero]] un café.', english: 'I want a coffee.' },
          { spanish: '¿Qué [[querés]] comer?', english: 'What do you want to eat?' },
        ],
      },
      {
        title: 'Use PODER to talk about ability',
        explanation: [
          'Poder means can or to be able to. Use [[puedo]] with [[yo]] and [[podés]] with [[vos]]. When poder is followed by another action, change poder to match the person and keep the second verb in the base form: puedo trabajar, podés trabajar.',
          'The stem vowel o changes to ue in some forms: [[puedo]], [[puede]] and [[pueden]]. The nosotros and [[vos]] forms are [[podemos]] and [[podés]], without the change in the middle vowel.',
        ],
        examples: [
          { spanish: '¿[[Podés]] trabajar mañana?', english: 'Can you work tomorrow?' },
          { spanish: 'No [[puedo]] hoy.', english: 'I cannot today.' },
        ],
      },
    ],
    examples: [
      { spanish: '[[Hacés]] la cena en casa.', english: 'You make dinner at home.' },
      { spanish: '[[Queremos]] comer acá.', english: 'We want to eat here.' },
      { spanish: '[[Pueden]] trabajar mañana.', english: 'They can work tomorrow.' },
      { spanish: '[[Hacen]] la cena en casa.', english: 'They make dinner at home.' },
    ],
    vocabulary: [
      { spanish: 'hacer', english: 'to do / make', symbol: '🛠️', color: 'gold' },
      { spanish: 'querer', english: 'to want', symbol: '❤️', color: 'clay' },
      { spanish: 'poder', english: 'can / to be able to', symbol: '💪', color: 'blue' },
      { spanish: 'la cena', english: 'dinner', symbol: '🍝', color: 'clay' },
    ],
    exercises: [
      { id: 'l11-practice-01', mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ trabajar hoy.”', choices: ['podés', 'puedo', 'puede', 'pueden'], answers: ['podés'], explanation: 'The Buenos Aires [[vos]] form of poder is [[podés]].' },
      { id: 'l11-practice-02', mode: 'recall', prompt: 'Write the [[yo]] form of hacer.', answers: ['hago'], explanation: 'Hacer is irregular in the [[yo]] form: [[hago]].' },
      { id: 'l11-practice-03', mode: 'apply', prompt: 'At a café, tell the server that you want a coffee.', answers: ['quiero un café', 'yo quiero un café'], explanation: 'Use [[quiero]] for [[yo]]. Café is masculine, so use un.' },
      { id: 'l11-practice-04', mode: 'recognize', prompt: 'Choose the [[vos]] form of querer.', choices: ['querés', 'quiero', 'quiere', 'quieren'], answers: ['querés'], explanation: 'The Buenos Aires [[vos]] form is [[querés]], not the [[tú]] form quieres.' },
    ],
    testExercises: [
      { id: 'l11-test-01', mode: 'recognize', prompt: 'Which sentence says “We want to eat at home”?', choices: ['Queremos comer en casa.', 'Quieren comer en casa.', 'Queremos comemos en casa.', 'Queremos comer a casa.'], answers: ['queremos comer en casa'], explanation: 'Use queremos with nosotros / nosotras. After querer, the next verb stays in the base form: comer.' },
      { id: 'l11-test-02', mode: 'recall', prompt: 'Write the [[yo]] form of poder.', answers: ['puedo'], explanation: 'Poder has the irregular [[yo]] form [[puedo]].' },
      { id: 'l11-test-03', mode: 'apply', prompt: 'Tell a friend what you make for dinner at home.', answers: ['hago la cena en casa', 'yo hago la cena en casa'], explanation: 'Use [[hago]] for [[yo]]. Cena is feminine, so the article is la.' },
    ],
    takeaway: 'Learn the everyday forms as complete pairs: [[hago]] / [[hacés]], [[quiero]] / [[querés]], [[puedo]] / [[podés]].',
  },
]


const foundationObjectiveScenarios: Record<number, string[]> = {
  1: [
    "At a Spanish class, you tell the teacher whether you mean yourself or the friend you are talking to.",
    "You are introducing two new classmates. Use the right word for a man, a woman or someone you address respectfully.",
    "You are speaking to your own group and then addressing another group of students. Choose the words for we, you all and they.",
  ],
  2: [
    "At a first meeting, you introduce yourself and say who another person is. Choose the form that matches each person.",
    "You are introducing your study group to a visitor. Say who the group is and who the other students are.",
    "A new colleague asks what you do and what your teammate does. State each profession with SER.",
  ],
  3: [
    "A friend asks how you are and whether you are at home. Choose the ESTAR form for each person.",
    "You are telling a visitor where your group is staying and where another group is waiting.",
    "A new neighbour asks where you are and how you feel. Use ESTAR for your location or current state, not your origin.",
  ],
  4: [
    "A friend asks where you are going after class. Choose the IR form that matches the person.",
    "Your group is leaving together and another group is going to a different place. Choose the correct IR forms.",
    "A visitor asks how to get to a destination. Use IR + a, and learn why a + el becomes al.",
  ],
  5: [
    "A friend asks what you have and how you feel before you leave home. Choose the correct TENER form.",
    "You are talking about what your group has and what another group needs. Match TENER to each group.",
    "At a café, you explain that you are hungry, thirsty or sleepy. Spanish uses TENER in these everyday expressions.",
  ],
  6: [
    "You are adding labels to objects in a room. Choose el or la for each specific item.",
    "You are preparing a stock list for a shop. Change each item name to mean more than one.",
    "At a café, you order one item or ask for several. Choose un, una, unos or unas before the noun.",
  ],
  7: [
    "A friend asks you to describe a book and a table. Make the describing word match each noun.",
    "You are labelling several items in a shop window. Make the describing word match the number of items.",
    "You are describing a book and a film to a classmate. Use describing words that keep the same form for men and women.",
    "A server brings water to your table. Describe the water correctly, even though the Spanish phrase uses el agua.",
  ],
  8: [
    "You are checking plans with a friend. Ask questions that can be answered yes or no.",
    "You are asking a visitor for information about a person, place, time or reason. Choose the question word that fits.",
    "Your friend asks whether you are going out. Say clearly that you are not going.",
  ],
  9: [
    "A colleague asks what you do at work. Use the right form of a regular -AR verb to answer.",
    "You are describing what your group does and what other people do. Choose the matching -AR endings.",
    "At a language exchange, tell someone that you work, study or buy something. Use a complete sentence with a regular -AR verb.",
  ],
  10: [
    "A friend asks what you eat at home and where you live. Choose the right -ER form.",
    "You are talking about where you and your friends live. Choose the right -IR form.",
    "You are describing a normal day to a neighbour. Combine a familiar action with a place or time.",
  ],
  11: [
    "You are looking at a list of common actions and need to recognize the forms of HACER, QUERER and PODER.",
    "A colleague asks what you are doing today. Tell them what you make or do using HACER.",
    "You are ordering at a café and deciding what you want. Use QUERER and keep the next action in its base form.",
    "A friend asks whether you can work tomorrow. Use PODER to say whether you are able to do it.",
  ],
};

const foundationExerciseSituations: Record<number, string> = {
  1: "At a language class, you are talking about yourself, one classmate and the whole group.",
  2: "At a gallery opening, a guide asks you to introduce a group of artists.",
  3: "A friend asks where you and your housemates are and how everyone is feeling.",
  4: "A friend asks where you and your classmates are heading after class.",
  5: "You are chatting with a new friend about everyday needs, work and plans.",
  6: "You are labelling items and ordering at places around Buenos Aires.",
  7: "A friend asks you to describe several objects in a room.",
  8: "You are asking a friend questions and answering questions about your plans.",
  9: "A colleague asks about your work and study activities.",
  10: "A new neighbour asks what you eat, drink and where you live.",
  11: "You are discussing everyday tasks and plans with a colleague in Buenos Aires.",
};



for (const lesson of initialLessons) {
  const situations = foundationObjectiveScenarios[lesson.id] ?? [];
  lesson.objectives = lesson.objectives.map((objective, index) => ({
    ...objective,
    scenario: situations[index],
  }));

  const exerciseScene = foundationExerciseSituations[lesson.id];
  if (exerciseScene) {
    const addScene = (items: Exercise[]): Exercise[] => {
      return items.map((item): Exercise => {
        const isApplication = item.mode === 'apply' || (item.mode === undefined && !item.choices?.length);
        if (!isApplication) return item;
        const needsScene = !/^(?:At |You |A |An |Someone |Several |The |When |During |As |On |In |After |Your |Ask (?:a |an |the |someone|your )|Tell (?:a |an |the |someone|your )|Invite (?:a |an |the |someone|your ))/iu.test(item.prompt);
        const scene = needsScene ? exerciseScene + ' ' : '';
        const task = item.prompt;
        return { ...item, mode: 'apply', prompt: scene + task };
      });
    };
    lesson.exercises = addScene(lesson.exercises);
    lesson.testExercises = addScene(lesson.testExercises);
  }
}

const lessonSources = [...initialLessons, ...expandedA1Lessons]
const orderedLessonIds = getOrderedLessonIds()

// Strip visual target markers before comparing authored and supplemental examples.
function comparableExampleText(value: string): string {
  return value.replace(/\[\[|\]\]/gu, '').trim().toLocaleLowerCase()
}
const lessonSequenceById = new Map(orderedLessonIds.map((id, index) => [id, index + 1]))
const lessonSourceById = new Map(lessonSources.map((lesson) => [lesson.id, lesson]))

function answerTokens(value: string): string[] {
  return value
    .normalize('NFC')
    .replace(/[¿?¡!.,;:()[\]]/gu, ' ')
    .split(/\s+/u)
    .filter(Boolean)
}

function stableWordBankRank(value: string): number {
  let hash = 2166136261
  for (let index = 0; index < value.length; index += 1) {
    hash ^= value.charCodeAt(index)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

function createWordBank(lesson: Lesson, exercise: Exercise, sequenceNumber: number): string[] {
  const target = answerTokens(exercise.answers[0] ?? '')
  if (target.length === 0) throw new Error('Cannot build a word bank for an empty answer: ' + exercise.id)

  // Make a tile a two- or three-word phrase only when that exact phrase has
  // appeared in current or earlier lesson material. Otherwise keep words separate.
  const priorAndCurrentLessons = orderedLessonIds
    .slice(0, sequenceNumber)
    .map((id) => lessonSourceById.get(id))
    .filter((item): item is Lesson => Boolean(item))
  const knownPhrases = new Set<string>()

  for (const item of priorAndCurrentLessons) {
    for (const word of item.vocabulary) {
      for (const variant of word.spanish.split(/\s*\/\s*/u)) {
        const tokens = answerTokens(variant).map((token) => token.toLocaleLowerCase())
        if (tokens.length >= 2 && tokens.length <= 3) knownPhrases.add(tokens.join(' '))
      }
    }
    for (const example of item.examples) {
      const tokens = answerTokens(example.spanish).map((token) => token.toLocaleLowerCase())
      for (let index = 0; index < tokens.length - 1; index += 1) {
        knownPhrases.add(tokens.slice(index, index + 2).join(' '))
      }
    }
  }

  const answerChunks: string[] = []
  for (let index = 0; index < target.length;) {
    const triple = target.slice(index, index + 3).join(' ').toLocaleLowerCase()
    const pair = target.slice(index, index + 2).join(' ').toLocaleLowerCase()
    if (index + 2 < target.length && knownPhrases.has(triple)) {
      answerChunks.push(target.slice(index, index + 3).join(' '))
      index += 3
    } else if (index + 1 < target.length && knownPhrases.has(pair)) {
      answerChunks.push(target.slice(index, index + 2).join(' '))
      index += 2
    } else {
      answerChunks.push(target[index])
      index += 1
    }
  }

  const targetWords = new Set(target.map((word) => word.toLocaleLowerCase()))
  const recentPriorLessons = orderedLessonIds
    .slice(Math.max(0, sequenceNumber - 5), sequenceNumber - 1)
    .map((id) => lessonSourceById.get(id))
    .filter((item): item is Lesson => Boolean(item))

  const candidateGroups = [
    exercise.choices ?? [],
    [
      ...lesson.vocabulary.map((word) => word.spanish),
      ...lesson.examples.map((example) => example.spanish),
    ],
    recentPriorLessons.flatMap((item) => [
      ...item.vocabulary.map((word) => word.spanish),
      ...item.examples.map((example) => example.spanish),
    ]),
  ]

  const candidateWords: string[] = []
  const seenCandidates = new Set<string>()
  const distractorCount = answerChunks.length <= 4 ? 2 : 1

  for (const candidateText of candidateGroups) {
    const candidates = [...new Set(candidateText.flatMap((value) =>
      value.split(/\s*\/\s*/u).flatMap(answerTokens),
    ))]
      .filter((word) =>
        word.length > 1 &&
        /^[\p{L}\p{N}-]+$/u.test(word) &&
        !targetWords.has(word.toLocaleLowerCase()) &&
        !seenCandidates.has(word.toLocaleLowerCase()),
      )
      .sort((left, right) =>
        stableWordBankRank(exercise.id + ':' + left) - stableWordBankRank(exercise.id + ':' + right),
      )

    for (const candidate of candidates) {
      const normalized = candidate.toLocaleLowerCase()
      if (seenCandidates.has(normalized)) continue
      seenCandidates.add(normalized)
      candidateWords.push(candidate)
      if (candidateWords.length >= distractorCount) break
    }
    if (candidateWords.length >= distractorCount) break
  }

  const distractors = candidateWords

  return [...answerChunks, ...distractors]
    .map((word, index) => ({
      word,
      rank: stableWordBankRank(exercise.id + ':' + index + ':' + word),
    }))
    .sort((left, right) => left.rank - right.rank)
    .map((item) => item.word)
}

function applyExerciseProgression(
  lesson: Lesson,
  exercise: Exercise,
  phase: 'practice' | 'test',
): Exercise {
  const sequenceNumber = lessonSequenceById.get(lesson.id)
  if (!sequenceNumber) throw new Error('Missing course sequence number for lesson ' + lesson.id)

  const mode = exercise.mode ?? (exercise.choices?.length ? 'recognize' : 'apply')
  const guidedApplication = mode === 'apply' && (
    sequenceNumber <= 60 ||
    (sequenceNumber <= 80 && phase === 'practice')
  )
  const longEarlyRecall = mode === 'recall' && sequenceNumber <= 20 && answerTokens(exercise.answers[0] ?? '').length > 2

  if (!guidedApplication && !longEarlyRecall) return exercise

  return {
    ...exercise,
    mode: 'build',
    wordBank: createWordBank(lesson, exercise, sequenceNumber),
  }
}

export const lessons: Lesson[] = lessonSources.map((lesson) => {
  const note = lessonPedagogyNotes[lesson.id]
  const objectiveCount = Math.max(lesson.objectives.length, 1)
  const noteObjectiveIndex = note ? Math.min(note.objectiveIndex, objectiveCount - 1) : -1
  const supplementalExamples = (lessonSupplementalExamples[lesson.id] ?? [])
    .filter((example) => !lesson.examples.some((existing) =>
      comparableExampleText(existing.spanish) === comparableExampleText(example.spanish),
    ))

  // Keep lesson-wide examples as reference material, but attach each one to the
  // objective whose wording is most relevant. This avoids arbitrary index cycling.
  const words = (value: string) => value.toLocaleLowerCase('en').match(/[a-zÀ-ÿ]+/gu) ?? []
  const stopWords = new Set(['the', 'and', 'for', 'with', 'when', 'what', 'which', 'that', 'this', 'from', 'your', 'you', 'one', 'use', 'are', 'who', 'how', 'into', 'their', 'them', 'about'])
  const conceptSynonyms: Record<string, string[]> = {
    group: ['people', 'all', 'plural', 'together', 'ustedes', 'we', 'they'],
    person: ['someone', 'somebody', 'he', 'she', 'you', 'i'],
    yourself: ['i', 'me', 'myself'],
    another: ['someone', 'somebody', 'he', 'she'],
    formal: ['respectful', 'usted'],
    informal: ['vos', 'friend', 'casual'],
  }
  const objectiveText = lesson.objectives.map((objective) => {
    const baseWords = words([objective.title, objective.scenario ?? '', ...objective.explanation].join(' '))
      .filter((word) => word.length > 2 && !stopWords.has(word))
    return [...new Set([...baseWords, ...baseWords.flatMap((word) => conceptSynonyms[word] ?? [])])]
  })
  const examplePool: { spanish: string; english: string; note?: string }[] = [
    ...lesson.examples,
    ...supplementalExamples,
  ]
  const exampleScores = examplePool.map((example) => {
    const exampleWords = new Set(words(example.english + ' ' + (example.note ?? '')).filter((word) => word.length > 2 && !stopWords.has(word)))
    return objectiveText.map((targetWords) => targetWords.reduce((score, word) => score + (exampleWords.has(word) ? 1 : 0), 0))
  })
  const assignedExamples = lesson.objectives.map(() => [] as typeof examplePool)
  const objectiveHasOwnExamples = lesson.objectives.map((objective) => Boolean(objective.examples?.length))
  const availableObjectives = lesson.objectives.map((_, index) => index).filter((index) => !objectiveHasOwnExamples[index])
  const orderedExamples = examplePool.map((example, exampleIndex) => ({
    example,
    exampleIndex,
    bestObjective: exampleScores[exampleIndex].reduce((best, score, index, scores) =>
      score > scores[best] ? index : best, 0),
    bestScore: Math.max(...exampleScores[exampleIndex]),
  })).sort((a, b) => b.bestScore - a.bestScore)
  const unassignedObjectives = new Set(availableObjectives)
  for (const item of orderedExamples) {
    if (!unassignedObjectives.size) break
    const ranked = [...unassignedObjectives].sort((a, b) =>
      exampleScores[item.exampleIndex][b] - exampleScores[item.exampleIndex][a],
    )
    const target = ranked[0]
    if (target !== undefined && exampleScores[item.exampleIndex][target] > 0) {
      assignedExamples[target].push(item.example)
      unassignedObjectives.delete(target)
    }
  }
  // Sparse legacy lessons may have fewer general examples than objectives.
  // Reuse a lesson-level reference only as a last resort; never fabricate a translation.
  for (const index of unassignedObjectives) {
    const best = orderedExamples
      .map((item) => ({ ...item, score: exampleScores[item.exampleIndex][index] }))
      .sort((a, b) => b.score - a.score)[0]
    if (best) assignedExamples[index].push(best.example)
  }

  const objectives = lesson.objectives.map((objective, index) => {
    const referenceExamples = assignedExamples[index].map((example) => ({
      spanish: markVisiblePronouns(example.spanish),
      english: markVisiblePronouns(example.english),
      ...(example.note ? { note: markVisiblePronouns(example.note) } : {}),
    }))
    const explanation = index === noteObjectiveIndex
      ? [...objective.explanation, markVisiblePronouns(note!.explanation)]
      : objective.explanation

    return {
      ...objective,
      explanation,
      ...(objective.examples?.length ? {
        examples: objective.examples.map((example) => ({
          ...example,
          spanish: markVisiblePronouns(example.spanish),
          english: markVisiblePronouns(example.english),
        })),
      } : {}),
      ...(referenceExamples.length ? { referenceExamples } : {}),
    }
  })

  return {
    ...lesson,
    objectives,
    exercises: lesson.exercises.map((exercise) => applyExerciseProgression(lesson, exercise, 'practice')),
    testExercises: lesson.testExercises.map((exercise) => applyExerciseProgression(lesson, exercise, 'test')),
    vocabulary: lesson.vocabulary.map((word) => ({
      ...word,
      english: standardizeVocabularyGloss(word.spanish, word.english),
    })),
  }
})
