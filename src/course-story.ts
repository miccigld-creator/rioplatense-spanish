/**
 * Canonical A1 story timeline.
 *
 * This is the only source of learner-facing story beats. Lesson records and
 * objective tasks reference these events instead of maintaining separate
 * narrative copies.
 *
 * Sequence follows the curriculum manifest, not numeric lesson IDs.
 */
export type CourseCharacter = {
  id: string
  displayName: string
  role: string
  introducedAtSequence: number
}

export type CourseStoryEvent = {
  id: string
  lessonId: number
  sequence: number
  previousEventId: string | null
  participantIds: string[]
  settingId?: CourseStorySettingId
  narrative: string
}

export const courseStorySettings = [
  { id: 'language-school', label: 'Language school' },
  { id: 'cafe', label: 'Café' },
  { id: 'neighbourhood', label: 'Neighbourhood and city' },
  { id: 'home', label: 'Home and apartment' },
  { id: 'shop', label: 'Shop and market' },
  { id: 'workplace', label: 'Workplace' },
  { id: 'street-transport', label: 'Street and transport' },
  { id: 'community', label: 'Community and social life' },
] as const

export type CourseStorySettingId = (typeof courseStorySettings)[number]['id']

/**
 * New story events must declare their setting here. Existing legacy events
 * remain unassigned until their content migration is reviewed.
 */
export const storyEventSettings: Partial<Record<number, CourseStorySettingId>> = {
  // Example for the next authored lesson:
  // 101: 'language-school',
}

export const courseCharacters: CourseCharacter[] = [
  { id: 'learner', displayName: 'you', role: 'course protagonist', introducedAtSequence: 1 },
  { id: 'ana', displayName: 'Ana', role: 'classmate and friend', introducedAtSequence: 1 },
  { id: 'teacher', displayName: 'the teacher', role: 'language-school teacher', introducedAtSequence: 1 },
  { id: 'martina', displayName: 'Martina', role: 'language-school contact', introducedAtSequence: 3 },
  { id: 'leo', displayName: 'Leo', role: 'classmate', introducedAtSequence: 5 },
  { id: 'tomas', displayName: 'Tomás', role: 'neighbour', introducedAtSequence: 17 },
]

export const courseStoryLessonOrder = [1, 2, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 3, 4, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 5, 6, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 7, 8, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 9, 10, 11, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100] as const

