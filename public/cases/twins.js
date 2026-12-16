/* Case Files case: Two of a Kind. Identical twins, one alibi between them, a phone tap and a night at the opera. */
(function () {
  window.CF.add({
    id: 'twins',
    title: 'Two of a Kind',
    diff: 'Hard', level: 3,
    era: 'Florence, 1953', setting: 'Antiquarian bookshop',
    minutes: '50–60',
    blurb: 'A bookseller is killed on a rainy night. A neighbour saw one of the Gentile twins leave the shop, but nobody alive can tell them apart. One twin was at the opera. Which one?',
    brief: 'Thursday 12 November 1953, Via Maggio, Florence. At 21:45 Clara Sarti found her father, the antiquarian bookseller Vittorio Sarti, dead behind his counter. At 21:20 a neighbour had seen a man leave the shop in the rain: "one of the Gentile twins, I\'d swear it. But which one? Even their mother needed a trick."\n\nThe police had been tapping Sarti\'s telephone since October in a case of stolen manuscripts, so his last calls are on tape. One twin says he was at the opera; the other says he was at home. Find out which brother walked out of that shop, and why.',
    suspects: [
      { id: 'paolo', name: 'Paolo Gentile', age: 30, role: 'Archivist', desc: 'Works at the Laurenziana library, among the Medici manuscripts. Engaged to Lucia. The only way to tell him from his twin: Paolo writes with his left hand.', look: { skin: '#e0b896', hair: '#2a1a10', hs: 0, coat: '#5a5a5a', acc: 'tie' } },
      { id: 'pietro', name: 'Pietro Gentile', age: 30, role: 'Piano teacher', desc: 'Paolo\'s identical twin. Teaches piano in Fiesole and lives alone up there. Right-handed.', look: { skin: '#e0b896', hair: '#2a1a10', hs: 0, coat: '#5a5a5a', acc: '' } },
      { id: 'clara', name: 'Clara Sarti', age: 32, role: 'The victim\'s daughter', desc: 'Wants her father to sell the shop and the house above it. Quarrelled with him on the telephone that evening.', look: { skin: '#e8c4a0', hair: '#3a2a1a', hs: 1, coat: '#6a2a2a', acc: 'earrings' } },
      { id: 'ernesto', name: 'Ernesto Bigi', age: 63, role: 'Shop assistant', desc: 'Has worked for Sarti for thirty years and knows every book, and every secret, in the shop.', look: { skin: '#e0b896', hair: '#bbb', hs: 2, coat: '#3a3a2a', acc: 'glasses' } }
    ],
    evidence: [
      { id: 'w1', type: 'doc', title: 'Note from Commissario Bellini', stamp: 'Omicidio',
        head: ['Questura di Firenze', 'To: the investigator', 'Friday 13 November 1953, 01:00'],
        body: 'Vittorio Sarti, 58, was killed in his bookshop in Via Maggio between 21:00 and 21:40. His daughter Clara found him at 21:45.\n\nSignora Nesti, opposite, saw a man in a grey raincoat and hat leave the shop at 21:20 under the streetlamp. She is sure he was one of the Gentile twins, Paolo or Pietro. She cannot say which; nobody can.\n\nWe have tapped Sarti\'s telephone since October, because we believe he sells manuscripts stolen from our libraries. Yesterday\'s recordings are with this note. So is the doctor\'s report.',
        sign: 'Commissario Aldo Bellini' },
      { id: 'w2', type: 'audio', title: 'The police phone tap',
        label: 'Wire recording, police tap on Oltrarno 4-27-19 (Sarti)', meta: 'Thursday 12 November 1953 · each call recorded as it happened',
        dur: 96,
        lines: [
          [0, '', '[Call recorded at 19:10.]'],
          [3, 'Clara', 'Papà, you cannot keep refusing. The buyer will not wait for ever.'],
          [10, 'Sarti', 'Then let him go. The shop is not for sale while I breathe.'],
          [15, '', '[The line closes.]'],
          [18, '', '[Call recorded at 20:40.]'],
          [21, 'Operator', 'Exchange. Public box three, for Oltrarno 4-27-19. Connecting.'],
          [27, 'Sarti', 'Sarti.'],
          [29, 'Caller', 'It\'s Gentile. I\'ll be there at nine. Have the letter ready. The original.'],
          [36, 'Sarti', 'The original costs the price we said. Not a lira less.'],
          [42, 'Caller', 'You\'ll have it. Nine o\'clock.'],
          [46, '', '[The line closes.]'],
          [50, '', '[Call recorded at 21:08.]'],
          [53, 'Sarti', 'Ernesto? Listen. Gentile is coming. If I don\'t ring you back by half past, call Commissario Bellini.'],
          [63, 'Ernesto', 'Signor Sarti, which Gentile?'],
          [66, 'Sarti', 'The one who matters. Wait, there\'s the shop bell. I\'ll ring you back.'],
          [72, '', '[The receiver is put down hard. The line closes.]'],
          [76, '', '[Call recorded at 21:31, from Ernesto Bigi\'s home.]'],
          [79, '', '[The shop telephone rings twelve times. Nobody answers.]'],
          [92, '', '[End of the day\'s recordings.]']
        ],
        note: 'The tap records only while a call is connected.' },
      { id: 'w3', type: 'scene', title: 'The bookshop',
        bg: [
          ['r', 0, 0, 160, 62, '#4a3a2a'], ['r', 0, 62, 160, 28, '#6a5038'],
          ['r', 4, 6, 60, 52, '#3a2a1a'], ['r', 4, 18, 60, 2, '#2a1a10'], ['r', 4, 32, 60, 2, '#2a1a10'], ['r', 4, 46, 60, 2, '#2a1a10'],
          ['r', 6, 8, 3, 10, '#8a3a2a'], ['r', 9.5, 9, 2.5, 9, '#3a5a3a'], ['r', 12.5, 8, 3, 10, '#a08040'], ['r', 16, 10, 2.5, 8, '#5a2a4a'], ['r', 19, 8, 3.5, 10, '#2a3a5a'], ['r', 23, 9, 2.5, 9, '#8a5a2a'], ['r', 26, 8, 3, 10, '#4a4a2a'], ['r', 29.5, 10, 2.5, 8, '#8a3a2a'], ['r', 32.5, 8, 3, 10, '#3a5a3a'], ['r', 36, 9, 3, 9, '#a08040'], ['r', 39.5, 8, 2.5, 10, '#2a3a5a'], ['r', 42.5, 9, 3, 9, '#5a2a4a'],
          ['r', 6, 22, 3, 10, '#2a3a5a'], ['r', 9.5, 23, 3, 9, '#8a5a2a'], ['r', 13, 22, 2.5, 10, '#8a3a2a'], ['r', 16, 24, 3, 8, '#3a5a3a'], ['r', 19.5, 22, 3, 10, '#a08040'], ['r', 23, 23, 2.5, 9, '#4a4a2a'], ['r', 26, 22, 3.5, 10, '#5a2a4a'], ['r', 30, 24, 2.5, 8, '#2a3a5a'], ['r', 33, 22, 3, 10, '#8a3a2a'], ['r', 36.5, 23, 3, 9, '#3a5a3a'], ['r', 40, 22, 3, 10, '#8a5a2a'], ['r', 43.5, 24, 2.5, 8, '#a08040'],
          ['r', 6, 36, 3, 10, '#8a5a2a'], ['r', 9.5, 37, 2.5, 9, '#5a2a4a'], ['r', 12.5, 36, 3, 10, '#2a3a5a'], ['r', 16, 38, 3, 8, '#a08040'], ['r', 19.5, 36, 2.5, 10, '#8a3a2a'], ['r', 22.5, 37, 3, 9, '#3a5a3a'], ['r', 26, 36, 3, 10, '#4a4a2a'], ['r', 29.5, 38, 3, 8, '#8a5a2a'],
          ['r', 50, 13, 3, 5, '#b08a3a'], ['c', 51.5, 12, 1.6, '#b08a3a'], ['r', 46, 10, 3, 8, '#2a3a5a'], ['r', 44, 10, 2, 8, '#8a3a2a'],
          ['r', 74, 8, 26, 50, '#2a2018'], ['r', 77, 11, 20, 24, '#6a8aa0'], ['l', 87, 11, 87, 35, '#2a2018', 0.6], ['c', 96, 40, 0.8, '#c8a040'],
          ['l', 79, 14, 78, 18, '#9ab0c0', 0.3], ['l', 84, 20, 83, 24, '#9ab0c0', 0.3], ['l', 92, 15, 91, 19, '#9ab0c0', 0.3],
          ['r', 104, 48, 7, 14, '#4a4a4a'], ['l', 106, 36, 107, 48, '#1a1a1a', 0.8], ['e', 107.5, 64, 6, 1.5, '#55463a'],
          ['r', 114, 40, 44, 6, '#5a3a20'], ['r', 116, 46, 40, 20, '#4a2e18'],
          ['r', 120, 37, 10, 3, '#f0e8d0'], ['l', 121, 38.5, 128, 38.5, '#333', 0.3], ['l', 124, 38.8, 130, 39.6, '#555', 0.6],
          ['r', 140, 35, 6, 5, '#1a1a1a'], ['e', 143, 34.6, 3.4, 1, '#1a1a1a'],
          ['p', '118,74 136,70 148,76 132,82', '#2a2a2a'], ['c', 117, 75, 2.6, '#d8b898'],
          ['r', 132, 84, 4, 2, '#b08a3a'], ['c', 136.6, 84, 1.4, '#b08a3a'],
          ['r', 64, 22, 8, 30, '#3a2a1a'], ['r', 65, 24, 6, 26, '#1a120a'], ['l', 72, 22, 74, 20, '#3a2a1a', 0.8]
        ],
        spots: [
          [128, 70, 'Vittorio Sarti', 'Behind the counter, face down. Struck once on the right temple.'],
          [134, 81, 'Bronze bookend', 'One of a pair of bronze lions, used as the weapon. Its partner still holds the books up on the shelf by the window.'],
          [125, 35, 'Signed receipt', 'On the counter: "Received from V. Sarti, the original, in exchange for the sum agreed. P. Gentile." The ink was still wet when the writer\'s hand followed the pen across it: every word is smeared along the line, the way a left-handed writer smears.'],
          [68, 20, 'Open cupboard', 'The cupboard where Sarti kept his "special" stock, standing open. Inside, an empty folder marked "P.G. — original".'],
          [107, 46, 'Umbrella stand', 'Sarti\'s own umbrella, dry. A puddle on the floor where another umbrella stood dripping.'],
          [143, 32, 'Telephone', 'Back on its cradle. The police tap has been on this line since October.']
        ],
        note: 'Photographed by the police at 22:30. Tap a numbered marker.' },
      { id: 'w4', type: 'doc', style: 'memo', title: 'The doctor\'s report',
        head: ['Istituto di Medicina Legale, Firenze', 'Vittorio Sarti, 58. Examined 13 November 1953'],
        body: 'Death from one heavy blow to the right temple with the base of the bronze bookend. The blow was struck from in front of him.\n\nA man facing his victim who strikes the right side of the head swings from his own left: such a blow is most naturally given with the left hand.\n\nDeath within minutes, between 21:00 and 21:40.' },
      { id: 'w5', type: 'table', title: 'Public telephone boxes',
        caption: 'Florence telephone exchange: public boxes and how the operator announces them',
        cols: ['Box', 'Where', 'Operator says'],
        rows: [['3', 'Piazza Santo Spirito, 200 m from Via Maggio', '"Public box three"'], ['7', 'Teatro Comunale, foyer', '"Public box seven"'], ['11', 'Piazza Mino, Fiesole', '"Trunk call from Fiesole, box eleven"'], ['15', 'Santa Maria Novella station', '"Public box fifteen"']],
        note: 'Every call from a public telephone goes through an operator, who announces the box number to the person called.' },
      { id: 'w6', type: 'doc', style: 'memo', title: 'Statements', by: 'p1',
        head: ['Statements taken at the Questura, 13 November 1953'],
        body: 'PAOLO GENTILE: "I was at the Teatro Comunale from eight until after eleven, in box 14. I go every Thursday. Ask the usher."\n\nPIETRO GENTILE: "I was at home in Fiesole all evening, practising. I live alone. I didn\'t go out in that rain."\n\nCLARA SARTI: "After our quarrel I came at a quarter to ten to make peace. The door was unlocked and he was… on the floor."\n\nERNESTO BIGI: "Signor Sarti rang me at 21:08. When he didn\'t ring back I rang the shop at 21:31, then went straight to the police."' },
      { id: 'w7', type: 'news', title: 'La Nazione, 13 November 1953',
        paper: 'La Nazione', date: 'Friday 13 November 1953',
        headline: 'The Arno rises after three days of rain',
        sub: 'Shopkeepers on the Ponte Vecchio move their stock upstairs',
        body: 'The Arno rose another metre yesterday as rain fell on Florence for the third day running. On the Ponte Vecchio the goldsmiths carried their trays upstairs, and the city engineers say the river will be watched through the night.\n\n"We have seen worse," said one old jeweller. "But not often."',
        side: { headline: 'Comunale: Bohème in place of Tosca', body: 'With the soprano ill, Thursday evening\'s "Tosca" was replaced at the last minute by Puccini\'s "La Bohème". Ticket holders were told at the door. "Tosca" returns next week.' } },
      { id: 'w8', type: 'doc', title: 'Paolo\'s letter to Lucia', by: 'pa1',
        head: ['Handed to the police by Lucia Ferri', 'Florence, Thursday 12 November 1953, midnight'],
        body: 'My dearest Lucia,\n\nI went alone to the Comunale tonight, in our usual box, and I missed you terribly. The house was full in spite of the rain. When Tosca threw herself from the castle walls the whole theatre gasped, and I thought: Lucia would have cried.\n\nI am tired, and tomorrow the library opens early. I kiss your hands.\n\nYour Paolo\n\n(The ink is smeared along every line.)' },
      { id: 'w9', type: 'doc', style: 'memo', title: 'The usher\'s statement', by: 'p2',
        head: ['Teatro Comunale, statement of Bruno Neri, usher of the boxes', '13 November 1953'],
        body: 'Box 14 was booked by telephone in the name of P. Gentile. The gentleman came in at 20:20 in a grey raincoat and stayed in the box all evening, except at the interval, from 21:05 to 21:25.\n\nAt about a quarter past nine he had a glass of spumante at the box bar and signed the chit. I remember because he had to put down his opera glasses to free his right hand.\n\nOn his way out he asked me if it was always Bohème on Thursdays. I told him about the soprano. He seemed surprised, and a little worried.' },
      { id: 'w10', type: 'doc', title: 'Report from the Laurenziana', by: 'p3',
        head: ['Biblioteca Medicea Laurenziana', 'To: Commissario Bellini', 'Saturday 14 November 1953'],
        body: 'At your request we have examined codex Plut. 36. Eight of its leaves have been cut out and replaced with very clever forgeries on old paper.\n\nSince January this codex has left the vault only for staff work, and on every occasion it was signed out by the archivist Paolo Gentile.' },
      { id: 'w11', type: 'table', title: 'Sarti\'s private ledger', by: 'p4',
        caption: 'From the cupboard behind the counter: purchases, 1953',
        cols: ['Date', 'Bought from', 'Item', 'Paid (lire)'],
        rows: [['14 Mar', 'P.G.', '2 manuscript leaves, Laur.', '120,000'], ['2 May', 'P.G.', 'Printed Dante, 1564', '8,000'], ['19 Jun', 'P.G.', '2 manuscript leaves, Laur.', '150,000'], ['30 Jul', 'A. Rossi', 'Map of Tuscany', '30,000'], ['21 Sep', 'P.G.', '2 manuscript leaves, Laur.', '150,000'], ['24 Oct', 'P.G.', '2 manuscript leaves, Laur.', '180,000']],
        note: 'In the margin, in Sarti\'s hand: "P.G. wants his first letter back. Price: one million."' }
    ],
    puzzles: [
      { id: 'p1', title: 'Where was the call made?', need: ['w2', 'w5'], kind: 'choice', opts: ['From Fiesole', 'From the Teatro Comunale', 'From the box in Piazza Santo Spirito', 'From Santa Maria Novella station'], a: 2,
        prompt: 'At 20:40 a Gentile rang Sarti to say he was coming at nine. Where was he calling from?', msg: 'The commissario takes everyone\'s statements.',
        hints: ['Listen to how the operator announces the 20:40 call.', 'She says "public box three".', 'Box three is in Piazza Santo Spirito, 200 metres from the shop. A call from Fiesole would have been announced as a trunk call.'] },
      { id: 'p2', title: 'Catch the lie', need: ['w8', 'w7'], kind: 'spot',
        text: 'PAOLO: "{I went alone to the Comunale tonight}, in our usual box. {The house was full in spite of the rain}. {When Tosca threw herself from the castle walls the whole theatre gasped}. {I thought of you}."', a: 2,
        prompt: 'Which line of Paolo\'s letter proves that the writer was not at the opera that night?', msg: 'The theatre\'s usher makes a statement.',
        hints: ['What was on at the Comunale on Thursday 12 November?', 'Read the small piece at the side of La Nazione.', 'Tosca was cancelled; it was La Bohème. Nobody at the Comunale that night saw Tosca jump.'] },
      { id: 'p3', title: 'Which hand?', need: ['w3', 'w4', 'w9'], kind: 'multi', opts: ['A blow to the right temple, struck from in front', 'Ink smeared along every word of the receipt', 'The bookend\'s partner still on the shelf', 'A dripping umbrella taken away', 'The man in box 14 signed with his right hand'], a: [0, 1],
        prompt: 'Which clues show that the killer used his left hand? Pick all that apply.', msg: 'The Laurenziana library examines its manuscripts.',
        hints: ['Read the doctor\'s report, then look closely at the receipt.', 'A left-handed writer\'s hand follows the pen across the wet ink.', 'The blow from in front to the right temple, and the smeared receipt. The man in box 14 used his right hand: he was not the killer.'] },
      { id: 'p4', title: 'Put the evening in order', need: ['w9', 'w2', 'w6'], kind: 'order',
        items: ['Clara quarrels with her father on the telephone', 'Pietro arrives at the Comunale in his brother\'s name', 'A Gentile rings Sarti from Piazza Santo Spirito', 'Sarti rings Ernesto: "Gentile is coming"', 'The man in box 14 signs for a glass of spumante', 'Signora Nesti sees a twin leave the shop', 'Ernesto\'s call rings unanswered', 'Clara finds her father'],
        prompt: 'Put the evening of 12 November in the order it happened.', msg: 'The police open the cupboard behind the counter and find Sarti\'s ledger.',
        hints: ['Times you know: 19:10, 20:20, 20:40, 21:08, 21:20, 21:31, 21:45.', 'The usher puts the spumante at about a quarter past nine.', '21:08 the call to Ernesto, 21:15 the spumante, 21:20 the man leaves the shop.'] },
      { id: 'p5', title: 'Count the stolen leaves', need: ['w10', 'w11'], kind: 'code', len: 3, ans: ['600'],
        prompt: 'How much did Sarti pay P.G. for leaves from the Laurenziana? Give the answer in thousands of lire.',
        hints: ['Only count the manuscript leaves, not the printed book or the map.', 'Four purchases of 2 leaves each: the eight leaves the library is missing.', '120 + 150 + 150 + 180 = 600 thousand lire.'] }
    ],
    questions: {
      paolo: [
        { id: 'pa1', q: 'Can anyone confirm you were at the opera?', a: 'The usher, of course. And Lucia: I wrote to her that very night, as I always do after the opera. She\'ll show you.' },
        { id: 'pa2', q: 'The killer struck with his left hand. You write with yours.', need: ['p3'], a: 'So do a great many people in Florence. And I was in box 14. The usher saw me.' },
        { id: 'pa3', q: 'Sarti bought eight leaves of Plut. 36 from "P.G." for 600,000 lire.', need: ['p5'], a: 'I needed the money once, only once, and then he owned me. He kept my first letter, offering him the leaves, and every month the price went up. I asked Pietro to sit in my box and not to ask why. I only meant to buy the letter back. He laughed at me.' }
      ],
      pietro: [
        { id: 'pi1', q: 'You were at home alone all evening?', a: 'Yes. Practising the Chopin. Nobody comes up to Fiesole in weather like that.' },
        { id: 'pi2', q: 'The man in box 14 signed with his right hand.', need: ['p2'], a: 'Paolo asked me to go in his place. He said there was something he had to do and Lucia must never know. I thought it was a woman. I didn\'t know. I swear to God, I didn\'t know.' }
      ],
      clara: [
        { id: 'cl1', q: 'You quarrelled with your father at 19:10.', a: 'About the shop, as always. I wanted him to sell and rest. I came to say sorry, and he was already dead.' },
        { id: 'cl2', q: 'Who were his special clients?', a: 'He bought old pages from a young man at the Laurenziana. Papà called him "the archivist" and laughed, as if he had him on a string.' }
      ],
      ernesto: [
        { id: 'er1', q: 'Why were the police tapping his telephone?', a: 'Manuscripts. Signor Sarti said they had nothing and never would. He was careful. Too careful, at the end.' },
        { id: 'er2', q: 'What did he mean, "the one who matters"?', need: ['p1'], a: 'He always said it of the archivist. "The pianist is nothing to me; the archivist is the one who matters."' }
      ]
    },
    solution: {
      culprit: 'paolo', motive: 'm1', method: 'k1', evidence: ['w3', 'w4', 'w8', 'w9', 'w11'],
      motives: [{ id: 'm1', t: 'Sarti was blackmailing him over the manuscript leaves he had stolen from the Laurenziana' }, { id: 'm2', t: 'Jealousy: Sarti was courting Lucia' }, { id: 'm3', t: 'A quarrel over the price of a rare book' }, { id: 'm4', t: 'To protect his brother' }],
      methods: [{ id: 'k1', t: 'Sent Pietro to the opera in his name, went to the shop, killed Sarti with the bookend and took back the letter' }, { id: 'k2', t: 'Went to the opera and slipped out during the interval' }, { id: 'k3', t: 'Pietro killed him while Paolo was at the opera' }, { id: 'k4', t: 'Poisoned Sarti\'s coffee earlier in the day' }],
      story: 'Paolo Gentile, archivist at the Laurenziana, sold Vittorio Sarti eight leaves cut from a Medici manuscript. Sarti kept Paolo\'s first letter offering them and used it to squeeze him, until the price for that letter was a million lire.\n\nOn Thursday Paolo asked his twin to sit in his usual box at the Comunale and say nothing. At 20:40 he rang Sarti from the box in Piazza Santo Spirito. Just after 21:08 he rang the shop bell, signed the receipt Sarti put in front of him with his left hand, and when Sarti laughed, struck him with the bronze lion. He left with the letter at 21:20.\n\nThat midnight he wrote to Lucia about the opera, the evening he had planned so carefully. But he had never been there: the opera was La Bohème, and the man in box 14 had signed for his spumante with his right hand.'
    }
  });
})();
