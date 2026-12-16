/* Case Files case: Deep Blue. */
(function () {
  window.CF.add({
    id: 'reef',
    title: 'Deep Blue',
    diff: 'Hard', level: 3,
    era: 'Red Sea, 2021', setting: 'Research vessel',
    minutes: '50–60',
    blurb: 'An expert diver has a seizure at 40 metres on a dive he has made a hundred times. His tank says 28% oxygen. The lab says 50.',
    brief: 'Tuesday 14 September 2021, the research vessel Marjan, moored at Erg Marjan reef, 40 km off Hurghada. At 07:41 Professor Hisham Wahba, 58, leader of the coral expedition, convulsed at 40 metres and drowned. His buddy had gone up minutes earlier with a flooded camera.\n\nThe dive master is already being blamed for a bad fill. But Hisham analysed his own tank at 06:40, as he always did. The Red Sea police have asked you to work out what was really on his back, how it got there, and who wanted him dead.',
    suspects: [
      { id: 'nadia', name: 'Dr. Nadia Fawzi', age: 44, role: 'Deputy chief scientist', desc: 'Leads the coral survey. Her results on the reef\'s recovery made headlines last year and won a large European grant.', look: { skin: '#d9b08c', hair: '#2a1a10', hs: 1, coat: '#b3262e', acc: 'glasses' } },
      { id: 'omar', name: 'Omar Selim', age: 37, role: 'Dive master', desc: 'Fills and labels every tank on board. Twenty years on Red Sea boats without an accident, until today.', look: { skin: '#8d5a3a', hair: '#111', hs: 0, coat: '#1f2a3a', acc: '' } },
      { id: 'julien', name: 'Julien Roux', age: 33, role: 'Underwater photographer', desc: 'Hisham\'s dive buddy. Surfaced early when his camera flooded, leaving Hisham alone at depth.', look: { skin: '#f0d2b8', hair: '#a07a4a', hs: 3, coat: '#2f5a7a', acc: '' } },
      { id: 'yasmin', name: 'Yasmin Adel', age: 27, role: 'PhD student', desc: 'Hisham\'s student. Had a tearful argument with him on Monday night about her thesis.', look: { skin: '#c9a07a', hair: '#3a2214', hs: 2, coat: '#b3262e', acc: 'earrings' } }
    ],
    evidence: [
      { id: 'r1', type: 'doc', title: 'Police report', stamp: 'Diving death',
        head: ['Red Sea Security Directorate, Hurghada', 'Tourism and marine police', 'Tuesday 14 September 2021, 11:30'],
        body: 'Deceased: Prof. Hisham Wahba, 58, marine biologist, leader of the Erg Marjan coral expedition aboard the research vessel Marjan.\n\nAt about 07:41, during a survey dive on the reef wall, Prof. Wahba had a convulsion at a depth of about 40 metres, lost his regulator and drowned. He was brought to the surface by the second dive team at 07:52.\n\nHis scuba tank, regulator and dive computer have been taken for examination. Ten people are aboard: seven scientists and three crew. The vessel has been ordered to stay at its mooring.',
        sign: 'Maj. Ashraf Galal' },
      { id: 'r2', type: 'doc', style: 'memo', title: 'Doctor\'s report',
        head: ['Hurghada General Hospital, hyperbaric unit', 'Dr. Mona Ibrahim', 'Preliminary findings'],
        body: 'Cause of death: drowning, following an underwater convulsion.\n\nThe convulsion is typical of OXYGEN TOXICITY. This happens when a diver breathes oxygen at too high a pressure: the deeper you go, the higher the pressure of the oxygen in each breath. Above a partial pressure of about 1.6 the risk of a sudden fit is serious; most training agencies set 1.4 as the limit.\n\nProf. Wahba had no history of epilepsy and no drugs or alcohol in his blood. He was an instructor with 30 years of diving.',
        sign: 'M. Ibrahim' },
      { id: 'r3', type: 'table', title: 'Hisham\'s dive computer',
        caption: 'Download from Prof. Wahba\'s dive computer, Tuesday 14 September. Computer set to: NITROX 28%.',
        cols: ['Time', 'Depth', 'Note'],
        rows: [['07:18', '0 m', 'Dive start'], ['07:28', '18 m', 'Along the wall'], ['07:36', '30 m', ''], ['07:38', '30 m', 'Buddy (J. Roux) leaves for the surface'], ['07:40', '40.2 m', 'Deepest point. Computer shows oxygen partial pressure 1.40 (if the tank is 28%).'], ['07:41', '39.8 m', 'Breathing pattern lost. Fast ascent alarm.'], ['07:52', '0 m', 'Brought up by the second team']],
        note: 'The planned dive was to 40 metres, the deepest safe depth for nitrox 28%. Hisham planned this dive every week.' },
      { id: 'r4', type: 'doc', title: 'Laboratory test of the tank', stamp: '50.1% oxygen',
        head: ['Hurghada Dive Safety Centre', 'Test of tank recovered from Prof. Wahba', 'Tuesday 14 September 2021, 14:00'],
        body: 'Steel tank, 12 litres. Serial number stamped into the metal: 3391.\n\nLabel stuck on the tank: "No. 7 — NITROX 28% — analysed 06:40, 28.1% — H.W." (Prof. Wahba\'s handwriting, according to his colleagues.)\n\nOur analysis of the gas left in the tank: 50.1% OXYGEN.\n\nThe label is a printed sticker that peels off and can be stuck back on. We have sent it for fingerprints, front and back.',
        sign: 'Eng. Tamer Rizk' },
      { id: 'r5', type: 'doc', style: 'memo', title: 'Page from the nitrox manual',
        head: ['Nitrox Diver Manual, chapter 4', 'Maximum operating depth (MOD)'],
        body: 'Every nitrox mix has a maximum depth. Below it, the oxygen pressure is too high.\n\nMOD (in metres) = ( 1.4 ÷ oxygen fraction − 1 ) × 10\n\nThe oxygen fraction is the percentage written as a decimal: 32% = 0.32.\n\nExample: nitrox 32%. 1.4 ÷ 0.32 = 4.375. Minus 1 = 3.375. Times 10 = 33.75. Always round DOWN: MOD = 33 m.\n\nNitrox 28% gives a MOD of exactly 40 m.' },
      { id: 'r6', type: 'table', title: 'Tank fill log',
        caption: 'RV Marjan compressor log, filled by O. Selim, Monday 13 September 2021, 21:00–22:30',
        cols: ['Tank No.', 'Serial', 'Mix', 'Rack'],
        rows: [['5', '5518', 'Nitrox 28%', 'Main rack'], ['6', '5519', 'Nitrox 28%', 'Main rack'], ['7', '5520', 'Nitrox 28%', 'Main rack'], ['8', '5521', 'Nitrox 28%', 'Main rack'], ['11', '3391', 'Nitrox 50% (decompression stage)', 'Stage rack, stern'], ['12', '3392', 'Nitrox 50% (decompression stage)', 'Stage rack, stern']],
        note: 'Rich mixes like 50% are only for shallow decompression stops, never for deep dives. Each tank carries a printed label with its number and mix. Each diver must analyse and sign their own tank before diving.' },
      { id: 'r7', type: 'plan', title: 'Plan of RV Marjan',
        rooms: [[2, 2, 24, 30, 'Bridge'], [28, 2, 34, 30, 'Mess'], [64, 2, 34, 30, 'Lab'], [2, 34, 40, 28, 'Cabins'], [44, 34, 36, 28, 'Dive deck'], [82, 34, 16, 28, 'Stern']],
        items: [[56, 44, 'Main rack', 1], [90, 46, 'Stage rack', 1], [70, 58, 'Deck camera', 0], [44, 18, 'Breakfast table', 0], [30, 50, 'Compressor', 0]],
        note: 'From the mess, the cabins and the dive deck are both reached through the same corridor. The deck camera covers both tank racks.' },
      { id: 'r8', type: 'cctv', title: 'Deck camera', by: 'p1',
        scene: {
          cam: 'RV MARJAN  CAM 2  DIVE DECK', date: 'TUE 14-09-2021', start: '06:30:00', dur: 3000,
          note: 'Tuesday 06:30 to 07:20. Main rack in the middle, stage rack at the stern on the right. Everyone aboard wears the same red expedition windbreaker in the morning wind.',
          marks: [300, 600, 1330, 1440, 2100],
          bg: [
            ['r', 0, 0, 160, 50, '#7ab0d0'], ['r', 0, 42, 160, 8, '#2a6a9a'], ['r', 0, 50, 160, 30, '#d8d4c8'], ['r', 0, 80, 160, 10, '#8a8478'],
            ['l', 0, 50, 160, 50, '#555', 1], ['l', 0, 58, 160, 58, '#777', 0.6],
            ['r', 40, 52, 40, 4, '#6a5a4a'], ['r', 42, 56, 5, 22, '#e8c228'], ['r', 49, 56, 5, 22, '#e8c228'], ['r', 56, 56, 5, 22, '#e8c228'], ['r', 63, 56, 5, 22, '#e8c228'], ['r', 70, 56, 5, 22, '#e8c228'], ['t', 46, 54.8, 'MAIN RACK  5 6 7 8 9', 2, '#fff'],
            ['r', 118, 52, 22, 4, '#6a5a4a'], ['r', 122, 56, 5, 22, '#c8ccd0'], ['r', 131, 56, 5, 22, '#c8ccd0'], ['t', 119, 54.8, 'STAGE 11 12', 2, '#fff'],
            ['r', 0, 20, 14, 60, '#f2f0ea'], ['r', 3, 40, 8, 40, '#6a6e72'], ['t', 1, 18, 'TO MESS', 2.2, '#333']
          ],
          actors: [
            { c: '#1f2a3a', l: '#1f2a3a', skin: '#8d5a3a', hair: '#111', h: 0.97, p: [[290, -10, 80], [400, 170, 80]] },
            { c: '#b3262e', l: '#111', skin: '#c9a07a', hair: '#ccc', h: 1, p: [[570, 6, 80], [600, 58, 80], [840, 58, 80], [890, 6, 80]] },
            { c: '#b3262e', l: '#1f2a3a', skin: '#d9b08c', hair: '#2a1a10', h: 0.93, p: [[1315, 6, 80], [1360, 128, 80], [1400, 128, 80]] },
            { c: '#b3262e', l: '#1f2a3a', skin: '#d9b08c', hair: '#2a1a10', h: 0.93, bag: '#c8ccd0', bagS: 1.6, p: [[1400, 128, 80], [1440, 60, 80], [1460, 60, 80]] },
            { c: '#b3262e', l: '#1f2a3a', skin: '#d9b08c', hair: '#2a1a10', h: 0.93, p: [[1460, 60, 80], [1560, 60, 80], [1620, 6, 80]] },
            { c: '#111', l: '#111', skin: '#c9a07a', hair: '#ccc', h: 1, p: [[2090, 6, 80], [2130, 58, 80], [2600, 58, 80], [2700, 170, 80]] },
            { c: '#111', l: '#111', skin: '#f0d2b8', hair: '#a07a4a', h: 0.98, p: [[2110, 6, 80], [2150, 72, 80], [2620, 72, 80], [2720, 170, 80]] }
          ]
        } },
      { id: 'r9', type: 'doc', style: 'memo', title: 'Statement of the ship\'s cook', by: 'na1',
        head: ['Hamada Saeed, cook, RV Marjan', 'Taken by Maj. Galal, Tuesday 12:40'],
        body: 'Breakfast was from a quarter to seven. Everyone was in the mess except Miss Yasmin, who was sick in her cabin, and the captain on the bridge.\n\nThe professor came in at about 06:45 from the deck and ate eggs, as always.\n\nAt about ten to seven Dr. Nadia got up and said she had forgotten her sunscreen. She came back about seven or eight minutes later, a bit out of breath, and her hands were wet. Nobody else left the table until Omar went up to the bridge at seven.' },
      { id: 'r10', type: 'prints', title: 'Prints on the tank label', by: 'p3',
        found: { seed: 588, type: 'loop', rot: 9, label: 'Clear print on the STICKY side of the "No. 7" label from the recovered tank (serial 3391)' },
        refs: [{ name: 'Nadia Fawzi', seed: 588, type: 'loop' }, { name: 'Omar Selim', seed: 214, type: 'whorl' }, { name: 'Julien Roux', seed: 66, type: 'arch' }, { name: 'Yasmin Adel', seed: 349, type: 'loop' }, { name: 'Hisham Wahba', seed: 801, type: 'whorl' }],
        note: 'A print can only get onto the sticky side of a label while the label is off the tank. The front carries Omar\'s and Hisham\'s prints, as expected.' },
      { id: 'r11', type: 'doc', style: 'post', title: 'Draft email on Hisham\'s laptop', by: 'p4',
        head: ['Draft, not sent. Saved Monday 13 September, 23:12', 'To: Research Integrity Office, European Ocean Fund, Brussels'],
        body: 'Dear colleagues,\n\nI must report a serious concern about the coral survey led by my deputy, Dr. Nadia Fawzi, which supports her grant of €850,000.\n\nIn her published data, her transects on the north wall count 2,340 living coral colonies. Our photographer has photographed every one of the same transects, metre by metre. His photographs show 1,170 colonies.\n\nI confronted her this evening. She asked me to wait. I will not. I will call you after tomorrow\'s dive and send the photographs.\n\nH. Wahba' },
      { id: 'r12', type: 'table', title: 'Julien\'s photo count', by: 'ju2',
        caption: 'Colonies counted in J. Roux\'s photographs of Dr. Fawzi\'s north wall transects, August 2021',
        cols: ['Transect', 'Nadia\'s data', 'Photos'],
        rows: [['N1', '610', '305'], ['N2', '480', '240'], ['N3', '720', '360'], ['N4', '530', '265'], ['Total', '2,340', '1,170']],
        note: 'Every one of Nadia\'s numbers is exactly double the count in the photographs.' }
    ],
    puzzles: [
      { id: 'p1', title: 'How deep was safe?', need: ['r4', 'r5'], kind: 'code', len: 2, ans: ['18'],
        prompt: 'What is the maximum safe depth, in metres, for the gas that was actually in Hisham\'s tank?', msg: 'At 40 m that gas was a death sentence. The police ask for the deck camera that covers the tank racks.',
        hints: ['The lab found 50.1% oxygen, so use 0.50 in the formula.', 'MOD = (1.4 ÷ 0.50 − 1) × 10.', '1.4 ÷ 0.5 = 2.8. Minus 1 = 1.8. Times 10 = 18 m. Hisham went to 40 m.'] },
      { id: 'p2', title: 'Which tank was on his back?', need: ['r4', 'r6'], kind: 'choice', opts: ['Tank 7, badly filled by Omar', 'Tank 11, the 50% stage tank, wearing tank 7\'s label', 'Tank 12, the second stage tank', 'Tank 8, picked up by mistake'], a: 1,
        prompt: 'The recovered tank wears the label "No. 7". Which tank is it really?',
        hints: ['Labels can be peeled off. Numbers stamped into the metal cannot.', 'The recovered tank\'s serial is 3391. Find it in the fill log.', 'Serial 3391 is tank 11, a 50% decompression tank from the stage rack. Someone moved the "No. 7" label onto it after Hisham analysed tank 7.'] },
      { id: 'p3', title: 'On the deck at breakfast', need: ['r8'], kind: 'choice', opts: ['06:35', '06:40', '06:52', '07:05'], a: 2,
        prompt: 'Hisham analyses tank 7 at 06:40 and goes to breakfast. When does someone take a tank from the stage rack to the main rack?', msg: 'The tank label goes to the fingerprint lab.',
        hints: ['Watch the stage rack on the right after Hisham leaves.', 'A figure in a red windbreaker comes out of the mess door and goes to the stern.', 'At 06:52 the figure takes a silver tank from the stage rack, carries it to the main rack and works there until about 06:56.'] },
      { id: 'p4', title: 'The sticky side', need: ['r10'], kind: 'choice', opts: ['Nadia Fawzi', 'Omar Selim', 'Julien Roux', 'Yasmin Adel', 'Hisham Wahba'], a: 0,
        prompt: 'Whose print is on the sticky side of the label?', msg: 'The police open Hisham\'s laptop. There is an unsent email.',
        hints: ['The found print is a loop.', 'Nadia and Yasmin both have loops. Compare where the ridges turn back.', 'It is Nadia Fawzi\'s print.'] },
      { id: 'p5', title: 'The invented reef', need: ['r11', 'r12'], kind: 'code', len: 4, ans: ['1170'],
        prompt: 'How many coral colonies did Nadia\'s data invent on the north wall?',
        hints: ['Compare Nadia\'s total with the total in the photographs.', '2,340 in her data, 1,170 in the photographs.', '2,340 − 1,170 = 1,170 colonies that do not exist.'] }
    ],
    questions: {
      nadia: [
        { id: 'na1', q: 'Where were you between 06:45 and 07:05?', a: 'At breakfast with everyone. Ask the cook. I didn\'t leave the table.' },
        { id: 'na2', q: 'The cook says you left at ten to seven and came back with wet hands.', need: ['r9'], a: 'Oh, the sunscreen. I went to my cabin for it. My hands were wet because I washed them. Is that a crime now?' },
        { id: 'na3', q: 'Hisham was about to report your coral data to Brussels.', need: ['r11'], a: 'Hisham didn\'t understand my method. You can\'t count colonies from photographs; half of them are hidden under overhangs. I would have explained it to the fund.' },
        { id: 'na4', q: 'Your print is on the sticky side of the No. 7 label.', need: ['p4'], a: 'Twenty years I have dived these reefs and watched them die. The world needed one good story, and so did I. He was going to destroy me with one phone call after the dive. So I made sure there was no "after the dive". He taught me himself how deep is too deep.' }
      ],
      omar: [
        { id: 'om1', q: 'How did you fill the tanks?', a: 'Monday night, all logged. Tanks 1 to 10 nitrox 28% for the survey, 11 and 12 nitrox 50% for the deep team\'s decompression stops. 50% tanks go on the stage rack at the stern, far from the main rack, exactly so nobody mixes them up.' },
        { id: 'om2', q: 'Could Hisham have dived without checking his tank?', a: 'Never. He was the strictest diver I know. He analysed number 7 every morning, signed the label and switched on his computer at 28%. Somebody changed the tank after he checked it.' },
        { id: 'om3', q: 'Who knew which tank Hisham used?', a: 'Everyone. He always dived number 7. He said it was lucky.' },
        { id: 'om4', q: 'How are the labels fixed?', a: 'Printed stickers. They peel off clean and stick again. I asked the university for proper tags that need cutting. No money, they said.' }
      ],
      julien: [
        { id: 'ju1', q: 'Why did you leave Hisham alone at depth?', a: 'My camera housing flooded at 30 metres. I signalled; he waved me up and pointed down the wall. He was the boss and he\'d done that dive a hundred times. I will never forgive myself.' },
        { id: 'ju2', q: 'Did Hisham ask you to do anything unusual recently?', a: 'Yes. Last month he had me photograph every metre of Nadia\'s north wall transects, then count the colonies in my photos. He said it was "for the archive". Here is my count.' },
        { id: 'ju3', q: 'How did Hisham seem on Monday night?', a: 'Angry, which wasn\'t like him. He and Nadia were shouting in the lab. Afterwards he said to me, "After tomorrow\'s dive I make a phone call to Brussels, and that will be the end of it."' }
      ],
      yasmin: [
        { id: 'ya1', q: 'You argued with Hisham on Monday.', a: 'He refused to sign off my third chapter; he said my statistics were lazy. I cried. He was hard but he was usually right. I would never, ever hurt him.' },
        { id: 'ya2', q: 'Where were you this morning?', a: 'Seasick in my cabin from six until after the accident. The medic gave me two tablets at half past six. I didn\'t leave my bunk.' },
        { id: 'ya3', q: 'Did anyone ask you about the dive?', a: 'Strange thing: on Monday night Nadia asked me whether the professor always used the same tank. I said yes, number 7. She said, "Superstitious old man," and laughed.' }
      ]
    },
    solution: {
      culprit: 'nadia', motive: 'm1', method: 'w1', evidence: ['r10', 'r4', 'r6', 'r9', 'r11'],
      motives: [{ id: 'm1', t: 'He was about to report that her famous coral data was faked, which would end her career and her €850,000 grant' }, { id: 'm2', t: 'To become expedition leader' }, { id: 'm3', t: 'Revenge for her student\'s thesis' }, { id: 'm4', t: 'An old love affair' }],
      methods: [{ id: 'w1', t: 'After he analysed tank 7, she moved its label onto a 50% oxygen stage tank and put it in tank 7\'s place, so that at 40 metres the oxygen would cause a fit' }, { id: 'w2', t: 'Turned off his air at the surface' }, { id: 'w3', t: 'Told Omar to fill tank 7 with the wrong gas' }, { id: 'w4', t: 'Damaged Julien\'s camera so Hisham would dive alone' }],
      story: 'Dr. Nadia Fawzi had doubled her coral counts: 2,340 colonies in her data, 1,170 in the photographs. Hisham found out and wrote to the European fund on Monday night, promising to call after Tuesday\'s dive.\n\nShe knew he always dived tank 7, and that he analysed it at 06:40 and then went to breakfast. At 06:50 she left the mess "for sunscreen", took tank 11, a 50% decompression tank, from the stage rack, peeled the signed "No. 7" label off tank 7, stuck it on tank 11 and put tank 11 in its place. Her print stayed on the sticky side.\n\nNitrox 50% is safe only to 18 metres. At 40 metres the oxygen pressure was 2.5, far past the 1.6 danger line, and Hisham had a fit, alone after Julien\'s camera flooded. The serial number stamped into the steel, the deck camera at 06:52, the cook\'s statement and the print on the label show what happened.'
    }
  });
})();
