/* Case Files case: The Cartographer's Last Map. Coordinates, four pins, a sealed railway route. */
(function () {
  window.CF.add({
    id: 'cartographer',
    title: 'The Cartographer\'s Last Map',
    diff: 'Hard', level: 3,
    era: 'Istanbul, 1890', setting: 'Map-maker\'s workshop',
    minutes: '50–60',
    blurb: 'A map-maker is killed with his own dividers, and the secret railway map he drew is burned. But he hid his proofs first, and left directions only another map-reader could follow.',
    brief: 'Thursday 13 March 1890, Galata, Istanbul. At 22:30 the apprentice Nikos Pappas found his master, the cartographer Agop Sarafian, dead in the workshop. Sarafian had spent a year surveying the route of a new railway for the Ministry of Public Works. The route was sealed: whoever knew it in advance could buy the land along it for almost nothing and sell it to the railway for a fortune.\n\nThe final survey sheet has been burned in the stove. But Sarafian was a careful man. His notebook says he hid his proofs somewhere safe, and he told nobody how to find them, except in the language of maps.',
    suspects: [
      { id: 'selim', name: 'Selim Bey', age: 47, role: 'Ministry official', desc: 'Liaison between the Ministry of Public Works and the railway survey. Elegant, patient and always polite.', look: { skin: '#d9a57a', hair: '#2a2a2a', hs: 0, coat: '#1a2a3a', acc: 'fedora' } },
      { id: 'vautrin', name: 'Émile Vautrin', age: 39, role: 'Railway engineer', desc: 'The French railway company\'s man in Istanbul. Needs the route fixed quickly to start building.', look: { skin: '#f0d0b0', hair: '#7a5a3a', hs: 2, coat: '#4a4a3a', acc: 'beard' } },
      { id: 'nikos', name: 'Nikos Pappas', age: 22, role: 'Apprentice engraver', desc: 'Has learned engraving from Sarafian for four years. Found the body.', look: { skin: '#e0b896', hair: '#1a1210', hs: 0, coat: '#5a4a3a', acc: 'cap' } },
      { id: 'anahit', name: 'Anahit Sarafian', age: 28, role: 'His daughter, map colourist', desc: 'Colours her father\'s maps by hand. Inherits the workshop and its debts.', look: { skin: '#e8c4a0', hair: '#1a1210', hs: 1, coat: '#5a2a3a', acc: 'earrings' } }
    ],
    evidence: [
      { id: 'c1', type: 'doc', title: 'Note from Komiser Nuri Efendi', stamp: 'Murder',
        head: ['Police of Beyoğlu', 'To: the investigator', 'Friday 14 March 1890, 01:00'],
        body: 'Agop Sarafian, 61, cartographer, was killed in his workshop in Galata between 21:00 and 22:00 last night. His apprentice found him at 22:30. The door was not forced.\n\nSomeone burned a large sheet of drawing paper in his stove. I believe it was the final survey of the new railway, which was to go to the Ministry on Saturday.\n\nI send you his notebook, a plan of Galata and Pera, and the little map he had pinned on the wall. I confess I do not understand the notebook. Perhaps you will.',
        sign: 'Komiser Nuri Efendi' },
      { id: 'c2', type: 'scene', title: 'The workshop',
        bg: [
          ['r', 0, 0, 160, 60, '#5a4a38'], ['r', 0, 60, 160, 30, '#7a6248'], ['l', 0, 60, 160, 60, '#3a2e22', 0.6],
          ['r', 8, 10, 30, 24, '#e8dcb8'], ['p', '8,26 20,22 30,26 38,24 38,34 8,34', '#a8c0c8'], ['l', 14, 12, 24, 22, '#8a7a5a', 0.3], ['l', 24, 12, 18, 30, '#8a7a5a', 0.3],
          ['c', 16, 16, 0.9, '#c0392b'], ['c', 30, 20, 0.9, '#c0392b'], ['c', 22, 14, 0.9, '#c0392b'], ['c', 11, 18, 0.9, '#c0392b'],
          ['r', 50, 44, 60, 4, '#6a4a2a'], ['p', '50,44 110,44 104,30 56,30', '#8a6a42'], ['r', 52, 48, 4, 22, '#4a321a'], ['r', 104, 48, 4, 22, '#4a321a'],
          ['c', 57, 31, 0.8, '#c8c8c8'], ['c', 103, 31, 0.8, '#c8c8c8'], ['c', 58, 43, 0.8, '#c8c8c8'], ['c', 102, 43, 0.8, '#c8c8c8'],
          ['r', 64, 36, 14, 6, '#2a2a3a'], ['r', 65, 37, 12, 4, '#5a2a4a'], ['r', 70, 37.2, 1.6, 3.6, '#2a2a3a'],
          ['e', 88, 38, 2.4, 1, '#f0f0f0'], ['e', 94, 38.4, 2.4, 1, '#f0f0f0'], ['e', 88, 37.4, 1.6, 0.5, '#3a2010'],
          ['r', 124, 14, 22, 46, '#2a2018'], ['c', 142, 38, 0.8, '#c8a040'],
          ['r', 6, 64, 18, 20, '#3a3a3a'], ['r', 8, 60, 14, 4, '#4a4a4a'], ['e', 15, 72, 4, 3, '#c85a20'], ['e', 15, 72, 2, 1.5, '#f0a040'],
          ['p', '62,74 86,70 96,76 72,82', '#2a2a2a'], ['c', 60, 75, 2.6, '#e0c0a0']
        ],
        spots: [
          [80, 28, 'Drafting table', 'The four corner pins are still in the board, but the great survey sheet they held is gone.'],
          [71, 34, 'Instrument case', 'Open. One slot in the velvet is empty: the long steel dividers.'],
          [91, 35, 'Two coffee cups', 'Two small cups. One drunk, one untouched. Sarafian made coffee for a visitor he knew.'],
          [23, 8, 'Little map on the wall', 'A small hand-drawn map of Galata and Pera, pinned up beside the window, with four red pins pushed into it.'],
          [15, 58, 'Stove', 'Ashes of thick drawing paper. One scrap survived, with a printed corner: "MINISTRY OF PUBLIC WORKS · RAILWAY SURVEY · FINAL".'],
          [135, 12, 'Door', 'Not forced. Nikos found it unlocked at 22:30.']
        ],
        note: 'Drawn by the police at midnight. Tap a numbered marker.' },
      { id: 'c3', type: 'map', title: 'Plan of Galata and Pera',
        water: ['M0 40 Q24 34 44 40 Q62 46 84 44 L84 64 L0 64Z', 'M84 0 L100 0 L100 64 L84 64 Q88 30 84 0Z'],
        roads: [[52, 8, 68, 34, 'Grande Rue', 'main'], [36, 38, 20, 34, '', ''], [20, 34, 16, 28, '', '']],
        places: [[30, 20, 'St. Gregory\'s church'], [16, 28, 'Sarafian workshop', 1], [20, 34, 'Galata · 7'], [46, 24, 'Pera · 1'], [68, 34, 'Tophane · 3'], [4, 18, 'Kasımpaşa · 4'], [36, 38, 'Karaköy · 5'], [72, 16, 'Cihangir · 2'], [52, 8, 'Şişhane · 6']],
        scale: 'The thin grid lines are one minute of latitude and longitude apart. The top left corner is 41°03′N, 28°56′E. Each line down is 1′ further south; each line right is 1′ further east.',
        note: 'The number after each quarter is its fire-watch district, painted on the fire towers.' },
      { id: 'c4', type: 'doc', style: 'note', title: 'Sarafian\'s notebook',
        head: ['The last pages of Agop Sarafian\'s notebook'],
        body: 'Monday 10 March. A. says land agents are buying fields around Ayazağa and Maslak. Nobody should know the line goes there. The true route is sealed in the Ministry.\n\nWednesday 12 March. I have made a fair copy of the true route and put it in my box with my notes. The box is not in the shop. It lies at 41°01′N, 28°59′E, in good hands, and it opens to my four pins, in the order I set them. Fire guards it.\n\nThursday 13 March. He came this afternoon and asked, very politely, whether I had "noticed anything". I said I would see the Minister on Saturday. He smiled. He says he will come back tonight to "talk it over".' },
      { id: 'c5', type: 'scene', title: 'The little map on the wall',
        bg: [
          ['r', 0, 0, 160, 90, '#e8dcb8'], ['r', 2, 2, 156, 86, '#efe4c4'],
          ['p', '2,62 40,54 80,62 132,60 132,88 2,88', '#b4c8cc'], ['p', '132,2 158,2 158,88 132,88 138,44', '#b4c8cc'],
          ['l', 70, 10, 100, 54, '#a08a60', 1.4], ['l', 56, 58, 30, 50, '#a08a60', 0.6], ['l', 30, 50, 24, 40, '#a08a60', 0.6],
          ['t', 22, 47, 'GALATA', 4, '#5a4a30'], ['t', 64, 34, 'PERA', 4, '#5a4a30'], ['t', 96, 50, 'TOPHANE', 4, '#5a4a30'], ['t', 4, 26, 'KASIMPAŞA', 4, '#5a4a30'], ['t', 52, 58, 'KARAKÖY', 3, '#5a4a30'], ['t', 50, 76, 'HALİÇ', 4, '#4a6a7a'], ['t', 136, 24, 'BOĞAZ', 3, '#4a6a7a'],
          ['c', 30, 44, 1.4, '#c0392b'], ['c', 104, 47, 1.4, '#c0392b'], ['c', 70, 31, 1.4, '#c0392b'], ['c', 16, 23, 1.4, '#c0392b'],
          ['t', 32, 42, '1', 3, '#8a2a1a'], ['t', 106, 45, '2', 3, '#8a2a1a'], ['t', 72, 29, '3', 3, '#8a2a1a'], ['t', 18, 21, '4', 3, '#8a2a1a'],
          ['t', 112, 84, 'A. S. 1890', 2.6, '#7a6a4a']
        ],
        spots: [
          [30, 40, 'Pin 1', 'A red pin pushed through the word GALATA, with a tiny "1" inked beside it.'],
          [104, 43, 'Pin 2', 'A red pin pushed through the word TOPHANE, with a tiny "2" beside it.'],
          [70, 27, 'Pin 3', 'A red pin pushed through the word PERA, with a tiny "3" beside it.'],
          [16, 19, 'Pin 4', 'A red pin pushed through the word KASIMPAŞA, with a tiny "4" beside it.'],
          [124, 80, 'Signature', 'Signed and dated in the corner. On the back, in Sarafian\'s hand: "Pins remember better than paper."']
        ],
        note: 'Taken down from the workshop wall. Tap a numbered marker.' },
      { id: 'c6', type: 'doc', style: 'memo', title: 'Statements', by: 'p1',
        head: ['Statements taken at the Beyoğlu police station, 14 March 1890'],
        body: 'SELIM BEY: "I have never seen the final route; it is sealed, and Sarafian was to bring it to the Ministry on Saturday. On Thursday evening I was at home in Nişantaşı from eight o\'clock. My servants will say so."\n\nÉMILE VAUTRIN: "I dined at the Cercle d\'Orient from eight until midnight. Thirty members saw me, and I lost at cards to most of them."\n\nNIKOS PAPPAS: "I left the workshop at seven. I came back at half past ten for my coat and found the master on the floor."\n\nANAHIT SARAFIAN: "I was at home in Kumkapı with my children all evening. Father had been frightened all week."' },
      { id: 'c7', type: 'map', title: 'The true route, from the box', by: 'p2',
        roads: [[10, 56, 40, 32, '', 'rail'], [40, 32, 54, 22, '', 'rail'], [54, 22, 70, 12, 'True route (sealed)', 'rail'], [70, 12, 84, 6, '', 'rail'], [10, 56, 16, 30, 'Draft route (public)', ''], [16, 30, 8, 14, '', ''], [8, 14, 30, 6, '', '']],
        places: [[10, 56, 'Galata', 0, 'b'], [30, 44, 'Kâğıthane'], [16, 30, 'Eyüp'], [40, 32, 'Ayazağa', 1], [54, 22, 'Maslak', 1], [70, 12, 'Bahçeköy', 1], [8, 14, 'Alibeyköy', 0, 'b'], [84, 6, 'Coal fields', 0, 'b']],
        scale: 'From Sarafian\'s box, kept for him by the priest of St. Gregory\'s.',
        note: 'The dotted line is the true route, sealed at the Ministry. The plain line is the draft route that the company and the newspapers have seen.' },
      { id: 'c8', type: 'table', title: 'Land registry entries', by: 'an1',
        caption: 'Copied by Anahit Sarafian from the land registry, Tuesday 11 March 1890',
        cols: ['Date', 'Village', 'Land', 'Buyer', 'Price (liras)'],
        rows: [['6 Mar', 'Ayazağa', 'Fields, 40 dönüm', 'Hüsnü & Co.', '300'], ['7 Mar', 'Kâğıthane', 'Orchard', 'Mehmet Ağa', '120'], ['8 Mar', 'Bahçeköy', 'Fields, 60 dönüm', 'Hüsnü & Co.', '420'], ['9 Mar', 'Eyüp', 'House and garden', 'Hüsnü & Co.', '200'], ['11 Mar', 'Maslak', 'Fields, 35 dönüm', 'Hüsnü & Co.', '260']],
        note: 'Hüsnü & Co., land agents, Galata. Before March they had never bought land outside the city.' },
      { id: 'c9', type: 'table', title: 'The Ministry\'s sealed-papers register', by: 'p3',
        caption: 'Ministry of Public Works: register of sealed documents, March 1890',
        cols: ['Date', 'Document', 'Signed out by', 'Returned'],
        rows: [['3 Mar', 'Railway survey, final route, sheet 1 (sealed)', 'Selim Bey', '3 Mar, 17:00'], ['7 Mar', 'Railway survey, draft route (public)', 'É. Vautrin', '7 Mar, 12:00'], ['10 Mar', 'Railway survey, final route, sheet 1 (sealed)', 'Selim Bey', '11 Mar, 09:00']],
        note: 'The final route stays sealed until it is published. Only the Minister\'s office may sign for it.' },
      { id: 'c10', type: 'doc', title: 'The papers of Hüsnü & Co.', by: 'p4',
        head: ['Seized at the offices of Hüsnü & Co., Galata', '15 March 1890'],
        body: 'Commercial register: Hüsnü & Co., land agents. Partners: Hüsnü Efendi, and Leyla Hanım, sister of Selim Bey of the Ministry of Public Works.\n\nFrom the company\'s private cash book, in Hüsnü Efendi\'s hand:\n"4 March. Paid to S. B. for sight of the sheet: 2,000 liras."\n"13 March. S. B. says the map-maker will be no trouble after tonight."' },
      { id: 'c11', type: 'doc', style: 'memo', title: 'The doctor\'s report',
        head: ['Municipal physician, Beyoğlu', 'Agop Sarafian, 61. Examined 14 March 1890'],
        body: 'Killed by a single deep stab below the left collarbone with a two-pointed steel instrument: two punctures side by side, 15 mm apart, like the points of a pair of dividers.\n\nHe was facing his attacker, standing close. Death within minutes, between 21:00 and 22:00.' }
    ],
    puzzles: [
      { id: 'p1', title: 'Follow the coordinates', need: ['c4', 'c3'], kind: 'choice', opts: ['Galata Tower', 'St. Gregory\'s church', 'The Tophane fountain', 'Kasımpaşa'], a: 1,
        prompt: 'Sarafian says his box lies at 41°01′N, 28°59′E. Where is that on the plan?', msg: 'The komiser takes everyone\'s statements.',
        hints: ['The top left corner of the plan is 41°03′N, 28°56′E, and the grid lines are 1′ apart.', '41°01′N is two lines down from the top. 28°59′E is three lines right of the left edge.', 'Two lines down and three across is St. Gregory\'s church, "in good hands": the priest keeps the box.'] },
      { id: 'p2', title: 'Open the box', need: ['c5', 'c3'], kind: 'code', len: 4, ans: ['7314'],
        prompt: 'The box "opens to my four pins, in the order I set them. Fire guards it." What is its four-digit combination?', msg: 'The priest of St. Gregory\'s brings you the box. Inside is Sarafian\'s copy of the true route.',
        hints: ['Each pin goes through the name of a quarter, and each is numbered 1 to 4.', '"Fire guards it": every quarter on the plan has a fire-watch district number.', 'Galata 7, Tophane 3, Pera 1, Kasımpaşa 4: 7314.'] },
      { id: 'p3', title: 'Who knew the route?', need: ['c7', 'c8'], kind: 'multi', opts: ['Ayazağa', 'Kâğıthane', 'Bahçeköy', 'Eyüp', 'Maslak'], a: [0, 2, 4],
        prompt: 'Which of Hüsnü & Co.\'s purchases lie on the true, sealed route? Pick all that apply.', msg: 'The Ministry opens its register of sealed papers.',
        hints: ['Only count land bought by Hüsnü & Co.', 'Compare the villages with the dotted line on Sarafian\'s copy of the route.', 'Ayazağa, Bahçeköy and Maslak are on the true route. Eyüp is on the public draft: bought to hide the others.'] },
      { id: 'p4', title: 'Catch the lie', need: ['c6', 'c9'], kind: 'spot',
        text: 'SELIM BEY: "{I have never seen the final route}; it is sealed. {Sarafian was to bring it to the Ministry on Saturday}. {On Thursday evening I was at home in Nişantaşı}."', a: 0,
        prompt: 'Which part of Selim Bey\'s statement does the Ministry\'s register prove false?', msg: 'The police raid the offices of Hüsnü & Co.',
        hints: ['Who signed for the sealed final route, and when?', 'Selim Bey signed it out on 3 March and again on 10 March.', '"I have never seen the final route" is false.'] },
      { id: 'p5', title: 'Put the scheme in order', need: ['c10', 'c8', 'c4'], kind: 'order',
        items: ['Selim Bey signs out the sealed route for the first time', 'Hüsnü & Co. pay "S. B." for sight of the sheet', 'Hüsnü & Co. buy fields in Ayazağa', 'Sarafian hides his proofs in his box', 'Selim Bey visits the workshop and asks what Sarafian has noticed', 'Nikos leaves the workshop for the night', 'Nikos finds his master dead'],
        prompt: 'Put the scheme and the murder in the order they happened.',
        hints: ['Dates you know: 3, 4, 6 and 12 March; then Thursday 13 March.', 'On 13 March: Selim Bey in the afternoon, Nikos leaves at seven, the body is found at 22:30.', 'The payment comes the day after the first signing; the land is bought before Sarafian hides his proofs.'] }
    ],
    questions: {
      selim: [
        { id: 'se1', q: 'Did you visit Sarafian on Thursday?', a: 'In the afternoon, on Ministry business, about the delivery of the survey. Not in the evening. In the evening I was at home.' },
        { id: 'se2', q: 'You signed out the sealed route twice this month.', need: ['p4'], a: 'For the Minister, naturally. It is my duty to carry papers.' },
        { id: 'se3', q: '"S. B. says the map-maker will be no trouble after tonight."', need: ['p5'], a: 'He was an honest man, and an honest man is the most expensive thing in Istanbul. I offered him a share. He offered me coffee and said he would see the Minister. The dividers were on the table. I burned the sheet and thought it was over. I did not know he had drawn it twice.' }
      ],
      vautrin: [
        { id: 'va1', q: 'Who knew the true route?', a: 'Not I! The company only receives the draft. The sealed sheet stays at the Ministry: the Minister, and his man Selim Bey.' },
        { id: 'va2', q: 'Why does the company care where the line goes?', a: 'Because every month of delay costs us. And because if someone has bought the land in advance, we must pay him ten times its value.' }
      ],
      nikos: [
        { id: 'ni1', q: 'Who came to the workshop on Thursday afternoon?', a: 'Selim Bey, about four. The master sent me out for coffee beans. When I came back the Bey was leaving and the master was as white as paper.' },
        { id: 'ni2', q: 'Why did your master pin that little map?', a: 'He always marked things with pins. "Pins remember better than paper," he used to say. On Wednesday he went out with a small box under his arm and came back without it.' }
      ],
      anahit: [
        { id: 'an1', q: 'Was your father worried about something?', a: 'About land. On Tuesday he made me copy entries from the land registry. He said, "Somebody already knows where my line goes." Here is my copy.' },
        { id: 'an2', q: 'Who gains by his death?', a: 'Me, I suppose: a workshop and its debts. Papa had no money. He had only his honesty, and look what it bought him.' }
      ]
    },
    solution: {
      culprit: 'selim', motive: 'm1', method: 'k1', evidence: ['c7', 'c8', 'c9', 'c10', 'c11'],
      motives: [{ id: 'm1', t: 'Sarafian had found out he sold the sealed railway route to land agents, and was going to tell the Minister' }, { id: 'm2', t: 'Sarafian refused to draw him a false map' }, { id: 'm3', t: 'An old family feud with the Sarafians' }, { id: 'm4', t: 'Vautrin paid him to get rid of an awkward surveyor' }],
      methods: [{ id: 'k1', t: 'Came back that night as a guest, stabbed him with his own dividers, and burned the final survey sheet' }, { id: 'k2', t: 'Poisoned the coffee he was served' }, { id: 'k3', t: 'Paid Nikos to do it' }, { id: 'k4', t: 'Tried to burn the whole workshop down' }],
      story: 'Selim Bey signed the sealed railway route out of the Ministry on 3 March and let his sister\'s land company see it for 2,000 liras. Within days Hüsnü & Co. were buying fields along the true line.\n\nSarafian noticed. On Wednesday he hid a fair copy of the route and his notes with the priest of St. Gregory\'s, and wrote the way to them in the only language he trusted: coordinates, pins and fire districts. On Thursday afternoon Selim Bey came to sound him out, and Sarafian told him he would see the Minister.\n\nThat night Selim Bey came back to "talk it over". Sarafian made coffee. When the offer was refused, Selim Bey took the steel dividers from the open case and stabbed him, then burned the survey sheet in the stove. He never looked twice at the little map on the wall, with its four red pins.'
    }
  });
})();
