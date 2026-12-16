/* Case Files case: The Silent Oud. Listen to a tape that kept running, read the floor, catch a lie. */
(function () {
  window.CF.add({
    id: 'oud',
    title: 'The Silent Oud',
    diff: 'Easy', level: 1,
    era: 'Cairo, 1975', setting: 'Music institute',
    minutes: '25–35',
    blurb: 'A legendary oud vanishes from a locked rehearsal room during a half-hour break. Nobody saw a thing, but the tape recorder heard everything.',
    brief: 'Thursday 6 March 1975, the Nahawand Institute of Arabic Music, Cairo. The oud of the late Sheikh Amin Sobhi, the institute\'s most precious instrument, sat in its case in Room 3 during the evening rehearsal. When the players came back from their break at 19:30, the case was empty.\n\nNobody forced the door. But the teacher forgot to stop his reel-to-reel tape recorder, and it kept running through the whole break. Listen to the tape, read the room, check the keys and find out who took the oud, why, and how.',
    suspects: [
      { id: 'hamed', name: 'Ustaz Hamed Zaki', age: 58, role: 'Oud teacher', desc: 'Leads the Thursday rehearsal. Always in a grey suit and polished leather shoes. Has his own key to Room 3.', look: { skin: '#c99a72', hair: '#aaa', hs: 2, coat: '#6a6a6a', acc: 'glasses mustache' } },
      { id: 'karim', name: 'Karim Fathy', age: 19, role: 'Violin student', desc: 'Gifted and broke. Always in canvas sneakers. Has an audition at Radio Cairo on Friday morning.', look: { skin: '#b07a52', hair: '#1a1210', hs: 0, coat: '#3a5a8a', acc: '' } },
      { id: 'salwa', name: 'Salwa Rifaat', age: 27, role: 'Singer', desc: 'The institute\'s star voice. Her high heels can be heard a floor away.', look: { skin: '#d9a57a', hair: '#2a1a10', hs: 1, coat: '#8a2a4a', acc: 'earrings' } },
      { id: 'bahgat', name: 'Bahgat Nour', age: 63, role: 'Doorman', desc: 'Has kept the front desk and the key board for thirty years. Shuffles about in house slippers.', look: { skin: '#8d5a3a', hair: '#ccc', hs: 3, coat: '#4a4a3a', acc: 'mustache' } }
    ],
    evidence: [
      { id: 'u1', type: 'doc', title: 'Letter from the director', stamp: 'Urgent',
        head: ['Nahawand Institute of Arabic Music', 'To: the investigator', 'Thursday 6 March 1975, 21:00'],
        body: 'At 18:55 tonight Ustaz Hamed stopped the rehearsal in Room 3 for a break. The oud of Sheikh Amin Sobhi was in its open case by the window. Everyone left and the room was locked.\n\nAt 19:30 Ustaz Hamed unlocked the door and the case was empty. The window has iron bars. Room 3 has one door, and it locks with a key.\n\nUstaz Hamed pressed "record" on the tape recorder at exactly 19:00 to test a new reel, then forgot it. It ran until he came back. I have had the tape copied for you.',
        sign: 'Dr. Fawzia Lotfy, Director' },
      { id: 'u2', type: 'audio', title: 'The Room 3 tape',
        label: 'Reel 14, side B: Room 3', meta: 'Recording started 19:00:00 on Thursday 6 March 1975 · 30 minutes', dur: 1800,
        lines: [
          [0, 'Ustaz Hamed', '(far off, in the corridor) Testing, testing… right, it\'s running. Half an hour, everyone, back at half past seven!'],
          [14, '', '[The door closes. A key turns in the lock. Footsteps fade away.]'],
          [190, '', '[A tram bell rings in the street outside.]'],
          [480, '', '[A key turns in the lock. The door creaks open.]'],
          [486, '', '[Squeak… squeak… rubber soles on the tiles, coming closer.]'],
          [500, '', '[Someone whistles softly: the opening bars of "Lamma Bada Yatathanna".]'],
          [528, '', '[Two clasps click open. A single oud string twangs.]'],
          [541, 'A whisper', 'Forgive me, Sheikh. Just one morning.'],
          [556, '', '[Squeak… squeak… The door closes. A key turns in the lock.]'],
          [1190, '', '[High heels click past in the corridor, and fade.]'],
          [1795, '', '[A key turns in the lock. The door opens.]'],
          [1799, 'Ustaz Hamed', 'Ya Allah! Where is it? The oud is gone!']
        ],
        note: 'Tape time 0:00 is 19:00:00 by the institute clock. Double-click a line to jump to it.' },
      { id: 'u3', type: 'scene', title: 'Room 3 after the theft',
        bg: [
          ['r', 0, 0, 160, 56, '#d8c9a8'], ['r', 0, 56, 160, 34, '#b9b2a2'],
          ['l', 0, 64, 160, 64, '#a19a8a', 0.3], ['l', 0, 73, 160, 73, '#a19a8a', 0.3], ['l', 0, 82, 160, 82, '#a19a8a', 0.3], ['l', 20, 56, 10, 90, '#a19a8a', 0.3], ['l', 60, 56, 55, 90, '#a19a8a', 0.3], ['l', 100, 56, 105, 90, '#a19a8a', 0.3], ['l', 140, 56, 150, 90, '#a19a8a', 0.3],
          ['r', 108, 10, 34, 32, '#7a9ab0'], ['r', 108, 10, 34, 2, '#5a4a3a'], ['r', 108, 40, 34, 2, '#5a4a3a'],
          ['l', 114, 12, 114, 40, '#333', 1], ['l', 120, 12, 120, 40, '#333', 1], ['l', 126, 12, 126, 40, '#333', 1], ['l', 132, 12, 132, 40, '#333', 1], ['l', 138, 12, 138, 40, '#333', 1],
          ['r', 8, 14, 18, 42, '#6a4a2a'], ['c', 23, 36, 1, '#d8b860'],
          ['r', 98, 62, 34, 12, '#3a2412'], ['e', 115, 68, 14, 4.5, '#a8341f'], ['e', 108, 68, 5, 3.3, '#5a2a14'],
          ['l', 60, 44, 60, 74, '#222', 0.8], ['l', 55, 74, 65, 74, '#222', 0.8], ['r', 52, 40, 16, 6, '#222'], ['r', 53.5, 37, 13, 4, '#f2ecd8'],
          ['r', 30, 58, 10, 2, '#5a3a20'], ['r', 31, 60, 1.4, 12, '#5a3a20'], ['r', 37.6, 60, 1.4, 12, '#5a3a20'], ['r', 30, 48, 10, 2, '#5a3a20'],
          ['e', 78, 64, 3, 1.4, '#7a7060'], ['c', 78, 63.8, 0.6, '#ddd'],
          ['e', 30, 84, 2, 0.9, '#8a8270'], ['e', 40, 81, 2, 0.9, '#8a8270'], ['e', 52, 80, 2, 0.9, '#8a8270'], ['e', 64, 77, 2, 0.9, '#8a8270'], ['e', 76, 76, 2, 0.9, '#8a8270'], ['e', 88, 74, 2, 0.9, '#8a8270'],
          ['l', 29, 84, 31, 84, '#6a6250', 0.2], ['l', 39, 81, 41, 81, '#6a6250', 0.2], ['l', 51, 80, 53, 80, '#6a6250', 0.2], ['l', 63, 77, 65, 77, '#6a6250', 0.2], ['l', 75, 76, 77, 76, '#6a6250', 0.2], ['l', 87, 74, 89, 74, '#6a6250', 0.2]
        ],
        spots: [
          [115, 60, 'Empty oud case', 'The clasps are open, not broken. The red velvet still holds the shape of the oud.'],
          [125, 46, 'Barred window', 'Iron bars, set in stone. Dust on every bar is undisturbed.'],
          [60, 81, 'Footprints on the tiles', 'A row of dried prints from the door to the case: a wavy, zigzag sole, like canvas sneakers. The floor was mopped shortly before the break and was still damp.'],
          [78, 69, 'Ashtray', 'One cigarette end, Cleopatra brand, smoked before the break. Ustaz Hamed smokes Cleopatras.'],
          [60, 34, 'Sheet music', '"Lamma Bada Yatathanna", arranged for oud and violin.']
        ],
        note: 'Photographed at 21:10 by the director. Tap a numbered marker.' },
      { id: 'u4', type: 'table', title: 'Key board book', by: 'p1',
        caption: 'Front desk key book, Thursday 6 March 1975',
        cols: ['Key', 'Out', 'Back', 'Signed'],
        rows: [['Room 1', '17:30', '20:15', 'S. Rifaat'], ['Room 3 (spare)', '18:50', '19:15', 'K. Fathy'], ['Costume room', '19:05', '19:12', 'K. Fathy'], ['Room 3 (master)', 'on the board all evening', '', 'B. Nour']],
        note: 'Ustaz Hamed carries his own Room 3 key. The director is in Alexandria this week and her keys are in her safe.' },
      { id: 'u5', type: 'doc', style: 'memo', title: 'Written statements', by: 'p1',
        head: ['Statements taken by the director, 20:00–20:45'],
        body: 'USTAZ HAMED: "I locked Room 3 at 19:00 and crossed the road to Café Riche for a coffee. My key never left my pocket. I came back at 19:30 and unlocked the room myself."\n\nKARIM: "I borrowed the spare key at ten to seven to fetch a music stand. During the break I sat in the courtyard tuning my violin. I gave the key back at quarter past. I never went near Room 3, and anyway I can\'t even whistle."\n\nSALWA: "I was in Room 1 warming up my voice the whole break. I only stepped out once, to the washroom, around twenty past."\n\nBAHGAT: "I mopped Room 3 at five to seven, then sat at my desk all evening. Nobody took the master key."' },
      { id: 'u6', type: 'doc', style: 'memo', title: 'Search of the costume room', by: 'p3',
        head: ['Report by the director', 'Thursday 6 March 1975, 22:15'],
        body: 'At the back of the costume room, inside the case of the big tabla drum, we found the oud of Sheikh Amin Sobhi wrapped in a velvet theatre curtain. It is not damaged.\n\nThe key book shows the costume room key was signed out between 19:05 and 19:12.\n\nOn the floor beside the drum: a pencil stub and a crumpled programme from Radio Cairo.' },
      { id: 'u7', type: 'doc', style: 'telegram', title: 'Letter found in Karim\'s locker', by: 'p4',
        head: ['Radio Cairo, music department', 'To: Mr. Karim Fathy'],
        body: 'You are invited to audition for the Radio Cairo Orchestra on Friday 7 March 1975 at 09:00.\n\nPlease bring one piece on your own instrument and one piece on the OUD. Candidates who play both are strongly preferred.\n\n(Handwritten across the bottom: "I don\'t own an oud. One morning. I\'ll put it back by noon.")' }
    ],
    puzzles: [
      { id: 'p1', title: 'When was Room 3 locked again?', need: ['u1', 'u2'], kind: 'code', len: 4, ans: ['1909'],
        prompt: 'Someone let themselves into Room 3 and locked it again behind them. At what time did they lock it? Answer as HHMM.', msg: 'The director brings the key book and everyone\'s written statements.',
        hints: ['Tape time 0:00 is 19:00:00.', 'Find the second time you hear a key turn after the break began.', '9:16 into the tape: 19:09.'] },
      { id: 'p2', title: 'Who could open the door?', need: ['u4'], kind: 'multi', opts: ['Ustaz Hamed', 'Karim', 'Salwa', 'Bahgat', 'The director'], a: [0, 1, 3],
        prompt: 'The thief used a key at 19:08. Who had a Room 3 key in reach at that moment?',
        hints: ['Look at the "Room 3" rows of the key book.', 'Teachers carry their own keys. The director is away. One key never left the board.', 'Ustaz Hamed (own key), Karim (spare key) and Bahgat (master on his board).'] },
      { id: 'p3', title: 'Catch the lie', need: ['u5', 'u2', 'sa1'], kind: 'spot',
        text: 'KARIM: "I borrowed the spare key at {ten to seven} to fetch a music stand. During the break I sat {in the courtyard} tuning my violin. I gave the key back {at quarter past}. I never went near Room 3, and anyway {I can\'t even whistle}."', a: 3,
        prompt: 'One thing in Karim\'s statement is plainly untrue. Which?', msg: 'The director searches the room Karim borrowed a key for.',
        hints: ['What does the tape hear at 8:20?', 'Salwa told you what Karim does all day.', 'He says he can\'t whistle. The thief whistled, and Salwa says Karim whistles that song all day.'] },
      { id: 'p4', title: 'Read the floor', need: ['u3'], kind: 'choice', opts: ['House slippers', 'Polished leather shoes', 'Canvas sneakers', 'High heels'], a: 2,
        prompt: 'The thief walked across the damp, freshly mopped floor. What were they wearing?', msg: 'The director opens Karim\'s locker.',
        hints: ['Look at marker 3 in the photo.', 'Listen to the tape at 8:06, too.', 'A wavy zigzag sole that squeaks on tiles: canvas sneakers.'] }
    ],
    questions: {
      hamed: [
        { id: 'ha1', q: 'Where were you during the break?', a: 'At Café Riche across the road with my coffee and my newspaper. Ask Am Gerges the waiter. My key was in my pocket the whole time.' },
        { id: 'ha2', q: 'Who knew the tape was running?', a: 'Nobody. I didn\'t even know myself. I pressed record to test the new reel and walked out.' }
      ],
      karim: [
        { id: 'ka1', q: 'What did you do in the break?', a: 'I sat in the courtyard tuning. The E string keeps slipping. You can ask… well, nobody was there.' },
        { id: 'ka2', q: 'Your sneakers left prints across the damp floor to the case.', need: ['p4'], a: 'I wasn\'t stealing it! Radio Cairo wants oud players. I don\'t own one. I was going to play it at nine and put it back before anyone missed it. I\'m so sorry.' }
      ],
      salwa: [
        { id: 'sa1', q: 'Did you hear anyone in the corridor?', a: 'Around ten past seven, someone whistling "Lamma Bada" outside. That\'s Karim: he whistles it all day, it drives us mad. Then at twenty past I went to the washroom.' },
        { id: 'sa2', q: 'Could you have gone into Room 3?', a: 'In these heels? Everybody would have heard me. And I have no key to Room 3.' }
      ],
      bahgat: [
        { id: 'ba1', q: 'Did you leave your desk?', a: 'Only to mop Room 3 at five to seven, in my slippers. The tiles were still wet when they all went out. After that I didn\'t move.' },
        { id: 'ba2', q: 'Did anyone take a key during the break?', need: ['u4'], a: 'Young Karim. The Room 3 spare at ten to seven, then the costume room key at five past. He said he needed a music stand. A music stand, for seven minutes!' }
      ]
    },
    solution: {
      culprit: 'karim', motive: 'm1', method: 'w1', evidence: ['u2', 'u3', 'u6', 'u7'],
      motives: [{ id: 'm1', t: 'He needed an oud for his radio audition the next morning' }, { id: 'm2', t: 'To sell it to a collector' }, { id: 'm3', t: 'Revenge on Ustaz Hamed' }, { id: 'm4', t: 'Jealousy of Salwa' }],
      methods: [{ id: 'w1', t: 'Let himself in with the spare key during the break and hid the oud in the costume room' }, { id: 'w2', t: 'Took it through the window' }, { id: 'w3', t: 'Took it before the break, while everyone was playing' }, { id: 'w4', t: 'Stole the master key from the doorman\'s board' }],
      story: 'Karim Fathy had an audition at Radio Cairo on Friday morning, and the orchestra wanted oud players. He didn\'t own one.\n\nAt 18:50 he borrowed the spare key to Room 3. At 19:08, during the break, he let himself in, crossed the damp floor in his squeaking sneakers whistling "Lamma Bada", and lifted the oud from its case. At 19:09 he locked the door again. Then he took the costume room key and hid the oud inside the tabla drum case, meaning to play it at nine and put it back by noon.\n\nHe forgot the tape recorder. It heard his key, his sneakers, his tune and his whispered apology.' }
  });
})();
