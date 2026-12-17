export type Vocab = {
  spanish: string
  english: string
  note?: string
  symbol: string
  color: 'sage' | 'clay' | 'gold' | 'blue'
}

export type ExerciseMode = 'recognize' | 'recall' | 'apply'

export type LessonObjective = {
  title: string
  explanation: string[]
  examples?: { spanish: string; english: string }[]
  tableRows?: number[]
}

export type Exercise = {
  mode?: ExerciseMode
  choices?: string[]
  prompt: string
  hint?: string
  answers: string[]
  explanation: string
}

export type Lesson = {
  id: number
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

export const lessons: Lesson[] = [
  {
    id: 1,
    objectives: [
      {
        title: 'Identify yourself and one other person',
        explanation: [
          'Use [[yo]] when you speak about yourself. It means [[I]].',
          'Use [[vos]] when speaking informally to one person. In Buenos Aires, [[vos]] is the normal informal choice; [[tú]] is not the local default.',
        ],
        tableRows: [0, 1],

      },
      {
        title: 'Refer to one person',
        explanation: [
          'Use [[él]] for a man and [[ella]] for a woman.',
          'Usted is the formal or respectful singular form of [[you]]. Use [[vos]] for informal conversation in Buenos Aires.',
        ],
        tableRows: [2, 3, 4],

      },
      {
        title: 'Talk about groups',
        explanation: [
          'Use nosotros or nosotras for we. The form depends on the group.',
          'Use ustedes when speaking to two or more people. Use ellos or ellas for they. In Argentina, ustedes is standard; vosotros is not used in everyday speech.',
        ],
        tableRows: [5, 6, 7],

      },
    ],
    testExercises: [
      { mode: 'recognize', prompt: 'Which pronoun addresses one person informally in Buenos Aires?', choices: ['vos', 'tú', 'ustedes', 'vosotros'], answers: ['vos'], explanation: '[[Vos]] is the standard informal singular pronoun in everyday Rioplatense Spanish.' },
      { mode: 'recall', prompt: 'Write the Argentine pronoun for “[[you]]” when speaking to a group.', answers: ['ustedes'], explanation: 'Ustedes is the plural “[[you]]” used in Argentina.' },
      { mode: 'apply', prompt: 'You are referring to yourself and a mixed group of friends. Which pronoun do you use?', answers: ['nosotros'], explanation: 'Nosotros refers to a mixed-gender group or an all-male group. Nosotras is used for an all-female group.' },
    ],
    title: 'Personal pronouns',
    tableHeaders: { left: 'PRONOUN', right: 'MEANING' },
    subtitle: 'Who are we talking about?',
    category: 'Foundations',
    duration: '8 min',
    intro: 'Spanish pronouns identify who performs an action. In Buenos Aires, the everyday informal “[[you]]” is [[vos]], not [[tú]]. The plural “[[you]]” is ustedes.',
    ruleTitle: 'The pronouns you need',
    rule: 'Use [[vos]] with one person you know or speak to informally. Use ustedes when speaking to two or more people. Vosotros is not used in everyday Argentine Spanish.',
    table: [
      { person: '[[I]]', form: '[[yo]]' },
      { person: '[[you]] (informal, singular)', form: '[[vos]]' },
      { person: '[[he]]', form: '[[él]]' },
      { person: '[[she]]', form: '[[ella]]' },
      { person: '[[you]] (formal, singular)', form: 'usted' },
      { person: '[[we]]', form: 'nosotros / nosotras' },
      { person: '[[you]] (plural)', form: 'ustedes' },
      { person: '[[they]]', form: 'ellos / ellas' },
    ],
    examples: [
      { spanish: '[[Vos]]', english: '[[You]] (one person, informal)', note: 'The standard informal form in Argentina.' },
      { spanish: 'Ustedes', english: 'You (two or more people)', note: 'Used instead of vosotros.' },
      { spanish: 'Nosotros', english: 'We (masculine or mixed group)' },
    ],
    vocabulary: [
      { spanish: 'el amigo / la amiga', english: 'the friend', symbol: '👥', color: 'sage' },
      { spanish: 'el estudiante / la estudiante', english: 'the student', symbol: '📚', color: 'gold' },
      { spanish: 'acá', english: 'here', symbol: '📍', color: 'clay' },
      { spanish: 'allá', english: 'over there', symbol: '↗', color: 'blue' },
      { spanish: 'bien', english: 'well / fine', symbol: '✓', color: 'sage' },
    ],
    exercises: [
{ mode: 'recognize', prompt: 'Which pronoun is the everyday informal singular “[[you]]” in Buenos Aires?', choices: ['vos', 'tú', 'ustedes', 'vosotros'], answers: ['vos'], explanation: 'Use [[vos]] when speaking informally to one person in Buenos Aires.' },
      { mode: 'recall', prompt: 'Write the Argentine pronoun for plural “[[you]]”.', answers: ['ustedes'], explanation: 'Ustedes is used for plural “[[you]]” in Argentina.' },
            { prompt: 'Choose the Argentine informal pronoun for “[[you]]” (one person).', hint: 'Not [[tú]].', answers: ['vos'], explanation: '[[Vos]] is the normal informal singular “[[you]]” in everyday Rioplatense Spanish.' },
      { prompt: 'Choose the pronoun for “[[you]]” when speaking to a group.', answers: ['ustedes'], explanation: 'Argentina uses ustedes for plural “[[you]]”; vosotros is not used in everyday speech.' },
      { prompt: 'Translate: “We”.', answers: ['nosotros', 'nosotras'], explanation: 'Nosotros is masculine or mixed; nosotras is an all-feminine group.' },
    ],
    takeaway: 'Prioritize [[vos]] and ustedes. You will hear them constantly in Buenos Aires.',
  },
  {
    id: 2,
    objectives: [
      {
        title: 'Learn the singular forms',
        explanation: [
          'SER changes according to the subject.',
          'Learn these singular forms together: [[yo]] soy, [[vos]] sos, and [[él]] / [[ella]] / usted es.',
        ],
        tableRows: [0, 1, 2],
        examples: [{ spanish: '[[Yo]] soy', english: '[[I]] am' }, { spanish: '[[Vos]] sos', english: '[[You]] are (informal)' }, { spanish: '[[Ella]] es', english: 'She is' }],
      },
      {
        title: 'Learn the plural forms',
        explanation: [
          'Use somos with nosotros or nosotras.',
          'Use son with ustedes and ellos or ellas.',
        ],
        tableRows: [3, 4, 5],
        examples: [{ spanish: 'Nosotros somos', english: 'We are' }, { spanish: 'Ustedes son', english: 'You are (plural)' }, { spanish: 'Ellos son', english: 'They are' }],
      },
      {
        title: 'Use SER for identity and profession',
        explanation: [
          'Use SER to identify a person or say what their profession is.',
          'A profession usually appears without an article: Soy diseñador means I am a designer, not I am the designer.',
        ],
        examples: [{ spanish: 'Soy diseñador.', english: 'I am a designer.' }, { spanish: '[[Ella]] es artista.', english: 'She is an artist.' }, { spanish: 'Somos amigos.', english: 'We are friends.' }],
      },
    ],
    testExercises: [
      { mode: 'recognize', prompt: 'Complete the sentence: “[[Vos]] ___ argentino.”', choices: ['sos', 'soy', 'es', 'son'], answers: ['sos'], explanation: 'The Rioplatense [[vos]] form of SER is sos.' },
      { mode: 'recall', prompt: 'Write the nosotros form of SER.', answers: ['somos'], explanation: 'Nosotros / nosotras takes somos.' },
      { mode: 'apply', prompt: 'Translate: “They are artists.”', answers: ['son artistas', 'ellos son artistas', 'ellas son artistas'], explanation: 'Ellos and ellas both take son. Artista has the same form for men and women.' },
    ],
    title: 'SER',
    tableHeaders: { left: 'SUBJECT PRONOUN', right: 'SER FORM' },
    subtitle: 'Identity, profession and origin',
    category: 'Core verbs',
    duration: '10 min',
    intro: 'SER describes identity, profession, origin and defining characteristics. It is one of the two main Spanish verbs translated as “to be”.',
    ruleTitle: 'SER conjugation',
    rule: 'Use SER for what someone or something is. Professions normally do not take an article after SER: Soy diseñador, not Soy el diseñador, when you simply mean “I am a designer”. For many nouns ending in a vowel, add -s to make the plural: amigo → amigos.',
    table: [
      { person: '[[yo]]', form: 'soy' },
      { person: '[[vos]]', form: 'sos' },
      { person: '[[él]] / [[ella]] / usted', form: 'es' },
      { person: 'nosotros / nosotras', form: 'somos' },
      { person: 'ustedes', form: 'son' },
      { person: 'ellos / ellas', form: 'son' },
    ],
    examples: [
      { spanish: 'Soy diseñador.', english: 'I am a designer.', note: 'The subject pronoun [[yo]] is optional.' },
      { spanish: '[[Vos]] sos argentino.', english: '[[You]] are Argentine. (to a man)' },
      { spanish: 'Somos amigos.', english: 'We are friends.' },
      { spanish: '[[Ella]] es artista.', english: 'She is an artist.' },
    ],
    vocabulary: [
      { spanish: 'el diseñador / la diseñadora', english: 'the designer', symbol: '✏️', color: 'gold' },
      { spanish: 'el artista / la artista', english: 'the artist', symbol: '🎨', color: 'clay' },
      { spanish: 'el modelador 3D / la modeladora 3D', english: 'the 3D modeler', symbol: '🧊', color: 'blue' },
      { spanish: 'ruso / rusa', english: 'Russian', symbol: '🌍', color: 'sage' },
      { spanish: 'argentino / argentina', english: 'Argentine', symbol: '🇦🇷', color: 'blue' },
      { spanish: 'el amigo / la amiga', english: 'the friend', symbol: '👥', color: 'sage' },
    ],
    exercises: [
{ mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ argentino.”', choices: ['sos', 'soy', 'es', 'son'], answers: ['sos'], explanation: 'The [[vos]] form of SER is sos.' },
      { mode: 'recall', prompt: 'Write the [[vos]] form of SER.', answers: ['sos'], explanation: '[[Vos]] takes sos.' },
            { prompt: 'Translate: “I am a designer.”', hint: 'A profession after SER normally has no article.', answers: ['soy diseñador', 'yo soy diseñador', 'soy diseñadora', 'yo soy diseñadora'], explanation: 'Soy is the [[yo]] form of SER. Use diseñador for a man and diseñadora for a woman.' },
      { prompt: 'Translate: “You are Argentine.”', hint: 'Use [[vos]] and the Argentine form of SER.', answers: ['vos sos argentino', 'sos argentino', 'vos sos argentina', 'sos argentina'], explanation: '[[Vos]] takes sos. Argentine nationality changes with the person: argentino or argentina.' },
      { prompt: 'Translate: “We are friends.”', answers: ['somos amigos', 'nosotros somos amigos', 'somos amigas', 'nosotras somos amigas'], explanation: 'Nosotros takes somos. Use amigos for a masculine or mixed group, amigas for an all-feminine group.' },
      { prompt: 'Translate: “She is an artist.”', answers: ['ella es artista', 'es artista'], explanation: '[[Ella]] takes es. Artista has the same form for men and women.' },
    ],
    takeaway: 'SER = identity, profession, origin and defining characteristics. Remember: [[yo]] soy, [[vos]] sos, nosotros somos.',
  },
  {
    id: 3,
    objectives: [
      {
        title: 'Learn the singular forms',
        explanation: [
          'ESTAR changes according to the subject.',
          'Match estoy with [[yo]], estás with [[vos]], and está with [[él]] / [[ella]] / usted. Keep the written accents in estás and está.',
        ],
        tableRows: [0, 1, 2],
        examples: [{ spanish: '[[Yo]] estoy', english: '[[I]] am' }, { spanish: '[[Vos]] estás', english: '[[You]] are (informal)' }, { spanish: '[[Ella]] está', english: 'She is' }],
      },
      {
        title: 'Learn the plural forms',
        explanation: [
          'Use estamos with nosotros or nosotras.',
          'Use están with ustedes and ellos or ellas.',
        ],
        tableRows: [3, 4, 5],
        examples: [{ spanish: 'Nosotros estamos', english: 'We are' }, { spanish: 'Ustedes están', english: 'You are (plural)' }, { spanish: 'Ellos están', english: 'They are' }],
      },
      {
        title: 'Use ESTAR for location and states',
        explanation: [
          'Use ESTAR for location and many feelings or temporary states.',
          'Compare Soy argentino (identity) with Estoy en Buenos Aires (location).',
        ],
        examples: [{ spanish: 'Estoy en casa.', english: 'I am at home.' }, { spanish: '[[Vos]] estás cansado.', english: '[[You]] are tired.' }, { spanish: 'Estamos en Buenos Aires.', english: 'We are in Buenos Aires.' }],
      },
    ],
    testExercises: [
      { mode: 'recognize', prompt: 'Choose the natural sentence for “I am in Buenos Aires.”', choices: ['Estoy en Buenos Aires.', 'Soy en Buenos Aires.', 'Tengo en Buenos Aires.', 'Voy Buenos Aires.'], answers: ['estoy en buenos aires'], explanation: 'Use ESTAR for location: Estoy en Buenos Aires.' },
      { mode: 'recall', prompt: 'Write the [[vos]] form of ESTAR, including its written accent.', answers: ['estás'], explanation: 'The [[vos]] form is estás.' },
      { mode: 'apply', prompt: 'Translate: “We are at home.”', answers: ['estamos en casa', 'nosotros estamos en casa', 'nosotras estamos en casa'], explanation: 'Nosotros / nosotras takes estamos. The natural phrase is en casa.' },
    ],
    title: 'ESTAR',
    tableHeaders: { left: 'SUBJECT PRONOUN', right: 'ESTAR FORM' },
    subtitle: 'Location and temporary states',
    category: 'Core verbs',
    duration: '10 min',
    intro: 'ESTAR is used for location, feelings and many temporary states. English uses “to be” for both SER and ESTAR, so learn the Spanish distinction.',
    ruleTitle: 'ESTAR conjugation',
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
      { spanish: 'Estoy en casa.', english: 'I am at home.', note: 'The usual expression is en casa, without la.' },
      { spanish: '[[Vos]] estás cansado.', english: '[[You]] are tired. (to a man)' },
      { spanish: 'Estamos en Buenos Aires.', english: 'We are in Buenos Aires.' },
      { spanish: '[[Ella]] está feliz.', english: 'She is happy.' },
    ],
    vocabulary: [
      { spanish: 'cansado / cansada', english: 'tired', symbol: '😴', color: 'blue' },
      { spanish: 'feliz', english: 'happy', symbol: '🙂', color: 'gold' },
      { spanish: 'en casa', english: 'at home', symbol: '🏠', color: 'sage' },
      { spanish: 'en Buenos Aires', english: 'in Buenos Aires', symbol: '📍', color: 'clay' },
      { spanish: 'ocupado / ocupada', english: 'busy', symbol: '🗓️', color: 'blue' },
    ],
    exercises: [
{ mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ en casa.”', choices: ['estás', 'estoy', 'está', 'están'], answers: ['estás'], explanation: 'The [[vos]] form of ESTAR is estás.' },
      { mode: 'recall', prompt: 'Write the [[vos]] form of ESTAR.', answers: ['estás'], explanation: '[[Vos]] takes estás, with an accent on the á.' },
            { prompt: 'Translate: “I am tired.”', answers: ['estoy cansado', 'yo estoy cansado', 'estoy cansada', 'yo estoy cansada'], explanation: 'Use estoy for [[yo]] + ESTAR. Cansado/cansada agrees with the person speaking.' },
      { prompt: 'Translate: “She is at home.”', answers: ['ella está en casa', 'está en casa'], explanation: '[[Ella]] takes está. The natural expression is en casa, without an article.' },
      { prompt: 'Translate: “We are in Buenos Aires.”', answers: ['estamos en buenos aires', 'nosotros estamos en buenos aires', 'nosotras estamos en buenos aires'], explanation: 'Nosotros takes estamos. Use estar for location.' },
      { prompt: 'Translate: “You are happy.” ([[vos]])', answers: ['vos estás feliz', 'estás feliz'], explanation: '[[Vos]] takes estás. Feliz has the same form for masculine and feminine.' },
    ],
    takeaway: 'ESTAR = location and states. Remember: estoy, estás, está, estamos, están.',
  },
  {
    id: 4,
    objectives: [
      {
        title: 'Learn the singular forms',
        explanation: [
          'IR is irregular. Learn its singular forms as a set: voy, vas, va.',
          'They match [[yo]], [[vos]], and [[él]] / [[ella]] / usted.',
        ],
        tableRows: [0, 1, 2],
        examples: [{ spanish: '[[Yo]] voy', english: '[[I]] go / I am going' }, { spanish: '[[Vos]] vas', english: '[[You]] go / You are going' }, { spanish: '[[Ella]] va', english: 'She goes / She is going' }],
      },
      {
        title: 'Learn the plural forms',
        explanation: [
          'Use vamos with nosotros or nosotras.',
          'Use van with ustedes and ellos or ellas.',
        ],
        tableRows: [3, 4, 5],
        examples: [{ spanish: 'Nosotros vamos', english: 'We go / We are going' }, { spanish: 'Ustedes van', english: 'You go / You are going (plural)' }, { spanish: 'Ellos van', english: 'They go / They are going' }],
      },
      {
        title: 'Build a destination phrase',
        explanation: [
          'For a destination, use IR + [[a]] + place: voy [[a]] casa, vas [[a]] Argentina.',
          'Before a masculine noun with el, [[a]] + el contracts to [[al]]: [[al]] trabajo.',
        ],
        examples: [{ spanish: 'Voy [[a]] Buenos Aires.', english: 'I am going to Buenos Aires.' }, { spanish: '¿[[Vos]] vas [[a]] casa?', english: 'Are [[you]] going home?' }, { spanish: 'Ellos van [[al]] trabajo.', english: 'They are going to work.' }],
      },
    ],
    testExercises: [
      { mode: 'recognize', prompt: 'Which phrase is correct for “to the workplace”?', choices: ['al trabajo', 'a el trabajo', 'a la trabajo', 'el trabajo a'], answers: ['al trabajo'], explanation: 'The preposition [[a]] and masculine article el contract to [[al]].' },
      { mode: 'recall', prompt: 'Write the [[vos]] form of IR.', answers: ['vas'], explanation: 'The [[vos]] form of IR is vas.' },
      { mode: 'apply', prompt: 'Translate: “We are going to Argentina.”', answers: ['vamos a argentina', 'nosotros vamos a argentina', 'nosotras vamos a argentina'], explanation: 'Use vamos for nosotros / nosotras and keep a before the destination.' },
    ],
    title: 'IR',
    tableHeaders: { left: 'SUBJECT PRONOUN', right: 'IR FORM' },
    subtitle: 'Movement and destinations',
    category: 'Core verbs',
    duration: '8 min',
    intro: 'IR means “to go”. It is irregular, so learn its forms as a set. To name a destination, use IR + [[A]] + place.',
    ruleTitle: 'IR conjugation',
    rule: 'The preposition [[a]] means “to” when giving a destination. Say Voy [[a]] Argentina and Vamos [[a]] Buenos Aires. Do not omit the [[a]].',
    table: [
      { person: '[[yo]]', form: 'voy' },
      { person: '[[vos]]', form: 'vas' },
      { person: '[[él]] / [[ella]] / usted', form: 'va' },
      { person: 'nosotros / nosotras', form: 'vamos' },
      { person: 'ustedes', form: 'van' },
      { person: 'ellos / ellas', form: 'van' },
    ],
    examples: [
      { spanish: 'Voy [[a]] Buenos Aires.', english: 'I am going to Buenos Aires.' },
      { spanish: '¿[[Vos]] vas [[a]] casa?', english: 'Are [[you]] going home?' },
      { spanish: 'Vamos [[a]] Argentina.', english: 'We are going to Argentina.' },
      { spanish: 'Ellos van [[al]] trabajo.', english: 'They are going to work.', note: '[[A]] + el becomes [[al]].' },
    ],
    vocabulary: [
      { spanish: 'ir', english: 'to go', symbol: '➡️', color: 'blue' },
      { spanish: 'a', english: 'to (destination)', symbol: '→', color: 'gold' },
      { spanish: 'la casa', english: 'the house', symbol: '🏠', color: 'sage' },
      { spanish: 'a casa', english: 'home (destination; without an article)', symbol: '🏡', color: 'sage' },
      { spanish: 'el trabajo', english: 'work / the workplace', symbol: '💼', color: 'clay' },
      { spanish: 'Buenos Aires', english: 'Buenos Aires', symbol: '🏙️', color: 'blue' },
      { spanish: 'Argentina', english: 'Argentina', symbol: '🇦🇷', color: 'sage' },
    ],
    exercises: [
{ mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ a casa.”', choices: ['vas', 'voy', 'va', 'vamos'], answers: ['vas'], explanation: 'The [[vos]] form of IR is vas.' },
      { mode: 'recall', prompt: 'Write the [[vos]] form of IR.', answers: ['vas'], explanation: '[[Vos]] takes vas.' },
            { prompt: 'Translate: “I am going to Buenos Aires.”', answers: ['voy a buenos aires', 'yo voy a buenos aires'], explanation: 'Voy is the [[yo]] form of IR. Keep the preposition [[a]] before the destination.' },
      { prompt: 'Translate: “We are going to Argentina.”', answers: ['vamos a argentina', 'nosotros vamos a argentina', 'nosotras vamos a argentina'], explanation: 'Nosotros takes vamos. The destination needs [[a]]: vamos [[a]] Argentina.' },
      { prompt: 'Translate: “You are going home.” ([[vos]])', answers: ['vos vas a casa', 'vas a casa'], explanation: '[[Vos]] takes vas. The destination phrase is [[a]] casa.' },
      { prompt: 'Translate: “They are going to work.”', answers: ['ellos van al trabajo', 'van al trabajo', 'ellas van al trabajo'], explanation: 'Ellos/ellas take van. [[A]] + el contracts to [[al]]: [[al]] trabajo.' },
    ],
    takeaway: 'IR = movement. For a destination, remember the pattern: IR + [[A]] + place.',
  },
  {
    id: 5,
    objectives: [
      {
        title: 'Learn the singular forms',
        explanation: [
          'TENER means to have.',
          'Learn its singular forms together: [[yo]] tengo, [[vos]] tenés, and [[él]] / [[ella]] / usted tiene.',
        ],
        tableRows: [0, 1, 2],
        examples: [{ spanish: '[[Yo]] tengo', english: '[[I]] have' }, { spanish: '[[Vos]] tenés', english: '[[You]] have' }, { spanish: '[[Ella]] tiene', english: 'She has' }],
      },
      {
        title: 'Learn the plural forms',
        explanation: [
          'Use tenemos with nosotros or nosotras.',
          'Use tienen with ustedes and ellos or ellas.',
        ],
        tableRows: [3, 4, 5],
        examples: [{ spanish: 'Nosotros tenemos', english: 'We have' }, { spanish: 'Ustedes tienen', english: 'You have (plural)' }, { spanish: 'Ellos tienen', english: 'They have' }],
      },
      {
        title: 'Use TENER for possession and everyday needs',
        explanation: [
          'Use TENER for possession and everyday expressions such as tener hambre, tener sed, and tener sueño.',
          'Spanish says have hunger; English says I am hungry. Learn the Spanish expression rather than translating it word for word.',
        ],
        examples: [{ spanish: 'Tengo hambre.', english: 'I am hungry.' }, { spanish: 'Tenés sed.', english: '[[You]] are thirsty.' }, { spanish: 'Tenemos tiempo.', english: 'We have time.' }],
      },
    ],
    testExercises: [
      { mode: 'recognize', prompt: 'Choose the correct sentence for “You are hungry” in everyday Buenos Aires Spanish.', choices: ['Tenés hambre.', 'Estás hambre.', 'Sos hambre.', 'Vas hambre.'], answers: ['tenés hambre'], explanation: 'Spanish uses tener hambre. The [[vos]] form is tenés.' },
      { mode: 'recall', prompt: 'Write the [[yo]] form of TENER.', answers: ['tengo'], explanation: 'The [[yo]] form is tengo.' },
      { mode: 'apply', prompt: 'Translate: “I am a designer and I am in Buenos Aires.”', answers: ['soy diseñador y estoy en buenos aires', 'yo soy diseñador y estoy en buenos aires', 'soy diseñadora y estoy en buenos aires', 'yo soy diseñadora y estoy en buenos aires'], explanation: 'Use SER for profession (soy diseñador/diseñadora) and ESTAR for location (estoy en Buenos Aires).' },
      { mode: 'apply', prompt: 'Translate: “You are going home and you are thirsty.” ([[vos]])', answers: ['vas a casa y tenés sed', 'vos vas a casa y tenés sed'], explanation: 'Use vas a casa for the destination and tenés sed for the everyday state.' },
      { mode: 'apply', prompt: 'Translate: “We are friends and we have time.”', answers: ['somos amigos y tenemos tiempo', 'nosotros somos amigos y tenemos tiempo', 'somos amigas y tenemos tiempo', 'nosotras somos amigas y tenemos tiempo'], explanation: 'Use somos for identity and tenemos for possession.' },
    ],
    title: 'TENER',
    tableHeaders: { left: 'SUBJECT PRONOUN', right: 'TENER FORM' },
    subtitle: 'Possession and everyday needs',
    category: 'Core verbs',
    duration: '10 min',
    intro: 'TENER means “to have”. Spanish also uses it for several everyday states that English expresses with “to be”. You say tengo hambre, literally “I have hunger”.',
    ruleTitle: 'TENER conjugation',
    rule: 'Use TENER for possession, age, and common expressions such as hunger, thirst and sleepiness. Do not translate these expressions word for word from English.',
    table: [
      { person: '[[yo]]', form: 'tengo' },
      { person: '[[vos]]', form: 'tenés' },
      { person: '[[él]] / [[ella]] / usted', form: 'tiene' },
      { person: 'nosotros / nosotras', form: 'tenemos' },
      { person: 'ustedes', form: 'tienen' },
      { person: 'ellos / ellas', form: 'tienen' },
    ],
    examples: [
      { spanish: 'Tengo hambre.', english: 'I am hungry.', note: 'Literally: I have hunger.' },
      { spanish: 'Tenés sed.', english: '[[You]] are thirsty.' },
      { spanish: 'Tenemos tiempo.', english: 'We have time.' },
      { spanish: '[[Ella]] tiene una hermana.', english: 'She has a sister.' },
    ],
    vocabulary: [
      { spanish: 'hambre', english: 'hunger', symbol: '🍽️', color: 'gold' },
      { spanish: 'sed', english: 'thirst', symbol: '🥛', color: 'blue' },
      { spanish: 'sueño', english: 'sleepiness', symbol: '🌙', color: 'sage' },
      { spanish: 'tiempo', english: 'time', symbol: '⏳', color: 'clay' },
      { spanish: 'el hermano / la hermana', english: 'the brother / sister', symbol: '👫', color: 'blue' },
      { spanish: 'un / una', english: 'a / an (masculine / feminine)', symbol: '🔤', color: 'gold' },
    ],
    exercises: [
{ mode: 'recognize', prompt: 'Complete: “[[Vos]] ___ sed.”', choices: ['tenés', 'tengo', 'tiene', 'tienen'], answers: ['tenés'], explanation: 'The [[vos]] form of TENER is tenés.' },
      { mode: 'recall', prompt: 'Write the [[vos]] form of TENER.', answers: ['tenés'], explanation: '[[Vos]] takes tenés, with an accent on the é.' },
            { prompt: 'Translate: “I am hungry.”', answers: ['tengo hambre', 'yo tengo hambre'], explanation: 'Spanish uses tener hambre, literally “to have hunger”. Tengo is the [[yo]] form.' },
      { prompt: 'Translate: “You are thirsty.” ([[vos]])', answers: ['tenés sed', 'vos tenés sed'], explanation: '[[Vos]] takes tenés. The natural expression is tener sed.' },
      { prompt: 'Translate: “We have time.”', answers: ['tenemos tiempo', 'nosotros tenemos tiempo', 'nosotras tenemos tiempo'], explanation: 'Nosotros takes tenemos.' },
      { prompt: 'Translate: “She has a sister.”', answers: ['ella tiene una hermana', 'tiene una hermana'], explanation: '[[Ella]] takes tiene. Una hermana means a sister.' },
    ],
    takeaway: 'TENER = to have. Learn the everyday expressions: tengo hambre, tenés sed, tenemos sueño.',
  },
]
