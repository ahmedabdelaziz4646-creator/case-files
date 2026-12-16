/* Case Files case: The Last Tram. A dictation cylinder, a tram timetable and a ticket serial number. */
(function () {
  window.CF.add({
    id: 'tram',
    title: 'The Last Tram',
    diff: 'Medium', level: 2,
    era: 'Alexandria, 1961', setting: 'Cotton merchant\'s office',
    minutes: '40–50',
    blurb: 'A cotton merchant is killed in his office on a rainy night. His dictation machine was still running. His clerk has a tram ticket to prove he was far away.',
    brief: 'Friday 17 February 1961, Rue Fouad, Alexandria. At 23:10 the night watchman found the cotton merchant Aristide Vlachos dead in his office, stabbed with his own letter opener. It had been raining since about ten.\n\nVlachos liked to dictate letters at night, and his dictation machine was still turning when the watchman came in. Everyone who worked with him says they were somewhere else, and one of them has a tram ticket to prove it. Work out when he was attacked, test every alibi against the trams, and find out why he had to die.',
    suspects: [
      { id: 'hassan', name: 'Hassan Fawzi', age: 29, role: 'Chief clerk', desc: 'Keeps the firm\'s books. Lives with his mother near the Victoria tram terminus. Smokes Cleopatra cigarettes, one after another.', look: { skin: '#c99a72', hair: '#1a1210', hs: 0, coat: '#3a3a3a', acc: 'tie' } },
      { id: 'eleni', name: 'Eleni Vlachou', age: 44, role: 'His wife', desc: 'Inherits the house in Rushdi and half the firm. Their marriage was, in her words, "a business arrangement that worked".', look: { skin: '#e8c4a0', hair: '#2a1a10', hs: 1, coat: '#4a2a4a', acc: 'earrings' } },
      { id: 'mourad', name: 'Mourad Shalaby', age: 50, role: 'Business partner', desc: 'Owns the other half of the firm. Smokes cigars and plays cards at the Sporting Club every Friday.', look: { skin: '#d0a07a', hair: '#555', hs: 2, coat: '#2a3a2a', acc: 'mustache' } },
      { id: 'yvonne', name: 'Yvonne Haddad', age: 35, role: 'Secretary', desc: 'Has typed Vlachos\'s letters for eleven years. Lodges with a widow in Camp de César, three stops down the tram line.', look: { skin: '#e0b896', hair: '#6a3a1a', hs: 1, coat: '#2a4a6a', acc: 'glasses' } }
    ],
    evidence: [
      { id: 't1', type: 'doc', title: 'Note from Inspector Ragab', stamp: 'Homicide',
        head: ['Alexandria Police, Attarine district', 'To: the investigator', 'Saturday 18 February 1961, 00:40'],
        body: 'The watchman, Abdou, found Mr. Vlachos on the floor of his office at 23:10, still warm. A single stab wound; the weapon is his brass letter opener, wiped clean. The doctor says he died between 22:00 and 23:00.\n\nHis dictation machine was still switched on and the wax cylinder had run to its end. I have had it played back. Mr. Vlachos always began a cylinder by speaking the time from his watch, and his watch was right.\n\nThe office is five minutes\' walk from Raml tram station.',
        sign: 'Inspector Mahmoud Ragab' },
      { id: 't2', type: 'audio', title: 'The dictation cylinder',
        label: 'Dictaphone wax cylinder, found in the machine', meta: 'Vlachos office, Rue Fouad 12 · played back by the police',
        dur: 900,
        lines: [
          [0, 'Vlachos', 'Twenty past ten. Letter to Carver Brothers, Minet el-Bassal. Dear sirs, regarding your shipment of Giza 45…'],
          [38, 'Vlachos', '…we confirm the price of thirty-two dollars the kantar. Yours faithfully. Next letter.'],
          [52, '', '[A cigar is lit. Rain against the window.]'],
          [70, 'Vlachos', 'Letter to the officer in charge, Karmouz police station. Draft. Sir, I wish to report…'],
          [96, 'Vlachos', '…no. Stop. I will write that one by hand.'],
          [110, '', '[The machine runs on. Pages turning. A long silence.]'],
          [560, '', '[Knocking at the office door.]'],
          [566, 'Vlachos', 'It\'s open. … You again? I thought you had gone home.'],
          [575, 'Visitor', '(too quiet to make out)'],
          [590, 'Vlachos', 'No. I gave you your chance. On Monday, as I told you.'],
          [600, '', '[The office clock strikes once.]'],
          [606, 'Vlachos', 'Put that down. Put it…'],
          [612, '', '[A chair falls. A struggle. A heavy fall.]'],
          [640, '', '[Footsteps. Drawers pulled open. Paper torn.]'],
          [700, '', '[The door closes. Rain. The cylinder hisses on.]'],
          [890, '', '[End of the cylinder.]']
        ],
        note: 'The cylinder turns at a steady speed: 0:00 is the moment Mr. Vlachos spoke the time. The office clock strikes once on every half hour.' },
      { id: 't3', type: 'scene', title: 'The office',
        bg: [
          ['r', 0, 0, 160, 60, '#4a4038'], ['r', 0, 60, 160, 30, '#6a4a30'], ['l', 0, 60, 160, 60, '#2a2018', 0.6],
          ['r', 4, 14, 20, 46, '#3a2818'], ['r', 6, 16, 16, 18, '#45301e'], ['r', 6, 37, 16, 20, '#45301e'], ['c', 20, 38, 0.8, '#c8a040'],
          ['r', 112, 8, 38, 34, '#1a2a3a'], ['l', 112, 14, 150, 12, '#7a7a7a', 0.4], ['l', 131, 8, 131, 42, '#c8b89a', 1], ['l', 112, 25, 150, 25, '#c8b89a', 1],
          ['l', 116, 28, 115, 32, '#6a8aa8', 0.3], ['l', 124, 30, 123, 34, '#6a8aa8', 0.3], ['l', 138, 16, 137, 20, '#6a8aa8', 0.3], ['l', 144, 30, 143, 34, '#6a8aa8', 0.3],
          ['c', 60, 14, 6, '#e8dcc0'], ['c', 60, 14, 0.6, '#222'], ['l', 60, 14, 60, 18.8, '#222', 0.5], ['l', 60, 14, 57.6, 11.6, '#222', 0.7],
          ['r', 30, 46, 64, 6, '#5a3018'], ['r', 32, 52, 4, 18, '#4a2810'], ['r', 88, 52, 4, 18, '#4a2810'],
          ['r', 36, 38, 14, 8, '#2a2a2a'], ['e', 43, 37, 5, 2, '#a08a5a'],
          ['r', 60, 42, 18, 4, '#e8e0c8'], ['l', 69, 42, 69, 46, '#888', 0.3],
          ['e', 84, 45, 4, 1.2, '#9aa0a8'], ['l', 82, 44.4, 85, 44, '#eee', 0.6], ['l', 85, 44.6, 87, 44.2, '#6a4a2a', 0.8],
          ['p', '100,74 112,70 114,74 102,78', '#3a2010'], ['l', 104, 71, 98, 63, '#3a2010', 1.2], ['l', 110, 70, 106, 62, '#3a2010', 1.2],
          ['e', 96, 82, 8, 2.5, '#3a1010'], ['l', 70, 80, 80, 77, '#c8b070', 0.8],
          ['e', 16, 66, 8, 2, '#56483a'], ['e', 22, 70, 3, 1, '#56483a']
        ],
        spots: [
          [43, 36, 'Dictation machine', 'Still switched on when the watchman came in. The cylinder had run to its end.'],
          [75, 76, 'Letter opener', 'Brass, from the desk set. Wiped clean of prints.'],
          [69, 40, 'Ledger', 'The firm\'s ledger, open at the November accounts. The entries are in Hassan\'s neat hand. Several figures have been circled in red pencil.'],
          [84, 42, 'Ashtray', 'One of Mr. Vlachos\'s cigars, burned down, and one fresh Cleopatra cigarette, crushed out half smoked.'],
          [131, 22, 'Window', 'Shut. Below it runs Rue Fouad; Raml tram station is five minutes away on foot.'],
          [16, 63, 'Wet floor by the door', 'A puddle of rainwater where someone stood dripping, still damp at 23:15. It began to rain at about 22:10, so the visitor arrived after that.']
        ],
        note: 'Photographed by the police at 23:40. Tap a numbered marker.' },
      { id: 't4', type: 'map', title: 'The Ramleh tram line',
        water: ['M0 0 H100 V9 Q84 13 66 10 T34 11 T0 9Z'],
        roads: [[0, 16, 100, 18, 'Corniche', 'main'], [8, 30, 28, 31, '', 'rail'], [28, 31, 48, 32, '', 'rail'], [48, 32, 66, 31, '', 'rail'], [66, 31, 86, 34, '', 'rail'], [8, 30, 4, 42, '', '']],
        places: [[8, 30, 'Raml Station', 1, 'b'], [4, 42, 'Vlachos office, Rue Fouad', 1], [28, 31, 'Camp de César', 0, 'b'], [48, 32, 'Sporting', 0, 'b'], [48, 44, 'Sporting Club'], [22, 50, 'Cinema Rio'], [10, 56, 'Pastroudis café'], [66, 31, 'San Stefano', 0, 'b'], [86, 34, 'Victoria', 1, 'b'], [80, 44, 'Hassan\'s home']],
        scale: 'Raml Station to the office: 350 m, about 5 minutes on foot. Victoria terminus to Hassan\'s home: 2 minutes.',
        note: 'The dashed line is the Ramleh tram. Trams run from Raml Station east to Victoria. The timetable gives the times at each stop.' },
      { id: 't5', type: 'table', title: 'Evening tram timetable',
        caption: 'Ramleh Electric Railway: evening departures, Raml Station to Victoria (winter 1961)',
        cols: ['Leaves Raml', 'Camp de César', 'Sporting', 'San Stefano', 'Reaches Victoria'],
        rows: [['21:40', '21:52', '21:58', '22:12', '22:30'], ['22:15', '22:27', '22:33', '22:47', '23:05'], ['22:55 (last tram)', '23:07', '23:13', '23:27', '23:45']],
        note: 'Each tram has its own conductor. Tickets are sold on board and numbered in order.' },
      { id: 't6', type: 'doc', style: 'memo', title: 'Statements', by: 'p1',
        head: ['Statements taken at Attarine police station, 18 February 1961'],
        body: 'HASSAN FAWZI: "Yvonne and I locked up at half past nine. I walked about a bit, then took the 22:15 from Raml and was home by five past eleven. My mother was asleep. I have my ticket."\n\nELENI VLACHOU: "I went to the nine o\'clock film at the Rio, alone. Aristide never came to the cinema."\n\nMOURAD SHALABY: "Cards at the Sporting Club from nine until midnight, the same four of us every Friday. Ask any of them."\n\nYVONNE HADDAD: "I left with Hassan at half past nine and caught the 21:40 tram home to Camp de César. My landlady, Madame Rossi, can tell you the rest."' },
      { id: 't7', type: 'table', title: 'Conductors\' waybills', by: 'p2',
        caption: 'Ramleh Electric Railway: tickets sold on each tram, evening of 17 February 1961',
        cols: ['Tram (leaves Raml)', 'Conductor', 'First ticket sold', 'Last ticket sold'],
        rows: [['21:40', 'Sayed Omar', 'No. 4310', 'No. 4352'], ['22:15', 'Fouad Nasr', 'No. 4353', 'No. 4398'], ['22:55 (last tram)', 'Sayed Omar', 'No. 4399', 'No. 4480']],
        note: 'One roll of tickets is used through the evening, so the numbers run on from one tram to the next.' },
      { id: 't8', type: 'receipt', title: 'Hassan\'s tram ticket', by: 'ha1',
        head: ['RAMLEH ELECTRIC RAILWAY', 'Second class'], meta: ['Ticket No. 4471', 'Punched: 17 FEB 1961'],
        items: [['Raml Station to Victoria', '10 mills']], total: '10 mills', foot: 'Keep this ticket until the end of your journey.' },
      { id: 't9', type: 'table', title: 'The accountant\'s check of the ledger', by: 'p3',
        caption: 'November 1960: what clients really paid (their own receipts) against what the ledger says',
        cols: ['Date', 'Client', 'Client\'s receipt (EGP)', 'Ledger, in H. Fawzi\'s hand (EGP)'],
        rows: [['3 Nov', 'Carver Brothers', '850', '600'], ['9 Nov', 'Salvago & Co.', '1,420', '1,100'], ['16 Nov', 'Misr Spinning', '2,300', '2,300'], ['22 Nov', 'Choremi Benachi', '930', '600'], ['29 Nov', 'Bank Misr deposit', '2,000', '1,660']],
        note: 'The red circles in the ledger were made by Mr. Vlachos himself.' },
      { id: 't10', type: 'doc', title: 'A letter he never sent', by: 'p4',
        head: ['Found in the desk drawer, handwritten', 'Friday 17 February 1961'],
        body: 'To the officer in charge, Karmouz police station.\n\nSir, I wish to report a theft from my firm. For at least four months my chief clerk, Hassan Fawzi, has been writing smaller sums in our ledger than our clients paid, and keeping the difference. I showed him the figures this afternoon and offered him the chance to pay it back. He laughed.\n\nI shall bring the ledger to you myself on Monday morning.\n\nA. Vlachos' }
    ],
    puzzles: [
      { id: 'p1', title: 'When was he attacked?', need: ['t1', 't2'], kind: 'code', len: 4, ans: ['2230'],
        prompt: 'At what time was Mr. Vlachos attacked? Enter it as four digits, hours then minutes.', msg: 'Inspector Ragab sends the suspects\' statements.',
        hints: ['The cylinder starts when he says "twenty past ten", and it turns at a steady speed.', 'The clock strikes once, on the half hour, at 10:00 on the cylinder: ten minutes after 22:20.', 'The struggle follows the clock\'s single stroke by a few seconds: 22:30.'] },
      { id: 'p2', title: 'Whose alibi is alone?', need: ['t6', 't4'], kind: 'multi', opts: ['Mourad', 'Eleni', 'Yvonne', 'Hassan'], a: [1, 3],
        prompt: 'At 22:30, whose alibi does no other person confirm in the statements? Pick everyone.', msg: 'The tram company sends the conductors\' waybills.',
        hints: ['Read each statement and ask: who else could say where this person was at 22:30?', 'Mourad has three card partners. Yvonne names her landlady.', 'Eleni was at the cinema alone, and Hassan\'s mother was asleep.'] },
      { id: 'p3', title: 'Which tram?', need: ['t7', 't8'], kind: 'choice', opts: ['The 21:40', 'The 22:15', 'The 22:55, the last tram', 'It was not sold that night'], a: 2,
        prompt: 'Hassan says he took the 22:15. On which tram was his ticket really sold?', msg: 'The police take the office ledger to an accountant.',
        hints: ['The ticket punch shows only the date. The serial number tells you more.', 'Find ticket No. 4471 in the waybills.', '4471 falls between 4399 and 4480: the last tram, which left Raml at 22:55.'] },
      { id: 'p4', title: 'Put the night in order', need: ['p3', 't5', 't2'], kind: 'order',
        items: ['Hassan and Yvonne lock up the office', 'Yvonne\'s tram leaves Raml Station', 'The tram Hassan claims he took leaves Raml', 'Mr. Vlachos speaks the time into a fresh cylinder', 'A visitor knocks at the office door', 'The last tram leaves Raml, with Hassan aboard', 'The watchman finds the body'],
        prompt: 'Put the night\'s events in the order they really happened.', msg: 'In Mr. Vlachos\'s desk, the police find a letter he never sent.',
        hints: ['Times you know: 21:30, 21:40, 22:15, 22:20, 22:55, 23:10.', 'The knock comes on the cylinder at 9:20, so at 22:29.', 'The knock comes before the last tram, and the watchman comes after it.'] },
      { id: 'p5', title: 'Count the missing money', need: ['t9'], kind: 'code', len: 4, ans: ['1240'],
        prompt: 'How many Egyptian pounds did the ledger hide in November alone?',
        hints: ['For each row, take the ledger figure away from what the client really paid.', '250, 320, 0, 330 and 340.', '250 + 320 + 330 + 340 = 1,240 pounds.'] }
    ],
    questions: {
      hassan: [
        { id: 'ha1', q: 'Can you prove you were on the 22:15?', a: 'Of course. I keep my tickets until I\'m home, it\'s a habit. Here, look at the date punched on it.' },
        { id: 'ha2', q: 'Your ticket was sold on the last tram, at 22:55.', need: ['p3'], a: '…I missed the 22:15. I sat in a café. That\'s not a crime.' },
        { id: 'ha3', q: 'Vlachos was taking your ledger to the police on Monday.', need: ['p5'], a: 'My mother needs an operation. Four months of small sums: nothing to him, everything to me. I went back to beg him. He told me "Monday" as if it was nothing. The letter opener was just there on the desk.' }
      ],
      eleni: [
        { id: 'el1', q: 'Where were you at half past ten?', a: 'At the Rio, watching a very bad American film. Alone, yes. I prefer it.' },
        { id: 'el2', q: 'Can anyone say they saw you?', a: 'I left at the interval, ten past ten, it was too dreadful. I sat at Pastroudis until eleven. Stelios the waiter brings me my lemonade without asking.' }
      ],
      mourad: [
        { id: 'mo1', q: 'How was business with Aristide?', a: 'Good. But lately he was in a black mood about the books. He said someone in the office had sticky fingers, and he would deal with it himself.' },
        { id: 'mo2', q: 'Did you leave the card table at all?', a: 'For the toilet, once, around eleven. Ask Dr. Sakkas, I owe him forty pounds from that night.' }
      ],
      yvonne: [
        { id: 'yv1', q: 'You left the office together with Hassan?', a: 'We came down the stairs together, then he said he\'d left his cigarettes upstairs and went back up. I didn\'t wait for him; I had a tram to catch.' },
        { id: 'yv2', q: 'What will Madame Rossi tell us?', a: 'That I was home just before ten and we played tawla until midnight. She beat me, as always.' }
      ]
    },
    solution: {
      culprit: 'hassan', motive: 'm1', method: 'w1', evidence: ['t2', 't5', 't7', 't8', 't9'],
      motives: [{ id: 'm1', t: 'Vlachos had found his thefts and was going to the police on Monday' }, { id: 'm2', t: 'He had been refused a raise' }, { id: 'm3', t: 'Jealousy over Yvonne' }, { id: 'm4', t: 'Mourad paid him to clear the way to the whole firm' }],
      methods: [{ id: 'w1', t: 'Went back after the office closed, stabbed him at 22:30, then rode the last tram and passed its ticket off as the 22:15' }, { id: 'w2', t: 'Never left the office, and slipped out when the watchman came' }, { id: 'w3', t: 'Paid someone else to do it while he rode the 22:15' }, { id: 'w4', t: 'Poisoned his cigar before leaving at half past nine' }],
      story: 'For four months Hassan Fawzi had been writing smaller sums in the ledger than clients paid and keeping the difference. On Friday afternoon Vlachos showed him the circled figures and said he would take the ledger to the police on Monday.\n\nAt half past nine Hassan locked up with Yvonne, then went back upstairs "for his cigarettes" to plead, and was sent away. He walked in the rain, and at 22:29 knocked again. The dictation machine recorded Vlachos\'s last words, the clock\'s single stroke at 22:30, and the struggle. Hassan tore through the drawers for the letter, did not find it, and caught the last tram at 22:55.\n\nHe kept that ticket as his alibi, trusting the date punched on it. But the tickets are numbered in order, and No. 4471 was sold on the last tram, forty minutes after the one he said he took.'
    }
  });
})();
