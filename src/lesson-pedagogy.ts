/**
 * Lesson-specific teaching addenda for the complete A1 sequence.
 *
 * These notes are shown in the Learn stage, beside the objective they support.
 * They explain the structure or distinction behind the lesson rather than
 * adding unexplained vocabulary. Spanish examples include an English meaning.
 */
export type LessonPedagogyNote = {
  objectiveIndex: number
  explanation: string
}

export const lessonPedagogyNotes: Record<number, LessonPedagogyNote> = {
  1: { objectiveIndex: 0, explanation: 'A subject pronoun names who does the action or who a sentence is about. Spanish often leaves this word out later because the verb ending can already show the person; at this stage, keep the pronoun visible while you learn the system. The connector y means “and”, as in ella y yo (“she and I”).' },
  2: { objectiveIndex: 2, explanation: 'A verb is a word that says what someone is, does or experiences. SER is the Spanish verb that usually expresses identity, profession and origin. Its form changes with the person: soy means “I am”, sos means “you are” with vos, and es means “he/she is” or formal “you are”. A noun is a word that names a person, place or thing. Spanish nouns are assigned a masculine or feminine grammatical group; this is a language category and does not necessarily describe a person’s or object’s actual sex. The el/la printed on a vocabulary card is the article, a small word placed before the noun, that shows this group: el diseñador (“the designer”, masculine form), la diseñadora (“the designer”, feminine form). When you use the word as a general profession after SER, omit that article: soy diseñador (“I am a designer”), without un or una.' },
  3: { objectiveIndex: 2, explanation: 'ESTAR is another Spanish verb translated as “to be”, but use it for location and many current states. En is a preposition: a short connecting word that places someone or something inside or at a place. It means “in” or “at”: estoy en Buenos Aires means “I am in Buenos Aires”. Compare soy argentino (“I am Argentine”, identity) with estoy en Buenos Aires (“I am in Buenos Aires”, location).' },
  4: { objectiveIndex: 2, explanation: 'IR means “to go”. A is a preposition: a short connecting word that marks the destination. Use it before the place someone is going: voy a casa (“I am going home”), voy a Buenos Aires (“I am going to Buenos Aires”). Before the masculine singular article el, a + el combines into the shorter form al: voy al trabajo (“I am going to work”). This kind of shortened combination is called a contraction. It does not apply before la.' },
  5: { objectiveIndex: 2, explanation: 'TENER means “to have”, but Spanish also uses it in common expressions for physical needs and feelings. Tengo hambre literally means “I have hunger”, but its natural English meaning is “I am hungry”. Learn the whole expression rather than replacing tener with the English verb “to be”.' },
  6: { objectiveIndex: 0, explanation: 'A noun is a word that names a person, place, thing or idea. Spanish nouns belong to a grammatical group called masculine or feminine. This is a language category, not necessarily a statement about a person’s or object’s sex. The article before the noun helps show the group: el libro (“the book”), la mesa (“the table”).' },
  7: { objectiveIndex: 0, explanation: 'An adjective is a word that describes a noun. In Spanish, many adjectives change their ending to match the noun they describe. The noun controls the adjective: una mesa pequeña (“a small table”), unos libros pequeños (“some small books”). Do not choose the adjective ending based on the person speaking.' },
  8: { objectiveIndex: 2, explanation: 'A direct yes/no question can keep the same basic word order as a statement; your voice makes it a question when speaking, and Spanish writing adds ¿ at the beginning and ? at the end. For a negative statement, put no before the verb: no tengo tiempo (“I do not have time”).' },
  9: { objectiveIndex: 0, explanation: 'The infinitive is the unchanged dictionary form of a verb, such as hablar (“to speak”). To use a regular -AR verb in a present-tense sentence, remove -ar and add an ending that identifies the person: habl-o, habl-ás, habl-a. In Buenos Aires, vos takes the stressed ending -ás.' },
  10: { objectiveIndex: 0, explanation: 'The same idea applies to verbs ending in -ER and -IR: remove the final two letters and add the ending for the person. The patterns are similar but not identical. For nosotros, comer becomes comemos (“we eat”), while vivir becomes vivimos (“we live”). With vos, the local endings are -és and -ís.' },
  11: { objectiveIndex: 2, explanation: 'When one verb is followed by another action after querer (“to want”) or poder (“to be able to”), only the first verb changes to match the person. Keep the second verb in its infinitive form: quiero comer (“I want to eat”), querés estudiar (“you want to study”), puedo venir (“I can come”).' },
  12: { objectiveIndex: 0, explanation: 'Hola is a general greeting and works at any time. Buen día, buenas tardes and buenas noches identify the time of day. These are greetings used when arriving or meeting someone; they are not interchangeable with farewells such as chau (“bye”), which are taught separately.' },
  13: { objectiveIndex: 0, explanation: 'Me llamo is a fixed way to give your name. Me is a short pronoun that refers back to the speaker. Llamar is the unchanged dictionary form (“to call”); llamo is the form used with yo (“I”). The literal idea is “I call myself Ana”, but the natural translation is “My name is Ana”. Learn the parts and the complete expression together.' },
  14: { objectiveIndex: 0, explanation: 'In ¿Cómo te llamás? (“What is your name?”), te is a short pronoun referring to the person being addressed. It comes before the verb. Llamar is the base form (“to call”); with informal vos in Buenos Aires, it becomes llamás. This is an early example of a verb changing to match the person; the regular -AR pattern is explained later. In the respectful question ¿Cómo se llama usted? (“What is your name?”), se is the matching pronoun for usted.' },
  15: { objectiveIndex: 0, explanation: 'A written letter is the symbol you see; its letter name is what you say aloud. For example, M is the written letter and eme is its spoken name. Some two-letter combinations, such as rr, are written together and have a sound, but they are not separate letters of the Spanish alphabet. The articles el and la mean “the” and appear before nouns: el alfabeto (“the alphabet”), la letra (“the letter”).' },
  16: { objectiveIndex: 1, explanation: 'In se escribe (“it is spelled” / “it is written”), the expression tells how a name is written without naming the person who writes it. Con means “with”, and doble means “double”: con doble ese means “with a double S”. This gives the listener an instruction about the written letters, not their English pronunciation.' },
  17: { objectiveIndex: 0, explanation: 'Nationality words describe a person and commonly change to match that person. In grammar, a describing word is called an adjective. Argentino describes a man; argentina describes a woman. Canadiense keeps the same form for both. Country names are capitalized, while nationality words are normally lowercase.' },
  18: { objectiveIndex: 0, explanation: 'De is a preposition: a short connecting word that shows a relationship between one part of a sentence and another. In soy de Rusia (“I am from Russia”), de marks origin and comes before the place. In ¿De dónde sos? (“Where are you from?”), de is part of the question “from where”. Its English meaning changes in other constructions; later lessons will show uses such as possession, material and quantity.' },
  19: { objectiveIndex: 0, explanation: 'After SER, a profession is usually a role rather than a particular object, so Spanish normally uses the job word without un or una: soy médica (“I am a doctor”), él es estudiante (“he is a student”). When you mean “the student” as a particular person, use the article: el estudiante / la estudiante.' },
  20: { objectiveIndex: 0, explanation: 'The short words el and la mean “the” and are articles. An article is a small word placed immediately before a noun. Spanish nouns belong to masculine or feminine grammatical groups; this is a language category, not necessarily the person’s or thing’s actual sex. Learn the article together with the family word: el padre (“the father”), la madre (“the mother”). The article belongs immediately before its noun; do not drop it when naming a family member.' },
  21: { objectiveIndex: 0, explanation: 'Possessive words such as mi (“my”), tu (“your”, informal) and su (“his”, “her”, “their” or formal “your”) go before the noun. Their form matches the thing owned, not the owner: mi libro / mis libros (“my book / my books”). Su is ambiguous, so the surrounding conversation tells you who the owner is.' },
  22: { objectiveIndex: 0, explanation: 'A possessive tells who a person or thing belongs to; a family noun names the relationship. Mi prima means “my cousin” and mis primos means “my cousins”. Mi changes to mis because the family members are plural, not because the owner changes.' },
  23: { objectiveIndex: 0, explanation: 'When giving a phone number, say the digits in order and use ¿Podés repetirlo? (“Can you repeat it?”) only after that request pattern has been taught; until then, use the taught phrase for repetition. The number itself is not a sentence: group digits into short, clear chunks so the listener can write them down.' },
  24: { objectiveIndex: 0, explanation: 'Use SER + de + place to state origin: soy de Argentina (“I am from Argentina”). A country or city name is a proper name and begins with a capital letter. A language name such as español (“Spanish”) or inglés (“English”) is normally lowercase.' },
  25: { objectiveIndex: 0, explanation: 'In un café, un means “a” and appears before this masculine singular noun. For now, learn un café, por favor (“a coffee, please”) as a complete request; the full article system is taught later. Por favor is a fixed courtesy expression meaning “please”, so do not translate por by itself inside this phrase. De nada is also a fixed response meaning “you’re welcome”.' },
  26: { objectiveIndex: 1, explanation: 'A greeting opens an interaction; a farewell closes it. Hola and buen día are used when meeting someone, while chau (“bye”), hasta luego (“see you later”) and hasta mañana (“see you tomorrow”) are used when leaving. Choose the expression according to what is happening, not just the time of day.' },
  27: { objectiveIndex: 0, explanation: 'These are conversation-repair expressions: short phrases that help you continue when you did not hear or understand. ¿Perdón? means “Sorry?” or “Pardon?”, otra vez means “again”, and más despacio means “more slowly”. They let you ask for help instead of pretending you understood.' },
  28: { objectiveIndex: 1, explanation: 'Y connects two items and means “and”; pero connects contrasting ideas and means “but”; también adds information and means “also”. These words join complete details: soy de Rusia y vivo en Buenos Aires (“I am from Russia and I live in Buenos Aires”). Each part keeps its own verb form.' },
  29: { objectiveIndex: 0, explanation: 'A conversation is made of turns: one person speaks, the other responds, and then a question may be returned. ¿Y vos? means “And you?” and passes the turn back to one informal person. Igualmente means “likewise” and is a natural response after a polite first-meeting greeting.' },
  30: { objectiveIndex: 0, explanation: 'Spanish place names are nouns, so the article is normally learned with the noun: el banco (“the bank”), la farmacia (“the pharmacy”). When you say where one known place is, use está: la farmacia está cerca (“the pharmacy is nearby”). Cerca by itself means “nearby”; cerca de is used before a reference place.' },
  31: { objectiveIndex: 0, explanation: 'Hay means “there is” or “there are” and does not change for one item or several. Un and una mean “a” or “one” and introduce one item or place that is not yet identified. Choose the form to match the noun’s masculine or feminine grammatical group: hay una farmacia (“there is a pharmacy”), hay dos estaciones (“there are two stations”). It introduces existence. Use un or una before one non-specific singular item, but use a number or plural noun for several.' },
  32: { objectiveIndex: 1, explanation: 'Hay introduces something that exists; estar locates a specific thing. Think of two different questions: “What is in the neighbourhood?” → hay una farmacia (“there is a pharmacy”); “Where is the pharmacy?” → la farmacia está frente a la plaza (“the pharmacy is opposite the square”). The difference is what the speaker is doing: introducing or locating.' },
  33: { objectiveIndex: 0, explanation: 'In location phrases such as delante de (“in front of”), detrás de (“behind”) and al lado de (“next to”), de introduces the place used as the reference point. Before a masculine singular article, de + el contracts to del: detrás del banco (“behind the bank”). This is parallel to a + el = al, taught earlier.' },
  34: { objectiveIndex: 0, explanation: 'Dónde asks “where”. Está is used with one place, while están is used with more than one: ¿Dónde está la farmacia? (“Where is the pharmacy?”), ¿Dónde están los baños? (“Where are the bathrooms?”). The verb form matches the number of the place being located.' },
  35: { objectiveIndex: 0, explanation: 'Cerca de and lejos de mean “near” and “far from”; de introduces the reference place: cerca de la plaza (“near the square”). Entre means “between” and normally names two reference points: entre el banco y la farmacia (“between the bank and the pharmacy”).' },
  36: { objectiveIndex: 1, explanation: 'Use hay to say which services or places exist in a neighbourhood, and estar to say where one of those known places is. En means “in” or “at”, so en mi barrio means “in my neighbourhood”. Hay introduces what is present; está/están gives its location.' },
  37: { objectiveIndex: 0, explanation: 'Delante de means “in front of” or “ahead of” and usually focuses on being at the front of something. Enfrente de means “opposite” or “across from” and usually suggests that two places face one another. For example, estoy delante de la casa (“I am in front of the house”) versus el banco está enfrente de la farmacia (“the bank is opposite the pharmacy”).' },
  38: { objectiveIndex: 0, explanation: 'Learn each transport noun with its article: el colectivo (“the city bus”), el subte (“the subway”), el tren (“the train”). Colectivo and subte are ordinary Buenos Aires words; they are not mistakes or slang substitutions for the local transport system.' },
  39: { objectiveIndex: 1, explanation: 'Use en to name the means of transport: en colectivo (“by bus”), en tren (“by train”), en subte (“by subway”). A pie is a fixed expression meaning “on foot”; it does not use en. These are conventional ways to describe how you travel.' },
  40: { objectiveIndex: 0, explanation: 'De and a can mark opposite ends of a journey. Salir de casa means “to leave home”: de names the starting point. Llegar a la estación means “to arrive at the station”: a introduces the destination. Choose the preposition according to the relationship, not according to one fixed English translation.' },
  41: { objectiveIndex: 0, explanation: 'Seguí and doblá are commands addressed to one person informally as vos. In Buenos Aires, familiar commands commonly use the local stressed endings heard in seguí (“go/continue”) and doblá (“turn”). Use them when giving a direct instruction to one person; do not replace them with tú forms.' },
  42: { objectiveIndex: 0, explanation: '¿Cómo llego a...? means “How do I get to...?” Llego is the yo form of llegar (“to arrive”), and a introduces the destination: ¿Cómo llego a la estación? (“How do I get to the station?”). The question asks for a route, not for someone’s current location.' },
  43: { objectiveIndex: 0, explanation: 'Acá, ahí and allá point to places at different distances from the speaker. Acá means “here”; ahí means “there”; allá often means “over there”, farther away. The choice depends on the speaker’s viewpoint, so the same place can be acá for one person and allá for another.' },
  44: { objectiveIndex: 0, explanation: 'In a common Buenos Aires address, say the street or avenue name first and then the building number: Avenida Corrientes 1234. The number identifies the location along that street; it is not normally introduced by de or a in this address format.' },
  45: { objectiveIndex: 1, explanation: 'In Argentina, planta baja is the street-level floor and primer piso is the level above it. Primer is a shortened form of primero used before a masculine singular noun such as piso. This numbering differs from places where “first floor” means the street-level floor.' },
  46: { objectiveIndex: 0, explanation: '¿Es por acá? means “Is it this way?”; acá points to the speaker’s immediate area. ¿Está lejos? means “Is it far?” These are checking questions: you are confirming a route or distance, not asking someone to give the full directions again.' },
  47: { objectiveIndex: 1, explanation: 'A clear route explanation can combine three kinds of information: the destination, the way to travel and a landmark. Use en + transport for the means of travel, and a location phrase such as enfrente de (“opposite”) or al lado de (“next to”) for the landmark.' },
  48: { objectiveIndex: 0, explanation: 'Masculine and feminine are grammatical groups assigned to Spanish nouns. They do not reliably tell you the sex of the person or the physical nature of an object. Endings such as -o and -a are clues, not perfect rules, so learn the noun together with el or la.' },
  49: { objectiveIndex: 0, explanation: 'Un and una mean “a” or “one” before a non-specific singular noun: un libro (“a book”), una mesa (“a table”). Compare them with el and la, which usually mean “the” and point to a specific or already-known thing. The article matches the noun’s grammatical group.' },
  50: { objectiveIndex: 1, explanation: 'Plural means that a noun refers to more than one. Most nouns ending in a vowel add -s; many ending in a consonant add -es; a final z changes to c before -es. The article must also become plural: el lápiz → los lápices (“the pencil” → “the pencils”).' },
  51: { objectiveIndex: 0, explanation: 'Demonstratives point to a particular thing. This group changes for the noun’s grammatical gender: este libro (“this book”), esta mesa (“this table”), ese libro (“that book”), esa mesa (“that table”). The form agrees with the noun, not the speaker or listener.' },
  52: { objectiveIndex: 1, explanation: 'Quantity words such as mucho (“much/many”), poco (“little/few”) and algunos (“some”) behave like describing words: their ending matches the noun in gender and number. For example, muchas tiendas means “many shops”, while pocos libros means “few books”.' },
  53: { objectiveIndex: 0, explanation: 'When joining tens and units from 31 to 99, use y meaning “and”: treinta y dos (“thirty-two”). Cien means exactly 100; ciento is used from 101 through 199. From 200, the hundreds have their own forms, such as doscientos (“two hundred”).' },
  54: { objectiveIndex: 0, explanation: 'Cuánto means “how much”; cuesta asks the price of one item, while cuestan asks the price of multiple items. Use cuesta with one item and cuestan with more than one: ¿Cuánto cuesta? (“How much does it cost?”), ¿Cuánto cuestan? (“How much do they cost?”). The verb matches the item being priced.' },
  55: { objectiveIndex: 1, explanation: 'Put the amount before pesos: quinientos pesos (“five hundred pesos”), mil pesos (“one thousand pesos”). Pesos is plural when the amount is more than one. In a price statement, cuesta names the price; tengo names the money you have.' },
  56: { objectiveIndex: 1, explanation: 'In a quantity such as un kilo de tomates (“a kilo of tomatoes”), de connects the amount or container with what it contains or measures. The same preposition appeared earlier for origin; here it means something closer to “of”. The relationship changes, but the connecting function is the same.' },
  57: { objectiveIndex: 0, explanation: 'Un and una introduce one item in a request: un café (“a coffee”), una medialuna (“a croissant”). The article comes before the noun and matches its grammatical group. Por favor (“please”) is added to make the request polite.' },
  58: { objectiveIndex: 0, explanation: 'A short shop or café request can name the item directly: un sándwich, por favor (“a sandwich, please”) or la cuenta, por favor (“the bill, please”). Use un/una to introduce one non-specific item and el/la when the item is already identified, such as the bill for this table.' },
  59: { objectiveIndex: 0, explanation: 'In me gusta el café (“I like coffee”), me is an object pronoun meaning “to me”; the structure literally says that coffee is pleasing to me. The person who likes something is marked by me, while the liked thing controls gusta/gustan. Gusta is singular because el café is one thing. In me gustan las medialunas (“I like croissants”), gustan is plural because the thing liked is plural. The verb agrees with what is liked, not with the person who likes it.' },
  60: { objectiveIndex: 1, explanation: 'A café exchange has a useful order: greet, request the item, ask the price if needed, then ask for the bill or pay. Use cuesta for one item and cuestan for several. The expressions are not just a script: each step performs a different job in the interaction.' },
  61: { objectiveIndex: 0, explanation: 'Shop names are nouns and are normally learned with their articles: el supermercado (“the supermarket”), la verdulería (“the greengrocer”), la carnicería (“the butcher shop”). The ending -ería is common in names of shops and places connected with a product or service.' },
  62: { objectiveIndex: 0, explanation: 'In un kilo de arroz (“a kilo of rice”), medio kilo de queso (“half a kilo of cheese”) and un paquete de fideos (“a packet of pasta”), de links the measure or container to the product. It means “of” in this construction and is required between the quantity phrase and the product.' },
  63: { objectiveIndex: 1, explanation: '¿Tenés...? means “Do you have...?” and addresses one person informally with vos. Tenés is the vos form of tener. A direct request such as un paquete de arroz, por favor (“a packet of rice, please”) does a different job: it asks for the product rather than asking whether it is available.' },
  64: { objectiveIndex: 0, explanation: '¿Efectivo o tarjeta? means “Cash or card?” Aceptan is plural because the question is directed to the business or the people working there: ¿Aceptan tarjeta? (“Do you accept cards?”). Tarjeta means “card” and efectivo means “cash”.' },
  65: { objectiveIndex: 1, explanation: 'A purchase conversation moves from product to amount to price and payment. Reuse the grammar already learned: un/una before a singular product, de between a quantity and the product, cuánto cuesta for one item and cuánto cuestan for several.' },
  66: { objectiveIndex: 0, explanation: 'A color used as an adjective describes a noun, so its ending may need to agree with that noun. Rojo changes to roja, rojos or rojas; azul and verde keep the same singular form for masculine and feminine nouns, but their plural endings differ: azules and verdes.' },
  67: { objectiveIndex: 0, explanation: 'In a simple description, the noun usually comes before the adjective: una mesa redonda (“a round table”), un edificio alto (“a tall building”). The adjective agrees with the noun even when it appears after it. Grande often keeps one form for masculine and feminine singular nouns.' },
  68: { objectiveIndex: 1, explanation: 'When you use two adjectives, each adjective describes the noun and must follow its own agreement rule. In un auto rojo y grande (“a big red car”), both adjectives describe auto; in unas mesas pequeñas y redondas (“some small, round tables”), both take feminine plural forms.' },
  69: { objectiveIndex: 0, explanation: 'For hair descriptions, Spanish commonly uses tener: mi hermana tiene el pelo largo (“my sister has long hair”). Largo agrees with el pelo, which is masculine singular, not with mi hermana. This is why the adjective ends in -o even though the person described is a woman.' },
  70: { objectiveIndex: 0, explanation: 'Use SER with a personality adjective to describe a general characteristic: Ana es amable (“Ana is kind”). The adjective agrees with the person or group described when its form changes: Ana es tranquila; ellos son tranquilos.' },
  71: { objectiveIndex: 0, explanation: 'Qué asks for an identity, name or explanation: ¿Qué es esto? (“What is this?”). Cuál asks you to identify or select one from a set: ¿Cuál es tu teléfono? (“Which is your phone?”). English often uses “what” for both, so choose by the job of the question, not by a one-word translation.' },
  72: { objectiveIndex: 0, explanation: 'Quién asks about one person; quiénes asks about more than one. The verb changes with the number too: ¿Quién es? (“Who is it?”) but ¿Quiénes son? (“Who are they?”). Both question words carry an accent in direct questions.' },
  73: { objectiveIndex: 0, explanation: 'Cuándo asks about time (“when”) and dónde asks about place (“where”). In a direct question, both have a written accent. Compare cuándo es la reunión (“when is the meeting?”) with dónde está la reunión (“where is the meeting?”).' },
  74: { objectiveIndex: 0, explanation: 'For a basic negative statement, no normally appears immediately before the main verb: no trabajo (“I do not work”), no está (“he/she is not”). Nunca means “never” and can appear before the verb in the beginner pattern: nunca trabajo (“I never work”).' },
  75: { objectiveIndex: 1, explanation: 'También adds agreement with a positive statement (“also/too”); tampoco adds agreement with a negative statement (“neither/not either”). The choice depends on whether the idea you are joining is positive or negative: yo también trabajo (“I work too”), yo tampoco trabajo (“I do not work either”).' },
  76: { objectiveIndex: 0, explanation: 'Muy, bastante, un poco and demasiado are degree words. They normally come before an adjective and change its strength: muy caro (“very expensive”), bastante grande (“quite large”), un poco difícil (“a little difficult”), demasiado caro (“too expensive”). They do not replace the adjective or change its gender.' },
  77: { objectiveIndex: 0, explanation: 'Use más or menos before an adjective and que after it to compare: más caro que (“more expensive than”), menos grande que (“less big than”). Here que means “than” and has no accent. Do not confuse it with qué, the question word “what”.' },
  78: { objectiveIndex: 1, explanation: 'Spanish weather often uses complete expressions rather than translating the English verb “to be” directly: hace frío (“it is cold”), hace calor (“it is hot”), hay sol (“it is sunny”), está nublado (“it is cloudy”). Learn which verb belongs to each weather expression.' },
  79: { objectiveIndex: 0, explanation: 'These three patterns answer different questions: SER describes identity or a general characteristic; ESTAR gives a location or current state; HAY introduces something that exists. For example, el barrio es tranquilo (“the neighbourhood is quiet”), la farmacia está cerca (“the pharmacy is nearby”), hay una plaza (“there is a square”).' },
  80: { objectiveIndex: 1, explanation: '¿Qué significa? asks “What does it mean?” when you want an explanation of a word or phrase. ¿Cómo se dice? asks “How do you say it?” when you know the idea but need the Spanish expression. One asks for meaning; the other asks for wording.' },
  81: { objectiveIndex: 0, explanation: 'Estar de acuerdo is a fixed expression meaning “to agree”. De acuerdo by itself means “in agreement”; estoy is the yo form of estar, so estoy de acuerdo means “I agree”. Add no before the expression to disagree: no estoy de acuerdo (“I do not agree”).' },
  82: { objectiveIndex: 1, explanation: 'Do not treat “where are you?” and “where are you from?” as the same question. ¿Dónde estás? asks for current location and is answered with estoy en + place (“I am in...”). ¿De dónde sos? asks for origin and is answered with soy de + place (“I am from...”).' },
  83: { objectiveIndex: 1, explanation: 'When describing a place, combine the patterns rather than choosing one verb for every sentence: hay introduces facilities, estar locates a known place, and SER describes a general characteristic. For example, hay una plaza (“there is a square”), la plaza está enfrente del banco (“the square is opposite the bank”), el barrio es tranquilo (“the neighbourhood is quiet”).' },
  84: { objectiveIndex: 0, explanation: 'Mañana can mean “tomorrow” or “morning”, depending on the phrase: mañana trabajo means “I work tomorrow”, while por la mañana means “in the morning”. Use the full phrase when you need to remove the ambiguity.' },
  85: { objectiveIndex: 0, explanation: 'A common basic order is subject + verb + the information that completes the idea: yo trabajo en casa (“I work at home”). Spanish often omits the subject pronoun because trabajo already identifies “I”. Extra information about place or time can follow the verb.' },
  86: { objectiveIndex: 0, explanation: 'The infinitive is the base form listed in a dictionary, such as desayunar (“to have breakfast”). In a sentence, change the ending to match the person: desayuno (“I have breakfast”), desayunás (“you have breakfast”, vos). Almorzar is a stem-changing verb: the o changes to ue in almuerzo, but not in almorzamos.' },
  87: { objectiveIndex: 1, explanation: 'A frequency word says how often something happens and commonly appears before the main verb: siempre trabajo (“I always work”), a veces estudio (“I sometimes study”). A time phrase such as por la mañana (“in the morning”) can go at the end.' },
  88: { objectiveIndex: 0, explanation: 'A reflexive verb describes an action that refers back to the person doing it. In levantarse (“to get up”), -se marks that relationship in the base form. When you use it with yo, replace -se with me and put it before the changed verb: me levanto (“I get up”).' },
  89: { objectiveIndex: 0, explanation: 'The short pronoun must refer to the same person who does the action: me with yo, te with vos, se with él/ella/usted, and nos with nosotros/nosotras. The pronoun comes before a changed verb (te duchás, “you shower”) but stays attached to the end of the infinitive (ducharse, “to shower”).' },
  90: { objectiveIndex: 1, explanation: 'Primero, después/luego and finalmente organize actions in time: primero means “first”, después/luego mean “afterwards/then”, and finalmente means “finally”. The verb pattern does not change because you are telling a sequence; reflexive actions still need the matching short pronoun.' },
  91: { objectiveIndex: 0, explanation: 'Hacer means “to do” or “to make”. It has a special yo form, hago, while the Buenos Aires vos form is hacés. Some everyday activities use hacer as part of a fixed combination: hacer ejercicio means “to exercise”.' },
  92: { objectiveIndex: 1, explanation: 'Querer means “to want”. When it is followed by another action, conjugate querer but leave the second verb in its infinitive form: quiero estudiar (“I want to study”), querés comer (“you want to eat”). Do not conjugate both verbs.' },
  93: { objectiveIndex: 1, explanation: 'Poder means “can” or “to be able to”. Like querer, it is followed by an infinitive: puedo entrar (“I can enter”), podés venir (“you can come”). To make the sentence negative, put no before puedo/podés: no puedo venir (“I cannot come”).' },
  94: { objectiveIndex: 0, explanation: 'An irregular form does not follow the most common verb-ending pattern. In this lesson, learn the four pairs together: tener → tengo (“to have” → “I have”), hacer → hago (“to do/make” → “I do/make”), poner → pongo (“to put” → “I put”), salir → salgo (“to leave” → “I leave”). The -go pattern is useful for these verbs, but it is not a rule for every Spanish verb.' },
  95: { objectiveIndex: 1, explanation: 'Hablar + a language names what you speak: hablo ruso (“I speak Russian”). Saber + infinitive means knowing how to do something: sé cocinar (“I know how to cook”). Before a word beginning with the i sound, y changes to e for easier pronunciation: ruso e inglés (“Russian and English”).' },
  96: { objectiveIndex: 0, explanation: 'In voy a estudiar (“I am going to study”), voy is the changed form of IR, a links it to the next action, and estudiar stays in its infinitive form. This pattern expresses a near-future plan. The a here is required by the verb construction, just as a is used before a destination in voy a casa (“I am going home”).' },
  97: { objectiveIndex: 0, explanation: '¿Querés...? is a local informal invitation meaning “Do you want to...?” The next action stays in its infinitive form: ¿Querés ir al cine? (“Do you want to go to the cinema?”). ¿Vamos a...? means “Shall we...?” and suggests doing something together.' },
  98: { objectiveIndex: 1, explanation: 'Use el + singular weekday for one specific day: el lunes (“on Monday”). Use los + plural weekday for a repeated weekly activity: los lunes (“on Mondays”). Weekday names are lowercase in Spanish, even when they appear at the beginning of a sentence.' },
  99: { objectiveIndex: 1, explanation: 'A routine can combine a present-tense verb, a frequency word and a repeated day: a veces estudio los sábados (“sometimes I study on Saturdays”). Each part answers a different question: what happens, how often it happens and when it happens.' },
  100: { objectiveIndex: 1, explanation: 'A useful short conversation combines patterns you have already learned: ¿Qué hacés mañana? (“What are you doing tomorrow?”), voy a trabajar (“I am going to work”), ¿Querés tomar un café? (“Do you want to have a coffee?”). The aim is to choose the construction that matches the meaning, not to translate each English word separately.' },
}

