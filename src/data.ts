export type Vocab = {
  spanish: string
  english: string
  note?: string
  symbol: string
  color: 'sage' | 'clay' | 'gold' | 'blue'
}

export type Exercise = {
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
    title: 'Personal pronouns',
    tableHeaders: { left: 'MEANING', right: 'PRONOUN' },
    subtitle: 'Who are we talking about?',
    category: 'Foundations',
    duration: '8 min',
    intro: 'Spanish pronouns identify who performs an action. In Buenos Aires, the everyday informal “you” is vos, not tú. The plural “you” is ustedes.',
    ruleTitle: 'The pronouns you need',
    rule: 'Use vos with one person you know or speak to informally. Use ustedes when speaking to two or more people. Vosotros is not used in everyday Argentine Spanish.',
    table: [
      { person: 'I', form: 'yo' },
      { person: 'you (informal, singular)', form: 'vos' },
      { person: 'he', form: 'él' },
      { person: 'she', form: 'ella' },
      { person: 'we', form: 'nosotros / nosotras' },
      { person: 'you (plural)', form: 'ustedes' },
      { person: 'they', form: 'ellos / ellas' },
    ],
    examples: [
      { spanish: 'Vos', english: 'You (one person, informal)', note: 'The standard informal form in Argentina.' },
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
      { prompt: 'Choose the Argentine informal pronoun for “you” (one person).', hint: 'Not tú.', answers: ['vos'], explanation: 'Vos is the normal informal singular “you” in everyday Rioplatense Spanish.' },
      { prompt: 'Choose the pronoun for “you” when speaking to a group.', answers: ['ustedes'], explanation: 'Argentina uses ustedes for plural “you”; vosotros is not used in everyday speech.' },
      { prompt: 'Translate: “We”.', answers: ['nosotros', 'nosotras'], explanation: 'Nosotros is masculine or mixed; nosotras is an all-feminine group.' },
    ],
    takeaway: 'Prioritize vos and ustedes. You will hear them constantly in Buenos Aires.',
  },
  {
    id: 2,
    title: 'SER',
    tableHeaders: { left: 'SUBJECT PRONOUN', right: 'SER FORM' },
    subtitle: 'Identity, profession and origin',
    category: 'Core verbs',
    duration: '10 min',
    intro: 'SER describes identity, profession, origin and defining characteristics. It is one of the two main Spanish verbs translated as “to be”.',
    ruleTitle: 'SER conjugation',
    rule: 'Use SER for what someone or something is. Professions normally do not take an article after SER: Soy diseñador, not Soy el diseñador, when you simply mean “I am a designer”. For many nouns ending in a vowel, add -s to make the plural: amigo → amigos.',
    table: [
      { person: 'yo', form: 'soy' },
      { person: 'vos', form: 'sos' },
      { person: 'él / ella / usted', form: 'es' },
      { person: 'nosotros / nosotras', form: 'somos' },
      { person: 'ustedes', form: 'son' },
      { person: 'ellos / ellas', form: 'son' },
    ],
    examples: [
      { spanish: 'Soy diseñador.', english: 'I am a designer.', note: 'The subject pronoun yo is optional.' },
      { spanish: 'Vos sos argentino.', english: 'You are Argentine. (to a man)' },
      { spanish: 'Somos amigos.', english: 'We are friends.' },
      { spanish: 'Ella es artista.', english: 'She is an artist.' },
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
      { prompt: 'Translate: “I am a designer.”', hint: 'A profession after SER normally has no article.', answers: ['soy diseñador', 'yo soy diseñador', 'soy diseñadora', 'yo soy diseñadora'], explanation: 'Soy is the yo form of SER. Use diseñador for a man and diseñadora for a woman.' },
      { prompt: 'Translate: “You are Argentine.”', hint: 'Use vos and the Argentine form of SER.', answers: ['vos sos argentino', 'sos argentino', 'vos sos argentina', 'sos argentina'], explanation: 'Vos takes sos. Argentine nationality changes with the person: argentino or argentina.' },
      { prompt: 'Translate: “We are friends.”', answers: ['somos amigos', 'nosotros somos amigos', 'somos amigas', 'nosotras somos amigas'], explanation: 'Nosotros takes somos. Use amigos for a masculine or mixed group, amigas for an all-feminine group.' },
      { prompt: 'Translate: “She is an artist.”', answers: ['ella es artista', 'es artista'], explanation: 'Ella takes es. Artista has the same form for men and women.' },
    ],
    takeaway: 'SER = identity, profession, origin and defining characteristics. Remember: yo soy, vos sos, nosotros somos.',
  },
  {
    id: 3,
    title: 'ESTAR',
    tableHeaders: { left: 'SUBJECT PRONOUN', right: 'ESTAR FORM' },
    subtitle: 'Location and temporary states',
    category: 'Core verbs',
    duration: '10 min',
    intro: 'ESTAR is used for location, feelings and many temporary states. English uses “to be” for both SER and ESTAR, so learn the Spanish distinction.',
    ruleTitle: 'ESTAR conjugation',
    rule: 'Use ESTAR to say where someone is or how someone feels. A useful contrast: Soy argentino (identity) but Estoy en Buenos Aires (location).',
    table: [
      { person: 'yo', form: 'estoy' },
      { person: 'vos', form: 'estás' },
      { person: 'él / ella / usted', form: 'está' },
      { person: 'nosotros / nosotras', form: 'estamos' },
      { person: 'ustedes', form: 'están' },
      { person: 'ellos / ellas', form: 'están' },
    ],
    examples: [
      { spanish: 'Estoy en casa.', english: 'I am at home.', note: 'The usual expression is en casa, without la.' },
      { spanish: 'Vos estás cansado.', english: 'You are tired. (to a man)' },
      { spanish: 'Estamos en Buenos Aires.', english: 'We are in Buenos Aires.' },
      { spanish: 'Ella está feliz.', english: 'She is happy.' },
    ],
    vocabulary: [
      { spanish: 'cansado / cansada', english: 'tired', symbol: '😴', color: 'blue' },
      { spanish: 'feliz', english: 'happy', symbol: '🙂', color: 'gold' },
      { spanish: 'en casa', english: 'at home', symbol: '🏠', color: 'sage' },
      { spanish: 'en Buenos Aires', english: 'in Buenos Aires', symbol: '📍', color: 'clay' },
      { spanish: 'ocupado / ocupada', english: 'busy', symbol: '🗓️', color: 'blue' },
    ],
    exercises: [
      { prompt: 'Translate: “I am tired.”', answers: ['estoy cansado', 'yo estoy cansado', 'estoy cansada', 'yo estoy cansada'], explanation: 'Use estoy for yo + ESTAR. Cansado/cansada agrees with the person speaking.' },
      { prompt: 'Translate: “She is at home.”', answers: ['ella está en casa', 'está en casa'], explanation: 'Ella takes está. The natural expression is en casa, without an article.' },
      { prompt: 'Translate: “We are in Buenos Aires.”', answers: ['estamos en buenos aires', 'nosotros estamos en buenos aires', 'nosotras estamos en buenos aires'], explanation: 'Nosotros takes estamos. Use estar for location.' },
      { prompt: 'Translate: “You are happy.” (vos)', answers: ['vos estás feliz', 'estás feliz'], explanation: 'Vos takes estás. Feliz has the same form for masculine and feminine.' },
    ],
    takeaway: 'ESTAR = location and states. Remember: estoy, estás, está, estamos, están.',
  },
  {
    id: 4,
    title: 'IR',
    tableHeaders: { left: 'SUBJECT PRONOUN', right: 'IR FORM' },
    subtitle: 'Movement and destinations',
    category: 'Core verbs',
    duration: '8 min',
    intro: 'IR means “to go”. It is irregular, so learn its forms as a set. To name a destination, use IR + A + place.',
    ruleTitle: 'IR conjugation',
    rule: 'The preposition a means “to” when giving a destination. Say Voy a Argentina and Vamos a Buenos Aires. Do not omit the a.',
    table: [
      { person: 'yo', form: 'voy' },
      { person: 'vos', form: 'vas' },
      { person: 'él / ella / usted', form: 'va' },
      { person: 'nosotros / nosotras', form: 'vamos' },
      { person: 'ustedes', form: 'van' },
      { person: 'ellos / ellas', form: 'van' },
    ],
    examples: [
      { spanish: 'Voy a Buenos Aires.', english: 'I am going to Buenos Aires.' },
      { spanish: '¿Vos vas a casa?', english: 'Are you going home?' },
      { spanish: 'Vamos a Argentina.', english: 'We are going to Argentina.' },
      { spanish: 'Ellos van al trabajo.', english: 'They are going to work.', note: 'A + el becomes al.' },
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
      { prompt: 'Translate: “I am going to Buenos Aires.”', answers: ['voy a buenos aires', 'yo voy a buenos aires'], explanation: 'Voy is the yo form of IR. Keep the preposition a before the destination.' },
      { prompt: 'Translate: “We are going to Argentina.”', answers: ['vamos a argentina', 'nosotros vamos a argentina', 'nosotras vamos a argentina'], explanation: 'Nosotros takes vamos. The destination needs a: vamos a Argentina.' },
      { prompt: 'Translate: “You are going home.” (vos)', answers: ['vos vas a casa', 'vas a casa'], explanation: 'Vos takes vas. The destination phrase is a casa.' },
      { prompt: 'Translate: “They are going to work.”', answers: ['ellos van al trabajo', 'van al trabajo', 'ellas van al trabajo'], explanation: 'Ellos/ellas take van. A + el contracts to al: al trabajo.' },
    ],
    takeaway: 'IR = movement. For a destination, remember the pattern: IR + A + place.',
  },
  {
    id: 5,
    title: 'TENER',
    tableHeaders: { left: 'SUBJECT PRONOUN', right: 'TENER FORM' },
    subtitle: 'Possession and everyday needs',
    category: 'Core verbs',
    duration: '10 min',
    intro: 'TENER means “to have”. Spanish also uses it for several everyday states that English expresses with “to be”. You say tengo hambre, literally “I have hunger”.',
    ruleTitle: 'TENER conjugation',
    rule: 'Use TENER for possession, age, and common expressions such as hunger, thirst and sleepiness. Do not translate these expressions word for word from English.',
    table: [
      { person: 'yo', form: 'tengo' },
      { person: 'vos', form: 'tenés' },
      { person: 'él / ella / usted', form: 'tiene' },
      { person: 'nosotros / nosotras', form: 'tenemos' },
      { person: 'ustedes', form: 'tienen' },
      { person: 'ellos / ellas', form: 'tienen' },
    ],
    examples: [
      { spanish: 'Tengo hambre.', english: 'I am hungry.', note: 'Literally: I have hunger.' },
      { spanish: 'Tenés sed.', english: 'You are thirsty.' },
      { spanish: 'Tenemos tiempo.', english: 'We have time.' },
      { spanish: 'Ella tiene una hermana.', english: 'She has a sister.' },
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
      { prompt: 'Translate: “I am hungry.”', answers: ['tengo hambre', 'yo tengo hambre'], explanation: 'Spanish uses tener hambre, literally “to have hunger”. Tengo is the yo form.' },
      { prompt: 'Translate: “You are thirsty.” (vos)', answers: ['tenés sed', 'vos tenés sed'], explanation: 'Vos takes tenés. The natural expression is tener sed.' },
      { prompt: 'Translate: “We have time.”', answers: ['tenemos tiempo', 'nosotros tenemos tiempo', 'nosotras tenemos tiempo'], explanation: 'Nosotros takes tenemos.' },
      { prompt: 'Translate: “She has a sister.”', answers: ['ella tiene una hermana', 'tiene una hermana'], explanation: 'Ella takes tiene. Una hermana means a sister.' },
    ],
    takeaway: 'TENER = to have. Learn the everyday expressions: tengo hambre, tenés sed, tenemos sueño.',
  },
]
