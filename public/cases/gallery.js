/* Case Files case: The Gallery Swap. */
(function () {
  window.CF.add({
    id: 'gallery',
    title: 'The Gallery Swap',
    diff: 'Easy', level: 1,
    era: 'Alexandria, 2024', setting: 'Modern city',
    minutes: '30–40',
    blurb: 'A famous painting is still on the wall, but an expert says it is a fake. When was the real one taken, and by whom?',
    brief: 'Monday 18 March 2024, Corniche Gallery of Modern Art, Alexandria. A visiting expert stops in front of "Fishermen at Anfushi" (1958), the gallery\'s most valuable painting, and says it is a fake.\n\nNo alarm went off. No window was broken. The painting has hung in Hall A all weekend. Read the file, open the studio cabinet, watch the staff-door footage and question four people. Then name the thief, why they did it and how.',
    suspects: [
      { id: 'mona', name: 'Mona Ashour', age: 34, role: 'Conservator (painting restorer)', desc: 'Cleans and repairs the gallery\'s paintings. Trained in Florence. Had "Fishermen" in her studio on Thursday.', look: { skin: '#d9a57a', hair: '#2a1a14', hs: 2, coat: '#2f5d62', acc: 'earrings' } },
      { id: 'tarek', name: 'Tarek Wahby', age: 52, role: 'Night guard', desc: 'Twenty years on the night shift. Starts at 18:30 and walks the halls every hour.', look: { skin: '#a8714a', hair: '#444', hs: 3, coat: '#33415c', acc: 'cap mustache' } },
      { id: 'dina', name: 'Dina Kamal', age: 29, role: 'Registrar', desc: 'Keeps the records of where every work is and signs off every move. Feels overworked and unthanked.', look: { skin: '#e0b48e', hair: '#4a2a18', hs: 1, coat: '#6a3d6d', acc: 'glasses' } },
      { id: 'sherif', name: 'Sherif Lotfy', age: 47, role: 'Private art collector', desc: 'Wealthy, charming, and has tried to buy "Fishermen at Anfushi" for years. Visited the gallery on Saturday.', look: { skin: '#c9a07a', hair: '#222', hs: 0, coat: '#5a5a5a', acc: 'tie' } }
    ],
    evidence: [
      { id: 'g1', type: 'doc', title: 'Police report', stamp: 'Art theft',
        head: ['Alexandria Police, Tourism and Antiquities Unit', 'Report no. 2024/ALX/0388', 'Monday 18 March 2024, 11:20'],
        body: 'Complainant: Hoda Rizk, director, Corniche Gallery of Modern Art.\n\nAt 10:05 today, Dr. Samir Habib, a visiting expert, examined "Fishermen at Anfushi" by Hamed Sabry (oil on linen, 60 × 80 cm, insured for EGP 9 million) and declared it a modern copy.\n\nThe gallery is closed on Fridays. The alarm log shows no entry from Thursday 18:30 to Saturday 09:45 apart from the night guard\'s rounds. Nothing is damaged.\n\nThe painting was in the conservation studio on Thursday for cleaning. Works under treatment are locked in a steel cabinet in the studio. The registrar says the cabinet\'s 4-digit code was set to the painting\'s catalogue number for the week.\n\nAction: open the cabinet, collect the move records and the staff-door camera, question staff and recent visitors.',
        sign: 'Capt. Rania Fouad' },
      { id: 'g2', type: 'doc', style: 'memo', title: 'Condition report, 2019',
        head: ['Corniche Gallery, registrar\'s archive', 'Condition report: catalogue no. ALX-0417', 'Checked 9 May 2019 by D. Kamal and M. Ashour'],
        body: 'Work: "Fishermen at Anfushi", Hamed Sabry, 1958. Oil on linen, 60 × 80 cm.\n\nFront: signed "H. Sabry 58" in red, lower right. Small tear in the top left corner, repaired in 1987 with a linen patch on the back; the repair shows as a faint line under raking light.\n\nBack: gallery label "ALX-0417" in black ink; the Sabry family\'s red wax seal in the centre of the stretcher.\n\nCondition: stable. Clean the surface every five years.' },
      { id: 'g3', type: 'doc', title: 'Expert\'s examination, Monday', stamp: 'Not genuine',
        head: ['Dr. Samir Habib, Cairo University, Faculty of Fine Arts', 'Examination of the painting on the wall of Hall A', 'Monday 18 March 2024'],
        body: 'Under ultraviolet light the whole surface glows evenly, as fresh varnish does. The varnish is less than a week old and still slightly soft at the edges.\n\nThe signature is correct: "H. Sabry 58", red, lower right. But the 1987 repair in the top left corner is not there, the wax seal on the back is missing, and the label reads "ALX-0471", not 0417.\n\nThe white paint is titanium white of a modern brand. Sabry used lead white all his life.\n\nConclusion: a skilled copy, painted in the last few weeks by someone who had the original in front of them, and hung while its varnish was still wet.',
        sign: 'S. Habib' },
      { id: 'g4', type: 'table', title: 'Move record for ALX-0417',
        caption: 'Registrar\'s move record: "Fishermen at Anfushi", March 2024',
        cols: ['Date and time', 'Move', 'Moved by', 'Checked by'],
        rows: [['Thu 14 Mar 09:10', 'Hall A wall to conservation studio', 'M. Ashour, T. Wahby', 'D. Kamal'], ['Thu 14 Mar 09:15', 'Locked in studio cabinet between sessions', 'M. Ashour', '—'], ['Thu 14 Mar 17:40', 'Studio to Hall A wall', 'M. Ashour (alone)', 'D. Kamal: "Not inspected. Varnish wet, do not touch."'], ['Mon 18 Mar 10:30', 'Hall A wall to storeroom (evidence)', 'Police', 'D. Kamal']],
        note: 'Gallery rule: every work coming back from treatment is checked against its condition report before it goes back on the wall.' },
      { id: 'g5', type: 'cctv', title: 'Staff entrance camera (CAM 3)', by: 'p2',
        scene: {
          cam: 'CAM 3  STAFF ENTRANCE', date: 'THU 14-03-2024', start: '17:30:00', dur: 5400,
          note: 'Thursday 14 March, 17:30 to 19:00. After the gallery closes at 18:00, this is the only door staff can use.',
          marks: [1320, 2100, 3600, 4620],
          bg: [
            ['r', 0, 0, 160, 80, '#5a5148'], ['r', 0, 80, 160, 10, '#2f2a26'],
            ['r', 70, 36, 20, 44, '#2b2622'], ['r', 72, 38, 16, 42, '#7c6a55'], ['r', 70, 30, 20, 5, '#d8cfb8'], ['t', 71.4, 33.6, 'STAFF ENTRANCE', 2.1, '#2b2622'],
            ['c', 80, 26, 1.8, '#f3e7b8'], ['r', 90.6, 56, 2, 3, '#9ab'],
            ['r', 8, 62, 16, 18, '#7a5a3a'], ['r', 11, 50, 12, 12, '#8a6a46'], ['t', 10.4, 72, 'FRAGILE', 2.4, '#e9dcc0'],
            ['r', 118, 22, 28, 20, '#3e4650'], ['l', 132, 22, 132, 42, '#2b3036', 0.6], ['l', 118, 32, 146, 32, '#2b3036', 0.6]
          ],
          actors: [
            { c: '#6a3d6d', l: '#2a2230', sh: '#111', skin: '#e0b48e', hair: '#4a2a18', h: 0.95, bag: '#c9a24a', bagS: 0.9, p: [[1320, 80, 80], [1328, 84, 80], [1380, 175, 80]] },
            { c: '#2f5d62', l: '#1d2629', sh: '#111', skin: '#d9a57a', hair: '#2a1a14', h: 0.97, bag: '#141414', bagS: 2.7, p: [[2100, 80, 80], [2110, 78, 80], [2170, -18, 80]] },
            { c: '#33415c', l: '#1f2633', sh: '#111', hat: 'cap', hatc: '#1f2a40', skin: '#a8714a', h: 1.03, p: [[3555, -12, 80], [3600, 80, 80], [3606, 80, 80]] },
            { c: '#c94a2a', l: '#2a2a2a', sh: '#111', hat: 'cap', hatc: '#c94a2a', skin: '#8d5a3a', h: 1, bag: '#b8894a', bagS: 1.4, p: [[4580, 175, 80], [4620, 93, 80], [4650, 93, 80]] },
            { c: '#c94a2a', l: '#2a2a2a', sh: '#111', hat: 'cap', hatc: '#c94a2a', skin: '#8d5a3a', h: 1, p: [[4650, 93, 80], [4700, 175, 80]] }
          ]
        } },
      { id: 'g6', type: 'receipt', title: 'Art shop receipt from the cabinet', by: 'p1',
        head: ['ATELIER RAMLA', 'Art supplies, Raml Station', 'Est. 1962'],
        meta: ['Sat 02/03/2024   16:12', 'Till 2'],
        items: [['Linen canvas, stretched, 60 × 80 cm', '1,450.00'], ['Titanium white 200 ml', '380.00'], ['Ultramarine blue', '260.00'], ['Cadmium red', '310.00'], ['Fast-dry gloss varnish', '220.00']],
        total: 'EGP 2,620.00', foot: 'Paid in cash. Atelier Pass: M. ASHOUR (26 points)' },
      { id: 'g7', type: 'phone', title: 'Mona\'s text messages', by: 'p4',
        owner: 'Mona Ashour (released under warrant)', contact: 'S. L.',
        msgs: [['Tue 12 Mar 21:10', 'them', 'Is Thursday still on?'], ['Tue 12 Mar 21:14', 'me', 'Yes. Cleaning booked from 9. Nobody inspects wet varnish.'], ['Thu 14 Mar 18:20', 'me', 'It\'s in my car. Same place, 21:00.'], ['Thu 14 Mar 18:22', 'them', 'Half tonight as agreed, 1.5 million. The rest when it\'s on my wall.'], ['Sat 16 Mar 12:02', 'them', 'Came to see your work in Hall A today. Even I couldn\'t tell. Bravo.'], ['Mon 18 Mar 11:48', 'me', 'An expert is here. Delete everything.']] },
      { id: 'g8', type: 'prints', title: 'Lab: print in the fake\'s varnish', by: 'p3',
        found: { seed: 318, type: 'whorl', rot: 10, label: 'Print pressed into the still-soft varnish on the left edge of the fake' },
        refs: [{ name: 'Mona Ashour', seed: 318, type: 'whorl' }, { name: 'Tarek Wahby', seed: 57, type: 'arch' }, { name: 'Dina Kamal', seed: 144, type: 'whorl' }, { name: 'Sherif Lotfy', seed: 702, type: 'loop' }, { name: 'Hoda Rizk', seed: 66, type: 'arch' }],
        note: 'This varnish stays soft for about five days, so the print was made after the fake was varnished. The frame itself is the gallery\'s original frame.' },
      { id: 'g9', type: 'news', title: 'Arts paper, November 2023',
        paper: 'Alexandria Arts Weekly', date: 'Thursday 9 November 2023',
        headline: 'Gallery says no to collector\'s EGP 7 million offer',
        sub: '"Fishermen at Anfushi belongs to the people of Alexandria," says director',
        body: 'Collector Sherif Lotfy has had his second offer for Hamed Sabry\'s "Fishermen at Anfushi" turned down. "I have loved that painting since I was a boy," Lotfy said. "I am a patient man."\n\nDirector Hoda Rizk was firm: the painting will never be sold. She praised the gallery\'s conservator, Mona Ashour, "who learned her craft making copies of the Old Masters in Florence and keeps our Sabry in perfect health."\n\nThe painting was last cleaned in 2019 and is due for a light cleaning next spring.',
        side: { headline: 'Raml art shop turns 60', body: 'Atelier Ramla, where three generations of Alexandrian painters have bought their canvas, celebrates sixty years with a members\' card: "Atelier Pass".' } },
      { id: 'g10', type: 'plan', title: 'Gallery floor plan',
        rooms: [[2, 2, 50, 36, 'Hall A'], [2, 40, 50, 22, 'Hall B (front doors)'], [54, 2, 24, 26, 'Conservation studio'], [80, 2, 18, 26, 'Registrar'], [54, 30, 44, 12, 'Staff corridor'], [54, 44, 44, 18, 'Loading bay']],
        items: [[12, 14, 'Fishermen at Anfushi', 1], [58, 10, 'Steel cabinet', 1], [86, 54, 'Staff door, CAM 3', 0], [62, 58, 'Back gate (locked)', 0]],
        note: 'Visitors use the front doors in Hall B. Staff use the staff door, which has the only camera that records at night.' },
      { id: 'g11', type: 'doc', style: 'post', title: 'Dina\'s photo from the opening', by: 'di3',
        head: ['@dina.k.registrar', 'Thursday 15 February 2024'],
        body: '[Photo: Mona Ashour and collector Sherif Lotfy deep in conversation in front of "Fishermen at Anfushi". He is holding her arm and laughing.]\n\nSpring opening night! Our conservator charming the collectors again. Some people get all the attention.' }
    ],
    puzzles: [
      { id: 'p1', title: 'Open the studio cabinet', need: ['g1', 'g2'], kind: 'code', len: 4, ans: ['0417'],
        prompt: 'The steel cabinet in the conservation studio has a 4-digit lock. What is the code?', msg: 'Inside: an offcut of new linen canvas and a crumpled receipt.',
        hints: ['The police report says how the cabinet code was chosen.', 'Find the painting\'s catalogue number in the 2019 condition report.', 'ALX-0417, so the code is 0417. (The fake\'s label says 0471: a trap.)'] },
      { id: 'p2', title: 'When was it swapped?', need: ['g3', 'g4'], kind: 'choice', opts: ['Thursday night, after the guard came on', 'Thursday, while it was in the studio', 'Saturday, during opening hours', 'Monday morning, before the expert came'], a: 1,
        prompt: 'The expert says the copy was hung while its varnish was still wet. When did the real painting leave the wall for good?', msg: 'Security sends the staff-door footage from Thursday.',
        hints: ['When was the painting last off the wall before Monday?', 'The move record shows it came back from the studio on Thursday at 17:40, and nobody checked it.', 'It came back as the copy. The swap happened in the studio on Thursday.'] },
      { id: 'p3', title: 'Who carried it out?', need: ['g5'], kind: 'choice', opts: ['17:52', '18:05', '18:30', '18:47'], a: 1,
        prompt: 'Watch the staff door. At what time does someone leave with something big enough to hold a 60 × 80 cm painting?', msg: 'The lab sends its fingerprint results.',
        hints: ['Ignore people arriving. Look at who goes out.', 'Compare the size of what each person carries.', 'At 18:05 the woman in the teal coat leaves with a big black flat case.'] },
      { id: 'p4', title: 'Match the print in the varnish', need: ['g8'], kind: 'choice', opts: ['Mona Ashour', 'Tarek Wahby', 'Dina Kamal', 'Sherif Lotfy', 'Hoda Rizk'], a: 0,
        prompt: 'Whose print is pressed into the fake\'s varnish?', msg: 'A judge allows the police to read Mona\'s phone.',
        hints: ['The found print is a whorl: circles in the middle.', 'Only Mona and Dina have whorls. Compare where the rings break.', 'It is Mona Ashour\'s print.'] },
      { id: 'p5', title: 'Where is the real painting?', need: ['g7'], kind: 'choice', opts: ['In Mona\'s flat', 'With the collector "S. L."', 'Hidden in the gallery storeroom', 'Already sold abroad'], a: 1,
        prompt: 'Read Mona\'s messages. Where is "Fishermen at Anfushi" now?',
        hints: ['Who was the car meeting with at 21:00?', '"The rest when it\'s on my wall." Who wanted it on his wall?', 'S. L. is Sherif Lotfy. The painting is with him.'] }
    ],
    questions: {
      mona: [
        { id: 'mo1', q: 'What did you do to the painting on Thursday?', a: 'A light surface clean, then a fresh coat of varnish. I hung it back myself at twenty to six. It was a long, careful day.' },
        { id: 'mo2', q: 'Why did nobody check it when it came back?', need: ['g4'], a: 'The varnish was wet. If anyone had touched it they\'d have ruined my work. I told Dina to check it next week.' },
        { id: 'mo3', q: 'You left at 18:05 with a large black case.', need: ['g5'], a: 'My drawing portfolio. I take it home every night. Every artist has one.' },
        { id: 'mo4', q: 'You trained as a copyist in Florence?', need: ['g9'], a: 'Years ago. Copying is how restorers learn to see. That proves nothing.' },
        { id: 'mo5', q: 'Your fingerprint is pressed into the fake\'s fresh varnish.', need: ['p4'], a: 'I varnished the painting, of course my… No. I\'m not saying anything else without a lawyer.' }
      ],
      tarek: [
        { id: 'ta1', q: 'Walk us through Thursday night.', a: 'I came on at half past six, like always. Rounds every hour. Hall A, Hall B, the studio corridor. Not a sound until morning.' },
        { id: 'ta2', q: 'Did you help move the painting on Thursday?', a: 'In the morning, yes, Mona and I carried it to the studio. In the evening she said she\'d hang it back alone. Strange. It\'s heavy, that frame.' },
        { id: 'ta3', q: 'We hear you owe money to a betting shop.', need: ['ta1'], a: 'Twelve thousand pounds. My business. And how would I carry a painting past my own camera? Watch it: I come in and I don\'t go out.' }
      ],
      dina: [
        { id: 'di1', q: 'Who knew the studio cabinet code?', a: 'Mona and me. It was the painting\'s catalogue number this week. Mona asked for that, she said it was easy to remember.' },
        { id: 'di2', q: 'The rule says every work is checked when it comes back. Why not this one?', need: ['g4'], a: 'Mona put a rope in front of it and said the varnish was wet. She was very firm about it. I wrote it down, I didn\'t hide anything.' },
        { id: 'di3', q: 'Has anyone shown special interest in "Fishermen"?', a: 'Sherif Lotfy, always. And he\'s friendly with Mona. Very friendly. Look at this photo from the opening.' }
      ],
      sherif: [
        { id: 'sh1', q: 'Why were you at the gallery on Saturday?', a: 'I visit "Fishermen" every month. Is it a crime to love a painting?' },
        { id: 'sh2', q: 'You tried to buy it twice.', need: ['g9'], a: 'And they said no twice. I\'m a collector, not a burglar.' },
        { id: 'sh3', q: 'How well do you know Mona Ashour?', need: ['g11'], a: 'She has restored a few pieces for me. A professional acquaintance, nothing more.' }
      ]
    },
    solution: {
      culprit: 'mona', motive: 'm1', method: 'w1', evidence: ['g8', 'g7', 'g5', 'g6', 'g4'],
      motives: [{ id: 'm1', t: 'A collector paid her EGP 3 million to deliver the original' }, { id: 'm2', t: 'To pay off gambling debts' }, { id: 'm3', t: 'Revenge for being overlooked at work' }, { id: 'm4', t: 'To prove she could paint as well as the master' }],
      methods: [{ id: 'w1', t: 'Painted a copy, swapped it in her studio and carried the original out in her portfolio case' }, { id: 'w2', t: 'Let a thief in through the back gate during the night' }, { id: 'w3', t: 'Switched the paintings during Saturday opening hours' }, { id: 'w4', t: 'Took it from the storeroom with the registrar\'s keys' }],
      story: 'Mona Ashour agreed to sell the original to collector Sherif Lotfy for EGP 3 million. On 2 March she bought a 60 × 80 cm linen canvas and modern paints and painted a copy at home, working from photos she had taken of the original.\n\nOn Thursday she booked the painting into her studio for "cleaning", swapped it for the copy, and coated the copy in fresh varnish so that nobody would dare touch it. She hung the fake herself at 17:40 and walked out of the staff door at 18:05 with the original in her black portfolio case. That night she handed it to Lotfy. Her fingerprint in the soft varnish, the receipt in her cabinet and her messages close the case.'
    }
  });
})();