/**
 * Extra translated models for grammar-heavy lessons. These are deliberately
 * short and reuse vocabulary already introduced in the relevant unit.
 */
export const lessonSupplementalExamples: Record<number, { spanish: string; english: string }[]> = {
  3: [
    { spanish: 'Estamos en casa.', english: 'We are at home.' },
    { spanish: 'Ana está cansada.', english: 'Ana is tired.' },
  ],
  4: [
    { spanish: 'Voy al trabajo.', english: 'I am going to work.' },
    { spanish: '¿Vas a casa?', english: 'Are you going home?' },
  ],
  5: [
    { spanish: 'Tengo sueño.', english: 'I am sleepy.' },
    { spanish: '¿Tenés hambre?', english: 'Are you hungry?' },
  ],
  6: [
    { spanish: 'Los libros son nuevos.', english: 'The books are new.' },
    { spanish: 'Unas mesas son pequeñas.', english: 'Some tables are small.' },
  ],
  7: [
    { spanish: 'El libro es nuevo.', english: 'The book is new.' },
    { spanish: 'Las mesas son grandes.', english: 'The tables are big.' },
  ],
  8: [
    { spanish: '¿Estás en casa?', english: 'Are you at home?' },
    { spanish: 'No tengo tiempo.', english: 'I do not have time.' },
  ],
  9: [
    { spanish: 'Trabajo en el centro.', english: 'I work downtown.' },
    { spanish: '¿Estudiás español?', english: 'Do you study Spanish?' },
  ],
  10: [
    { spanish: 'Comemos en casa.', english: 'We eat at home.' },
    { spanish: 'Vivís en Buenos Aires.', english: 'You live in Buenos Aires.' },
  ],
  11: [
    { spanish: 'Hago ejercicio.', english: 'I exercise.' },
    { spanish: '¿Podés venir?', english: 'Can you come?' },
  ],
  13: [
    { spanish: 'Me llamo Ana.', english: 'My name is Ana.' },
    { spanish: 'Me llamo Leo. Soy de Brasil.', english: 'My name is Leo. I am from Brazil.' },
  ],
  14: [
    { spanish: '¿Cómo te llamás?', english: 'What is your name? (informal)' },
    { spanish: '¿Cómo se llama usted?', english: 'What is your name? (formal or respectful)' },
  ],
  18: [
    { spanish: 'Soy de Buenos Aires.', english: 'I am from Buenos Aires.' },
    { spanish: '¿Vos sos de Rusia?', english: 'Are you from Russia?' },
  ],
  21: [
    { spanish: 'Mis padres viven acá.', english: 'My parents live here.' },
    { spanish: 'Su apellido es Gómez.', english: 'His, her or your formal surname is Gómez.' },
  ],
  31: [
    { spanish: 'Hay un banco cerca.', english: 'There is a bank nearby.' },
    { spanish: 'Hay tres farmacias en el barrio.', english: 'There are three pharmacies in the neighbourhood.' },
  ],
  32: [
    { spanish: 'Hay una plaza en el barrio.', english: 'There is a square in the neighbourhood.' },
    { spanish: 'La plaza está cerca del banco.', english: 'The square is near the bank.' },
  ],
  33: [
    { spanish: 'El banco está detrás de la plaza.', english: 'The bank is behind the square.' },
    { spanish: 'La farmacia está delante de la estación.', english: 'The pharmacy is in front of the station.' },
  ],
  35: [
    { spanish: 'La estación está lejos del centro.', english: 'The station is far from the city centre.' },
    { spanish: 'El banco está entre la plaza y la farmacia.', english: 'The bank is between the square and the pharmacy.' },
  ],
  40: [
    { spanish: 'Salir de casa.', english: 'To leave home.' },
    { spanish: 'Llegar al trabajo.', english: 'To arrive at work.' },
  ],
  48: [
    { spanish: 'El libro es nuevo.', english: 'The book is new.' },
    { spanish: 'La mesa es grande.', english: 'The table is big.' },
  ],
  49: [
    { spanish: 'Tengo un libro.', english: 'I have a book.' },
    { spanish: 'Tengo una mesa.', english: 'I have a table.' },
  ],
  59: [
    { spanish: 'Me gusta el café.', english: 'I like coffee.' },
    { spanish: 'Me gustan las medialunas.', english: 'I like croissants.' },
  ],
  71: [
    { spanish: '¿Qué es esto?', english: 'What is this?' },
    { spanish: '¿Cuál es tu teléfono?', english: 'Which one is your phone?' },
  ],
  74: [
    { spanish: 'No trabajo los domingos.', english: 'I do not work on Sundays.' },
    { spanish: 'Nunca tomo café de noche.', english: 'I never drink coffee at night.' },
  ],
  75: [
    { spanish: 'Yo también estudio español.', english: 'I study Spanish too.' },
    { spanish: 'Yo tampoco trabajo hoy.', english: 'I am not working today either.' },
  ],
  77: [
    { spanish: 'El subte es más rápido que el colectivo.', english: 'The subway is faster than the bus.' },
    { spanish: 'Este libro es menos caro que ese libro.', english: 'This book is less expensive than that book.' },
  ],
  81: [
    { spanish: 'Estoy de acuerdo.', english: 'I agree.' },
    { spanish: 'No estoy de acuerdo.', english: 'I do not agree.' },
  ],
  82: [
    { spanish: '¿Dónde estás? Estoy en Buenos Aires.', english: 'Where are you? I am in Buenos Aires.' },
    { spanish: '¿De dónde sos? Soy de Rusia.', english: 'Where are you from? I am from Russia.' },
  ],
  85: [
    { spanish: 'Trabajo en casa por la mañana.', english: 'I work at home in the morning.' },
    { spanish: 'Estudiamos español todos los días.', english: 'We study Spanish every day.' },
  ],
  88: [
    { spanish: 'Me levanto temprano.', english: 'I get up early.' },
    { spanish: 'Te duchás por la mañana.', english: 'You shower in the morning.' },
  ],
  89: [
    { spanish: 'Ella se ducha rápido.', english: 'She showers quickly.' },
    { spanish: 'Nos levantamos temprano.', english: 'We get up early.' },
  ],
  92: [
    { spanish: 'Quiero estudiar español.', english: 'I want to study Spanish.' },
    { spanish: '¿Querés tomar un café?', english: 'Do you want to have a coffee?' },
  ],
  93: [
    { spanish: 'Puedo hablar español.', english: 'I can speak Spanish.' },
    { spanish: 'No podés venir hoy.', english: 'You cannot come today.' },
  ],
  96: [
    { spanish: 'Voy a trabajar mañana.', english: 'I am going to work tomorrow.' },
    { spanish: 'Vamos a estudiar esta noche.', english: 'We are going to study tonight.' },
  ],
  98: [
    { spanish: 'Trabajo los lunes.', english: 'I work on Mondays.' },
    { spanish: 'La reunión es el viernes.', english: 'The meeting is on Friday.' },
  ],
}