const storyNarratives: Record<number, string> = {
  1: "You arrive for your first morning at a language school in Buenos Aires. The teacher introduces you to Ana and the other classmates.",
  2: "After class, Ana asks who the classmates are and what they do. You introduce people in the group.",
  12: "The next morning, Martina greets you at reception. Ana is already in the classroom, and you prepare for another day of lessons.",
  13: "Before class, Ana sits beside you and asks how to introduce yourself to someone new. You practise giving your name and greeting another classmate.",
  14: "Leo joins your table. You ask his name informally, then use a respectful question when Martina comes over.",
  15: "Ana helps you complete the class list. You learn the local names of letters so you can spell names aloud.",
  16: "Martina checks the class list before printing it. She needs you to spell your surname clearly, including the two S letters.",
  17: "The list is ready. Ana introduces Leo to the class and tells everyone where he is from.",
  18: "During the break, Ana asks where you are from. You ask her too; she grew up in Buenos Aires.",
  19: "The class talks about work and study. Ana works in an office, while another student studies engineering.",
  20: "After class, Ana shows you a family photo on her phone. You ask who the people are.",
  21: "You show Ana a photo of your family. You tell her who the people are to you.",
  22: "Ana asks how the people in your photo are related. You explain who is a cousin, aunt or grandparent.",
  23: "The class makes a group chat for announcements. You and Ana exchange phone numbers and email addresses.",
  24: "The teacher asks everyone about countries, cities and languages. You learn a little more about the people in your class.",
  25: "After class, you and Ana stop at a café on the corner. You order a coffee and thank the person at the counter.",
  26: "You meet Tomás, your neighbour, in the building entrance. You greet him and say goodbye when you leave.",
  27: "You return to the café with Ana. The coffee machine is loud, so you ask the server to repeat what they said.",
  28: "At a language-exchange evening, you meet new people. You introduce yourself with your name, where you are from and what you do.",
  29: "At the end of the first week, Ana asks you questions about yourself. You answer and return the questions to her.",
  3: "Ana looks for the teacher after class. You tell her where the teacher and the other students are.",
  4: "Class is over, and Ana suggests going to a café nearby. You say where you are going.",
  30: "Ana walks with you around the neighbourhood. She points out the bank, pharmacy, supermarket, station and square.",
  31: "You stop at a neighbourhood map. Ana asks which shops and services are in the area.",
  32: "You both know the places on the map now. Ana asks where the specific pharmacy is, not whether one exists.",
  33: "Ana shows you a shorter route to the bank. She explains which places are next to, behind or in front of each other.",
  34: "You reach a public building but cannot find the bathrooms. You ask someone where they are.",
  35: "The map shows several places. You explain how close the station and bank are to each other.",
  36: "Tomás asks what facilities are near the neighbourhood you are exploring. You describe the area and locate the pharmacy.",
  37: "Ana gives you a walking route to the bus stop. She uses the corner and traffic light as landmarks.",
  38: "You need to cross Buenos Aires. Ana explains the local options: colectivo, subte, train and bicycle.",
  39: "On the way to school, a classmate asks how you usually get there. You explain whether you travel by colectivo, subte or train, then compare how you and a friend travel together.",
  40: "You plan a trip from your apartment to Retiro. You say where you leave from and where you want to arrive.",
  41: "Ana sends you directions to the station. You read simple instructions for going straight and turning at the corner.",
  42: "You are not sure which street leads to the station. You stop someone and ask how to get there.",
  43: "You meet Ana outside the café. You point out places nearby and one place farther away.",
  44: "A taxi driver asks where to take you. You give your street name and number.",
  45: "You arrive at the school building for a meeting. You tell a visitor which floor it is on and where the lift is.",
  46: "You and Ana check the route on a map. You ask whether the museum is this way and how far it is.",
  47: "A visitor at the school wants to reach a museum. You explain which subte line to take and where the entrance is.",
  5: "You and Ana visit a room you may rent. She asks what you have and what you need.",
  6: "You get the keys to the room. You unpack and label the things in the kitchen.",
  48: "Now that you have the keys, you and Ana make an inventory of the room. You label its furniture and objects with the correct short words.",
  49: "You and Ana visit a home shop for one missing item. You ask for it with the right short word before the noun.",
  50: "The shop assistant asks how many items you need. You update your list with the plural names.",
  51: "The shop has two similar lamps on the counter. You point to this one and that one.",
  52: "You and Ana count what you still need for the flat. You say how much or how many of each item you want.",
  53: "At the market, you write prices on a shopping list. You practise amounts from 31 to 100 pesos.",
  54: "You stop at a café menu and ask how much one coffee costs. Then you ask how much several items cost.",
  55: "You check how much cash you have. You compare it with the price before deciding what to buy.",
  56: "Back at home, Ana opens the fridge and asks what food and drinks are there.",
  57: "On your next café visit, you order a cortado. Ana shows you the short, natural way to order it in Buenos Aires.",
  58: "You and Ana eat at a restaurant after class. You order something to eat and ask for the bill.",
  59: "Ana offers you different drinks. You say which ones you like and which ones you do not like.",
  60: "You go through a full café visit with Ana: order a drink, check the price and ask for the bill.",
  61: "You need food for dinner. Ana shows you the local shops: supermercado, verdulería, carnicería and librería.",
  62: "At the verdulería, you ask for tomatoes by the kilo. Then you stop at the cheese counter.",
  63: "At a local shop, you ask whether they have olive oil and request a packet of rice.",
  64: "At checkout, the cashier asks how you want to pay. You ask whether the shop accepts a card.",
  65: "You and Ana finish the week's shopping. You ask for vegetables and cheese, check the prices and pay.",
  7: "Ana helps you arrange the furniture in the room you rented. You describe the size and shape of the items before deciding where to put them.",
  8: "You speak with the landlord about a few things still missing from the flat. You ask questions and explain what is not there.",
  66: "You and Ana visit a home-furnishing shop to choose curtains and a table for your room. The shop assistant asks you to describe their colours.",
  67: "The room is small, so you and Ana compare the size and shape of tables before choosing one.",
  68: "Ana cannot see a photo clearly. You describe the book and the house in the picture.",
  69: "You meet the people who live in the building. Ana describes her brother and sister to you.",
  70: "At dinner with the neighbours, you describe what your friends and classmates are like.",
  71: "Several people leave their phones on the table. You ask which one belongs to Ana.",
  72: "You see a photo from the building meeting. You ask Ana who each person is.",
  73: "You and Ana update the shared calendar for a building meeting. A classmate asks when their birthday is, and a colleague asks where the office is.",
  74: "A neighbour messages to ask whether you are home and whether you work every day. You explain that you are out now and never work on Sundays.",
  75: "At a café after class, Ana says she is a student and Tomás says he does not have coffee. You agree with both of them.",
  76: "You try the coffee in your new kitchen. You describe how hot it is without saying it is extremely hot.",
  77: "Ana is considering a move and compares two apartment options with you. After viewing them, you stop at a café and compare the prices of drinks.",
  78: "You talk with Tomás about the weather before walking to the market.",
  79: "A friend from out of town asks what your neighbourhood is like. You describe it and say what places are nearby.",
  80: "At a building meeting, you hear a word you do not know. You ask what it means or how to say your idea in Spanish.",
  81: "Ana suggests a plan for the weekend. You agree politely or explain why you do not agree.",
  82: "A new neighbour asks where you are now and where you grew up. You keep your current location and your origin separate.",
  83: "You show a friend around the neighbourhood. You describe it and answer questions about nearby places.",
  9: "You get a trial shift at a café. The manager asks what you do during a normal workday.",
  10: "After your shift, Ana asks what you usually eat, drink, read and do at home. You describe your normal day.",
  11: "The manager asks which tasks you want to learn and which ones you can already do.",
  84: "You start a part-time job near the language school. Ana asks what you are doing today and when you are free tomorrow.",
  85: "Your teacher asks you to write one sentence about who studies, where and when. You use words from the earlier lessons.",
  86: "You and Ana talk about what you eat at breakfast and dinner at home.",
  87: "Your manager asks how often you work. Later, Ana asks how often you study.",
  88: "Ana asks about your morning routine. You explain when you get up and shower.",
  89: "You compare routines with Ana. You ask what she does after she gets up.",
  90: "You tell Tomás about your morning and evening routines. You put the actions in the order they happen.",
  91: "A colleague at the gym asks what exercise you do and how often you do it.",
  92: "Ana asks what you want to do after work. You ask what she wants to learn.",
  93: "Ana invites you to meet tomorrow. You say whether you can come.",
  94: "At home, you explain what you do in the morning and where you put the book.",
  95: "At the language exchange, people ask which languages you speak and what you know how to do.",
  96: "You and Ana make plans for tonight and tomorrow. You say what you are going to do.",
  97: "You invite Ana to the cinema. She answers with a short local expression.",
  98: "Your manager prepares next week's work schedule. You say which days you work and when the next meeting is.",
  99: "At the end of the week, you tell Ana what you normally do on weekdays and Sundays.",
  100: "On your last day of the course, Ana asks about your work, routine and plans. You have a longer conversation using the Spanish you have learned.",
}

