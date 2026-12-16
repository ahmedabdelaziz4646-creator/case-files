/* Case Files training case: a five-minute walk through every part of the game. */
(function () {
  window.CF.add({
    id: 'training',
    tutorial: true,
    title: 'Training: The Director\'s Pen',
    diff: 'Easy', level: 1,
    era: 'Cairo, today', setting: 'Detective academy',
    minutes: '5',
    blurb: 'Your first day at the detective academy. The director\'s gold pen has gone missing from his office. A short case that shows you how everything works.',
    brief: 'Welcome to the academy. This is a training case: a coach in the corner will show you each part of the game, one step at a time.\n\nThis morning the director\'s gold fountain pen went missing from his locked office. It was on his desk at 10:00 and gone at 10:30. Three people were nearby. Find out who took it, why and how.',
    suspects: [
      { id: 'lina', name: 'Lina Samir', age: 22, role: 'Cadet', desc: 'Top of the class. Says she spent the morning in the library.', look: { skin: '#d9a57a', hair: '#2a1a10', hs: 1, coat: '#5a6a8a', acc: 'glasses' } },
      { id: 'omar', name: 'Omar Fikry', age: 21, role: 'Cadet', desc: 'Nervous about his final exam at 11:00. His grandfather was a famous detective.', look: { skin: '#b07a52', hair: '#1a1210', hs: 0, coat: '#8a5a3a', acc: '' } },
      { id: 'fathi', name: 'Fathi Mahmoud', age: 58, role: 'Caretaker', desc: 'Has looked after the academy for thirty years. Cleans the director\'s office every morning.', look: { skin: '#8d5a3a', hair: '#888', hs: 2, coat: '#4a5a4a', acc: 'mustache' } }
    ],
    evidence: [
      { id: 't1', type: 'doc', title: 'Note from the director', stamp: 'Training',
        head: ['Office of the director', 'To: the new cadets', 'Today, 10:35'],
        body: 'My gold fountain pen was on my desk, in its box, at 10:00. At 10:30 the box was empty.\n\nMy office door has a keypad. Everyone who opens it is written down in the door log. The code to read the log is the year the academy was founded: it is on the brass plaque by the front door.\n\nFind my pen before lunch, please.',
        sign: 'The Director' },
      { id: 't2', type: 'doc', style: 'note', title: 'Brass plaque by the front door',
        head: ['Engraved on the plaque'],
        body: 'Cairo Detective Academy\nFounded in 1952\n"Look closely. Then look again."' },
      { id: 't3', type: 'table', title: 'Door log', by: 'p1',
        caption: 'Director\'s office keypad: this morning',
        cols: ['Time', 'Door', 'Code used by'],
        rows: [['10:00', 'Locked', 'The Director (leaving)'], ['10:05', 'Opened', 'Caretaker (F. Mahmoud)'], ['10:08', 'Locked', 'Caretaker (F. Mahmoud)'], ['10:17', 'Opened', 'Cadet code (O. Fikry)'], ['10:19', 'Locked', 'Cadet code (O. Fikry)'], ['10:30', 'Opened', 'The Director (returning)']],
        note: 'Each person has their own code.' },
      { id: 't4', type: 'cctv', title: 'Corridor camera', by: 'p1',
        scene: {
          cam: 'CAM 2  MAIN CORRIDOR', date: 'TODAY', start: '10:00:00', dur: 1800,
          note: '10:00 to 10:30. The director\'s door is on the left.',
          marks: [300, 600, 1020],
          bg: [
            ['r', 0, 0, 160, 80, '#9a8f80'], ['r', 0, 80, 160, 10, '#4f463c'], ['r', 0, 58, 160, 1.4, '#7a6a5a'],
            ['r', 30, 36, 20, 44, '#3a2e24'], ['r', 32, 38, 16, 42, '#7a5a3a'], ['r', 45, 56, 2, 4, '#d8b860'], ['r', 30, 29, 20, 5, '#e8e0d0'], ['t', 32.6, 32.6, 'DIRECTOR', 2.6, '#3a2a1a'],
            ['r', 52, 50, 4, 6, '#333'], ['r', 52.6, 51, 2.8, 2, '#6fa070'],
            ['r', 70, 20, 30, 20, '#c9b98a'], ['r', 73, 23, 24, 14, '#e8dcc0'], ['t', 76, 31.5, 'EXAMS 11:00', 2.4, '#5a3a2a'],
            ['r', 112, 36, 20, 44, '#3a2e24'], ['r', 114, 38, 16, 42, '#8a7a6a'], ['r', 112, 29, 20, 5, '#e8e0d0'], ['t', 114.6, 32.6, 'LIBRARY', 2.6, '#3a2a1a']
          ],
          actors: [
            { c: '#4a5a4a', l: '#333', sh: '#111', skin: '#8d5a3a', hair: '#888', h: 0.95, bag: '#c8c0a8', bagS: 1.2, p: [[250, 175, 80], [300, 40, 80], [304, 40, 80]] },
            { c: '#4a5a4a', l: '#333', sh: '#111', skin: '#8d5a3a', hair: '#888', h: 0.95, bag: '#c8c0a8', bagS: 1.2, p: [[480, 40, 80], [484, 43, 80], [540, 175, 80]] },
            { c: '#5a6a8a', l: '#2a2a3a', sh: '#222', skin: '#d9a57a', hair: '#2a1a10', h: 0.92, dress: 1, bag: '#e8e0c8', bagS: 1, p: [[560, -12, 80], [620, 122, 80], [624, 122, 80]] },
            { c: '#8a5a3a', l: '#2a2420', sh: '#eee', skin: '#b07a52', hair: '#1a1210', h: 0.97, p: [[960, 175, 80], [1020, 40, 80], [1024, 40, 80]] },
            { c: '#8a5a3a', l: '#2a2420', sh: '#eee', skin: '#b07a52', hair: '#1a1210', h: 0.97, p: [[1140, 40, 80], [1144, 43, 80], [1200, -12, 80]] }
          ]
        } },
      { id: 't5', type: 'phone', title: 'Omar\'s messages', by: 'om2',
        owner: 'Omar Fikry (shown willingly)', contact: 'Mum',
        msgs: [['07:40', 'them', 'Good luck today! Grandad would be so proud.'], ['07:42', 'me', 'He signed every case he ever closed with the director\'s pen. If I write my exam with it I can\'t fail.'], ['10:21', 'me', 'Got it! I\'ll put it back before anyone notices.'], ['10:22', 'them', 'Omar!! Put it back NOW.']] }
    ],
    puzzles: [
      { id: 'p1', title: 'Open the door log', need: ['t1', 't2'], kind: 'code', len: 4, ans: ['1952'],
        prompt: 'The door log is locked with a 4-digit code. What is it?', msg: 'The door log and the corridor camera are now in your evidence.',
        hints: ['The director\'s note says where the code is.', 'Read the brass plaque.', 'The academy was founded in 1952.'] },
      { id: 'p2', title: 'Who went in last?', need: ['t3', 't4'], kind: 'choice', opts: ['Lina Samir', 'Omar Fikry', 'Fathi Mahmoud', 'Nobody'], a: 1,
        prompt: 'The caretaker saw the pen at 10:08. Who went into the office after him, before the director came back?', msg: 'Now you can put this to Omar in the interrogation room.',
        hints: ['Look at the door log after 10:08.', 'The camera shows someone stopping at the director\'s door at 10:17.', 'Omar Fikry, at 10:17.'] }
    ],
    questions: {
      lina: [
        { id: 'li1', q: 'Where were you between 10:00 and 10:30?', a: 'In the library, revising. You can see me go in on the camera. I didn\'t come out until the director shouted.' }
      ],
      omar: [
        { id: 'om1', q: 'Did you go into the director\'s office this morning?', a: 'No! I was in the corridor the whole time, reading the exam notice.' },
        { id: 'om2', q: 'The door log and the camera show you going in at 10:17.', need: ['p2'], a: 'All right. I borrowed it. My grandfather closed every case with that pen, and my exam is at eleven. I was going to put it back. Look at my phone.' }
      ],
      fathi: [
        { id: 'fa1', q: 'Did you see the pen this morning?', a: 'At five past ten it was in its box on the desk. I dusted around it and locked up at 10:08.' }
      ]
    },
    solution: {
      culprit: 'omar', motive: 'm1', method: 'w1', evidence: ['t3', 't4', 't5'],
      motives: [{ id: 'm1', t: 'He wanted the pen for luck in his exam' }, { id: 'm2', t: 'He wanted to sell it' }, { id: 'm3', t: 'He was angry with the director' }],
      methods: [{ id: 'w1', t: 'Opened the door with his own code at 10:17 and took the pen' }, { id: 'w2', t: 'Climbed in through the window' }, { id: 'w3', t: 'Took it while the caretaker was cleaning' }],
      story: 'Omar Fikry\'s grandfather closed every case with the director\'s gold pen. Nervous about his 11:00 exam, Omar used his own door code at 10:17, took the pen from its box and left at 10:19. The door log, the corridor camera and his messages to his mother show it. The pen is back on the desk, and Omar passed his exam with a borrowed biro.\n\nYou have finished training. Pick a real case and bring your friends.'
    }
  });
})();
