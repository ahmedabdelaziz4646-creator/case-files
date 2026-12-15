/* Case Files case: Lights Out at Studio Nile. */
(function () {
  const { sway } = window.CF;
  window.CF.add({
    id: 'studio',
    title: 'Lights Out at Studio Nile',
    diff: 'Medium', level: 2,
    era: 'Cairo, 1962', setting: 'Film studio',
    minutes: '40–55',
    blurb: 'In the middle of a song, a 40-kilo stage lamp falls on the brightest young star in Egyptian cinema. The film camera was rolling. So was someone\'s plan.',
    brief: 'Thursday 14 June 1962, Studio Nile, Giza. During take 7 of the big song in "Moonlight over Zamalek", lamp No. 4 fell six metres from the lighting rig onto the stage. The star, Samia Nour, jumped back at the last moment. Her arm is broken; she was very lucky.\n\nThe studio calls it an accident. Inspector Hanafi does not: somebody removed the lamp\'s safety bolt. A behind-the-scenes camera was filming from the back of the stage with the wall clock in shot. Watch the reel, check every alibi, and find out who dropped the lamp, why, and how.',
    suspects: [
      { id: 'adel', name: 'Adel Fawzy', age: 52, role: 'Leading man', desc: 'The matinee idol of the 1940s, now playing Samia\'s father. Charming on screen, bitter off it. Says he was in the make-up chair when the lamp fell.', look: { skin: '#c9a07a', hair: '#8a8a8a', hs: 3, coat: '#f0ece0', acc: 'tie mustache' } },
      { id: 'mounir', name: 'Mounir Saleh', age: 39, role: 'Chief electrician', desc: 'Runs the lighting rig. Checked every lamp before lunch. His prints are on half the clamps in the studio.', look: { skin: '#a8754a', hair: '#222', hs: 0, coat: '#4a5a7a', acc: '' } },
      { id: 'hoda', name: 'Hoda Kamel', age: 27, role: 'Understudy', desc: 'Samia\'s understudy, and a fine singer herself. With Samia\'s arm in plaster, the role may now be hers.', look: { skin: '#e0b896', hair: '#3a2214', hs: 1, coat: '#2f7a4a', acc: 'earrings' } },
      { id: 'fathi', name: 'Fathi Selim', age: 48, role: 'Director and producer', desc: 'Runs Studio Nile like a ship. Famous for shouting, deadlines and clocks.', look: { skin: '#d9b08c', hair: '#3a2a1a', hs: 2, coat: '#6a5a3a', acc: 'glasses' } }
    ],
    evidence: [
      { id: 's1', type: 'doc', title: 'Police report', stamp: 'Attempted murder',
        head: ['Giza Police, Haram district', 'Inspector Mahmoud Hanafi', 'Thursday 14 June 1962, 17:10'],
        body: 'At Studio Nile, Stage 2, during filming, a stage lamp (No. 4, weight 40 kg) fell from the lighting rig six metres onto the stage. Miss Samia Nour, 23, was standing on her mark directly below it. She jumped back; the lamp struck her left arm. Broken arm, bruises. Taken to the Anglo-American Hospital.\n\nThe clamp holding lamp 4 was found OPEN on the stage. Its safety bolt, which makes it impossible for the clamp to open, is missing. A length of thin fishing line is tied to the clamp\'s handle.\n\nThe studio manager insists this was an accident. I do not agree.',
        sign: 'Insp. M. Hanafi' },
      { id: 's2', type: 'doc', style: 'memo', title: 'Safety engineer\'s report',
        head: ['Egyptian Cinema Company, safety office', 'Lamp 4 clamp, Stage 2'],
        body: 'A rig clamp cannot open by itself. With the safety bolt in, it cannot open at all. With the bolt out, the handle must still be turned half a turn, which takes a firm pull.\n\nThe fishing line is tied to the handle. It ran along the rig pipe and down the back of the left-hand curtain into the left wings, where the end was found cut, near the props table. A sharp pull from the wings would open the clamp.\n\nFishing line this thin cannot be seen on film or from the floor under stage lights.',
        sign: 'Eng. S. Abaza' },
      { id: 's3', type: 'table', title: 'Call sheet',
        caption: 'Studio Nile call sheet, Thursday 14 June 1962, Stage 2, "Moonlight over Zamalek"',
        cols: ['Time', 'Scene', 'Cast on set'],
        rows: [['09:00', 'Sc. 41: breakfast on the balcony', 'Samia Nour, Adel Fawzy'], ['11:30', 'Sc. 42: the quarrel', 'Adel Fawzy, Hoda Kamel'], ['13:00', 'LUNCH. Stage 2 closed.', '—'], ['14:00', 'Sc. 43: song "Moonlight", rehearsal', 'Samia Nour, dancers'], ['15:40', 'Sc. 43: song "Moonlight", takes', 'Samia Nour; Hoda Kamel standing by, right wing'], ['16:30', 'Sc. 44: Adel\'s entrance', 'Adel Fawzy (to make-up 15:30)']],
        note: 'All times are by the stage clock.' },
      { id: 's4', type: 'plan', title: 'Plan of Stage 2',
        rooms: [[2, 2, 18, 48, 'Left wings'], [22, 2, 56, 48, 'Stage: balcony set'], [80, 2, 18, 48, 'Right wings'], [2, 52, 30, 10, 'Props table'], [34, 52, 30, 10, 'Corridor'], [66, 52, 32, 10, 'Make-up room']],
        items: [[50, 26, 'Mark X, lamp 4 above', 1], [8, 44, 'Line cut here', 1], [50, 8, 'Wall clock', 0], [88, 40, 'Hoda\'s cue spot', 0], [50, 48, 'B-camera', 0]],
        note: 'From the left wings to the make-up chair is about 40 metres along the corridor: well under a minute at a run.' },
      { id: 's5', type: 'doc', style: 'note', title: 'Notice on the studio board',
        head: ['STUDIO NILE: NOTICE TO ALL STAFF', 'Posted 2 January 1962'],
        body: 'From today every clock on every stage has been set FOUR MINUTES FAST.\n\nIf the call sheet says 9:00, be on set when the stage clock says 9:00, which is really 8:56. Anyone late by the stage clock will be fined.\n\nThe clocks in the offices and the make-up rooms are not changed. They are right.\n\nFathi Selim' },
      { id: 's6', type: 'table', title: 'Costume list for Sc. 43–44',
        caption: 'Wardrobe department, costumes on Stage 2, 14 June',
        cols: ['Costume', 'Worn by', 'Copies'],
        rows: [['Silver evening dress', 'Samia Nour', '2'], ['Green dress', 'Hoda Kamel (standing by)', '1'], ['White dinner jacket, black trousers', 'Adel Fawzy', '1'], ['White dinner jacket, black trousers', 'Ramy Aziz (Adel\'s stand-in)', '1'], ['Blue overalls, cap', 'Electricians', '6'], ['Tweed suit', 'Fathi Selim (his own)', '1']],
        note: 'Stand-ins wear the same costume as the star so the lighting can be set up on them.' },
      { id: 's7', type: 'cctv', title: 'B-camera reel 12',
        scene: {
          style: 'reel', cam: 'REEL 12  STAGE 2  B-CAMERA', date: '14.VI.1962', start: '15:40:00', dur: 600, clock: [124, 24, 6],
          note: 'Behind-the-scenes film shot from the back of the stage for a newsreel. The stage wall clock is in the shot. Lamp 4 hangs above the X.',
          marks: [90, 280, 440, 480, 505],
          bg: [
            ['r', 0, 0, 160, 80, '#2e2a33'], ['r', 0, 80, 160, 10, '#3a2e24'],
            ['r', 22, 8, 116, 2, '#555'], ['r', 40, 10, 6, 7, '#222'], ['r', 62, 10, 6, 7, '#222'], ['r', 98, 10, 6, 7, '#222'], ['r', 118, 10, 6, 7, '#222'],
            ['r', 50, 30, 60, 50, '#c9b48a'], ['r', 58, 38, 12, 18, '#2a3a5a'], ['r', 90, 38, 12, 18, '#2a3a5a'], ['r', 48, 58, 64, 2.5, '#6a4a2a'],
            ['t', 79, 87, 'X', 4, '#e8c228'], ['t', 113, 46, 'STAGE 2', 2.6, '#8a8a8a'],
            ['r', 0, 0, 22, 80, '#3a1418'], ['l', 6, 0, 6, 80, '#2a0e12', 0.8], ['l', 14, 0, 14, 80, '#2a0e12', 0.8],
            ['r', 138, 0, 22, 80, '#3a1418'], ['l', 146, 0, 146, 80, '#2a0e12', 0.8], ['l', 154, 0, 154, 80, '#2a0e12', 0.8]
          ],
          actors: [
            { kind: 'lamp', c: '#222', p: [[0, 83, 17], [479, 83, 17], [481, 83, 79], [600, 83, 79]] },
            { c: '#dcd6e8', dress: 1, skin: '#e0b896', hair: '#1a1210', h: 0.94, p: sway(76, 80, 0, 460, 4, 20).concat([[470, 80, 80], [478, 80, 80], [482, 72, 80], [600, 72, 80]]) },
            { c: '#4a5a7a', l: '#4a5a7a', hat: 'cap', hatc: '#2a3a5a', skin: '#a8754a', h: 0.97, bag: '#222', bagS: 1.2, p: [[50, -10, 80], [140, 170, 80]] },
            { c: '#2f7a4a', dress: 1, skin: '#e0b896', hair: '#3a2214', h: 0.93, p: [[265, 168, 80], [280, 148, 80], [300, 148, 80], [312, 168, 80]] },
            { c: '#f0ece0', l: '#111', skin: '#c9a07a', hair: '#8a8a8a', h: 1, p: [[425, -8, 80], [438, 12, 80], [479, 12, 80], [492, -10, 80]] },
            { c: '#4a5a7a', l: '#4a5a7a', hat: 'cap', hatc: '#2a3a5a', skin: '#8d5a3a', h: 0.96, p: [[488, 168, 80], [505, 96, 80], [600, 96, 80]] },
            { c: '#6a5a3a', skin: '#d9b08c', hair: '#3a2a1a', h: 0.98, p: [[490, 168, 80], [512, 66, 80], [600, 66, 80]] }
          ]
        } },
      { id: 's8', type: 'receipt', title: 'Canteen chit for Ramy Aziz', by: 'p1',
        head: ['STUDIO NILE CANTEEN', 'Staff only'],
        meta: ['Thu 14/06/1962', 'Office clock: in 15:28, out 16:05'],
        items: [['Foul sandwich', '0.03'], ['Tea x3', '0.03'], ['Backgammon with the cashier', 'free']],
        total: '£E 0.06', foot: 'Ramy Aziz never left the table. Signed: Am Saad, cashier' },
      { id: 's9', type: 'table', title: 'Make-up room book', by: 'p2',
        caption: 'Make-up room book kept by Zeinab Lotfy (make-up room clock, which is right)',
        cols: ['Time', 'Artist', 'Work', 'Remark'],
        rows: [['14:10', 'Hoda Kamel', 'Touch-up', ''], ['15:30', 'Adel Fawzy', '—', 'Did not come. Sent the boy to look for him.'], ['15:45', 'Adel Fawzy', 'Full make-up for Sc. 44', 'Sat down just as the 15:45 news began on the radio. Out of breath, sweating.'], ['15:46', '—', '—', 'Shouting from Stage 2. Accident.']],
        note: 'Zeinab adds: "Mr. Adel keeps saying, \'You see, I was in your chair before the lamp fell at 15:48.\'"' },
      { id: 's10', type: 'prints', title: 'Prints on the clamp handle', by: 'p3',
        found: { seed: 318, type: 'loop', rot: -12, label: 'Print in tan greasepaint (stage make-up, Leichner No. 5) on the handle of the lamp 4 clamp' },
        refs: [{ name: 'Adel Fawzy', seed: 318, type: 'loop' }, { name: 'Mounir Saleh', seed: 144, type: 'whorl' }, { name: 'Hoda Kamel', seed: 260, type: 'arch' }, { name: 'Fathi Selim', seed: 822, type: 'loop' }, { name: 'Samia Nour', seed: 455, type: 'whorl' }],
        note: 'Mounir\'s clean prints are also on the clamp, under the greasepaint. The greasepaint print was made later.' },
      { id: 's11', type: 'doc', title: 'Contract for "Desert Rose"', by: 'p4', stamp: 'Signed',
        head: ['Studio Nile: contract for the film "Desert Rose"', 'Signed 2 May 1962'],
        body: 'Leads: Miss Samia Nour and Mr. Karim Adly. Filming to begin on 1 July 1962.\n\nClause 8. At the request of Miss Nour, the part of the hero, first offered to Mr. Adel Fawzy, is given to Mr. Karim Adly. Mr. Fawzy\'s agreement is cancelled.\n\nClause 9. If Miss Nour cannot begin filming by 1 July 1962, the film shall be made with its ORIGINAL cast, with Mr. Adel Fawzy as the hero, for 12 weeks at £E 250 a week.',
        sign: 'F. Selim, for Studio Nile' },
      { id: 's12', type: 'news', title: 'Film magazine, May 1962', by: 'fa2',
        paper: 'Al-Kawakeb', date: 'Tuesday, 22 May 1962',
        headline: 'Samia Nour: "I Want a Hero My Own Age"',
        sub: 'The new star drops a legend from her next film',
        body: 'Samia Nour, 23, has had her way: in "Desert Rose" she will be romanced not by Adel Fawzy, 52, but by the young singer Karim Adly.\n\n"Mr. Adel is a legend," she told us. "But I cannot fall in love with my father on screen."\n\nFriends of Fawzy say the news is a blow. The former idol has not had a lead role since 1958, and rumours of his debts at the Mohamed Ali Club grow louder every month.',
        side: { headline: 'Studio Nile clocks', body: 'Director Fathi Selim says his trick of setting every stage clock four minutes fast has saved him 40 hours of filming this year.' } },
      { id: 's13', type: 'table', title: 'Stage door book', by: 'mo1',
        caption: 'Stage 2 door book, lunch break, Thursday 14 June (door keeper\'s watch)',
        cols: ['Time', 'Name', 'In / out', 'Reason'],
        rows: [['12:55', 'M. Saleh', 'Out', 'Rig checked: all clamps tight, all bolts in'], ['13:12', 'A. Fawzy', 'In', '"To rehearse my lines alone"'], ['13:40', 'A. Fawzy', 'Out', ''], ['14:00', 'Cast and crew', 'In', 'Rehearsal']],
        note: 'The rig ladder is in the left wings. Nobody else entered Stage 2 between 12:55 and 14:00.' }
    ],
    puzzles: [
      { id: 'p1', title: 'The figure in the wings', need: ['s7', 's6'], kind: 'choice', opts: ['Blue overalls and a cap', 'A white dinner jacket', 'A green dress', 'A tweed suit'], a: 1,
        prompt: 'Just before the lamp falls, someone stands in the left wings, where the line was cut. What are they wearing?', msg: 'Two people wear that costume. The canteen sends the chit for one of them.',
        hints: ['Jump to the moments just before the lamp falls.', 'Watch the dark curtain on the left.', 'A figure in a white dinner jacket stands in the left wings from 15:47:20 to 15:48 on the wall clock.'] },
      { id: 'p2', title: 'Which dinner jacket?', need: ['s8', 's6'], kind: 'choice', opts: ['Adel Fawzy', 'Ramy Aziz, the stand-in', 'Mounir Saleh', 'Hoda Kamel in disguise'], a: 0,
        prompt: 'Only two people wear the white dinner jacket. Who was in the left wings?', msg: 'Adel says he has an alibi. The make-up room sends its book.',
        hints: ['The costume list says who wears the white jacket.', 'The canteen chit shows where the stand-in was.', 'Ramy was in the canteen from 15:28 to 16:05. That leaves Adel Fawzy.'] },
      { id: 'p3', title: 'The real time', need: ['s5', 's7', 's9'], kind: 'code', len: 4, ans: ['1544'],
        prompt: 'The lamp falls at 15:48 by the stage wall clock. What was the REAL time? (4 digits, like 0930)', msg: 'The police lab examines the clamp handle.',
        hints: ['Read the notice on the studio board.', 'Stage clocks are four minutes fast. The make-up room clock is right.', '15:48 − 4 minutes = 15:44. Adel sat down at 15:45 real time: one minute after the lamp fell, out of breath.'] },
      { id: 'p4', title: 'The greasepaint print', need: ['s10'], kind: 'choice', opts: ['Adel Fawzy', 'Mounir Saleh', 'Hoda Kamel', 'Fathi Selim', 'Samia Nour'], a: 0,
        prompt: 'Whose print is in the greasepaint on the clamp handle?', msg: 'Fathi Selim hands over the contract for the studio\'s next film.',
        hints: ['The found print is a loop.', 'Adel and Fathi both have loops. Compare where the ridges turn.', 'It is Adel Fawzy\'s print.'] },
      { id: 'p5', title: 'What the fall was worth', need: ['s11'], kind: 'code', len: 4, ans: ['3000'],
        prompt: 'If Samia could not start "Desert Rose" by 1 July, how many pounds would Adel be paid?',
        hints: ['Read clause 9 of the contract.', 'It gives a number of weeks and a fee per week.', '12 weeks × £E 250 = £E 3,000.'] }
    ],
    questions: {
      adel: [
        { id: 'ad1', q: 'Where were you when the lamp fell?', a: 'In Zeinab\'s chair in the make-up room, with powder on my face. The lamp fell at 15:48; everybody saw the clock in the film. I sat down at 15:45. Ask her.' },
        { id: 'ad2', q: 'A man in a white dinner jacket was in the left wings just before it fell.', need: ['p1'], a: 'Ramy wears the same jacket as I do. That is what stand-ins are for. Ask Ramy where he was.' },
        { id: 'ad3', q: 'The stage clocks are four minutes fast. The lamp fell at 15:44.', need: ['p3'], a: 'Four minutes… That idiot Fathi and his clocks. I… everyone was running, I don\'t remember the exact time.' },
        { id: 'ad4', q: 'Your print, in your own greasepaint, is on the clamp handle.', need: ['p4'], a: 'Thirty years I gave this studio. She said she could not love her "father" on screen, and they threw me out like an old coat. I only wanted her to miss July. I never meant the lamp to hit her.' }
      ],
      mounir: [
        { id: 'mo1', q: 'When did you last check lamp 4?', a: 'At five to one, before lunch. Every clamp tight, every safety bolt in. I wrote it in the stage door book myself. Here.' },
        { id: 'mo2', q: 'The clamp had fishing line tied to it.', need: ['s2'], a: 'Not ours. We tie lamps with steel safety chains. Fishing line belongs to the props people: there\'s a whole spool on the props table in the left wings.' },
        { id: 'mo3', q: 'Your prints are on the clamp.', need: ['s10'], a: 'Of course. I touch every clamp on that rig every day. But I don\'t wear stage make-up.' }
      ],
      hoda: [
        { id: 'ho1', q: 'Where were you during take 7?', a: 'In the right wings, waiting in case Samia needed me. You can see me in the film, at 15:44 or so by the clock. I never went near the left side.' },
        { id: 'ho2', q: 'With Samia hurt, you get her role.', a: 'I get the role while her arm heals. I would rather have earned it. And I\'m the one who ran to her first. Ask anybody.' },
        { id: 'ho3', q: 'Does anyone have a grudge against Samia?', a: 'Adel. She had him thrown out of "Desert Rose". In the canteen last week he said to me: "That girl will never make it to July." I thought it was just talk.' }
      ],
      fathi: [
        { id: 'fa1', q: 'Why are the stage clocks wrong?', a: 'Because actors are always late! In January I set every stage clock four minutes fast. The make-up rooms and offices keep the right time. It works beautifully.' },
        { id: 'fa2', q: 'Why was Adel dropped from "Desert Rose"?', a: 'Samia insisted. Young star, young hero, that\'s what sells. Adel took it badly. Read Al-Kawakeb if you want the gossip; here\'s the issue.' },
        { id: 'fa3', q: 'Does the studio gain if Samia is hurt?', a: 'Gain? The film is insured for accidents, yes, but every day she\'s off costs me more than the insurance pays. I lose money and sleep.' }
      ]
    },
    solution: {
      culprit: 'adel', motive: 'm1', method: 'w1', evidence: ['s10', 's9', 's5', 's13', 's11'],
      motives: [{ id: 'm1', t: 'If Samia could not start "Desert Rose" by 1 July, he would get his lead role and fee back' }, { id: 'm2', t: 'To take her part in the current film' }, { id: 'm3', t: 'To claim the studio\'s accident insurance' }, { id: 'm4', t: 'Revenge for a firing' }],
      methods: [{ id: 'w1', t: 'Removed the safety bolt at lunch, ran fishing line from the clamp to the left wings, pulled it during the song, then ran to the make-up chair, using the fast stage clocks as an alibi' }, { id: 'w2', t: 'Climbed the rig during the take and opened the clamp by hand' }, { id: 'w3', t: 'Loosened the clamp before lunch while checking the rig' }, { id: 'w4', t: 'Cut the lamp\'s cable from the right wings' }],
      story: 'Adel Fawzy, the fading idol, lost the lead in "Desert Rose" when Samia Nour asked for a younger hero. But clause 9 gave the part, and 3,000 pounds, back to him if she could not start filming by 1 July.\n\nAt lunch he was alone on Stage 2 from 13:12 to 13:40. He climbed the rig, took out lamp 4\'s safety bolt and ran fishing line from the clamp handle down into the left wings. At 15:44 real time, 15:48 by the fast stage clock, he stood in the wings in his white dinner jacket, waited for Samia to reach her mark and pulled. Then he cut the line and ran 40 metres to the make-up room, sitting down at 15:45 by its correct clock.\n\nHe believed the film proved he was in the chair three minutes before the lamp fell. The stage clocks were four minutes fast. His greasepaint print on the clamp handle does the rest.'
    }
  });
})();