/**
 * Participants are authored explicitly for every event. Do not derive this
 * list from names mentioned in the narrative: a person may be mentioned
 * without taking part in the scene.
 */
export const storyParticipantsByLessonId: Record<number, string[]> = {
  1: ["learner","ana","teacher"],
  2: ["learner","ana"],
  12: ["learner","ana","martina"],
  13: ["learner","ana"],
  14: ["learner","martina","leo"],
  15: ["learner","ana"],
  16: ["learner","martina"],
  17: ["learner","ana","leo"],
  18: ["learner","ana"],
  19: ["learner","ana"],
  20: ["learner","ana"],
  21: ["learner","ana"],
  22: ["learner","ana"],
  23: ["learner","ana"],
  24: ["learner","teacher"],
  25: ["learner","ana"],
  26: ["learner","tomas"],
  27: ["learner","ana"],
  28: ["learner"],
  29: ["learner","ana"],
  3: ["learner","ana","teacher"],
  4: ["learner","ana"],
  30: ["learner","ana"],
  31: ["learner","ana"],
  32: ["learner","ana"],
  33: ["learner","ana"],
  34: ["learner"],
  35: ["learner"],
  36: ["learner","tomas"],
  37: ["learner","ana"],
  38: ["learner","ana"],
  39: ["learner"],
  40: ["learner"],
  41: ["learner","ana"],
  42: ["learner"],
  43: ["learner","ana"],
  44: ["learner"],
  45: ["learner"],
  46: ["learner","ana"],
  47: ["learner"],
  5: ["learner","ana"],
  6: ["learner"],
  48: ["learner","ana"],
  49: ["learner","ana"],
  50: ["learner"],
  51: ["learner"],
  52: ["learner","ana"],
  53: ["learner"],
  54: ["learner"],
  55: ["learner"],
  56: ["learner","ana"],
  57: ["learner","ana"],
  58: ["learner","ana"],
  59: ["learner","ana"],
  60: ["learner","ana"],
  61: ["learner","ana"],
  62: ["learner"],
  63: ["learner"],
  64: ["learner"],
  65: ["learner","ana"],
  7: ["learner","ana"],
  8: ["learner"],
  66: ["learner","ana"],
  67: ["learner","ana"],
  68: ["learner","ana"],
  69: ["learner","ana"],
  70: ["learner"],
  71: ["learner","ana"],
  72: ["learner","ana"],
  73: ["learner","ana"],
  74: ["learner"],
  75: ["learner","ana","tomas"],
  76: ["learner"],
  77: ["learner","ana"],
  78: ["learner","tomas"],
  79: ["learner"],
  80: ["learner"],
  81: ["learner","ana"],
  82: ["learner"],
  83: ["learner"],
  9: ["learner"],
  10: ["learner","ana"],
  11: ["learner"],
  84: ["learner","ana"],
  85: ["learner"],
  86: ["learner","ana"],
  87: ["learner","ana"],
  88: ["learner","ana"],
  89: ["learner","ana"],
  90: ["learner","tomas"],
  91: ["learner"],
  92: ["learner","ana"],
  93: ["learner","ana"],
  94: ["learner"],
  95: ["learner"],
  96: ["learner","ana"],
  97: ["learner","ana"],
  98: ["learner"],
  99: ["learner","ana"],
  100: ["learner","ana"],
}

export const courseStoryEvents: CourseStoryEvent[] = courseStoryLessonOrder.map((lessonId, index) => {
  const narrative = storyNarratives[lessonId]
  if (!narrative) throw new Error('Missing canonical story narrative for lesson ' + lessonId)
  return {
    id: 'story-' + String(lessonId).padStart(3, '0'),
    lessonId,
    sequence: index + 1,
    previousEventId: index === 0
      ? null
      : 'story-' + String(courseStoryLessonOrder[index - 1]).padStart(3, '0'),
    ...(storyEventSettings[lessonId] ? { settingId: storyEventSettings[lessonId] } : {}),
    participantIds: storyParticipantsByLessonId[lessonId] ?? (() => {
      throw new Error('Missing explicit story participants for lesson ' + lessonId)
    })(),
    narrative,
  }
})

const storyEventByLessonId = new Map(courseStoryEvents.map((event) => [event.lessonId, event]))

export function getCourseStoryEvent(lessonId: number): CourseStoryEvent {
  const event = storyEventByLessonId.get(lessonId)
  if (!event) throw new Error('Missing canonical story event for lesson ' + lessonId)
  return event
}
