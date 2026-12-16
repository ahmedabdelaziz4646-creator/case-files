/* Case Files case: The Comet's Witness. A glass plate, a clock drive, a fireball and a hidden path. */
(function () {
  window.CF.add({
    id: 'observatory',
    title: 'The Comet\'s Witness',
    diff: 'Hard', level: 3,
    era: 'Helwan, 1910', setting: 'Observatory',
    minutes: '50–60',
    blurb: 'On the night the Earth passed through the tail of Halley\'s comet, an observatory director is found at the foot of a stone stair. An astronomer says he never left his telescope. His photographic plate says otherwise.',
    brief: 'Thursday 19 May 1910, the observatory on the hill above Helwan. That night the Earth passed through the tail of Halley\'s comet, and every instrument was trained on the sky. At 03:10 the assistant Youssef Hanna found the director, Dr. Arthur Penrose, dead at the foot of the stair in the office tower.\n\nIt looks like a fall on a steep, worn stair. But the night staff were all at their posts, or say they were, and the telescopes kept their own record of the night on glass. Find out who climbed that stair, and why.',
    suspects: [
      { id: 'blythe', name: 'Dr. Henry Blythe', age: 41, role: 'Second astronomer', desc: 'Runs the Great Dome and its telescope. Made his name last year with photographs of a comet\'s spectrum. Always in the same grey tweed jacket.', look: { skin: '#f0d0b0', hair: '#8a6a3a', hs: 0, coat: '#7a7a72', acc: 'mustache' } },
      { id: 'youssef', name: 'Youssef Hanna', age: 26, role: 'Assistant and plate developer', desc: 'Loads, carries and develops every photographic plate at the observatory. Knows each telescope\'s habits.', look: { skin: '#c99a72', hair: '#1a1210', hs: 0, coat: '#3a3a3a', acc: 'glasses' } },
      { id: 'margaret', name: 'Margaret Penrose', age: 50, role: 'The director\'s wife', desc: 'Has lived at the observatory for twelve years. Inherits a comfortable income.', look: { skin: '#f0d0b0', hair: '#9a9a9a', hs: 1, coat: '#4a3a5a', acc: 'earrings' } },
      { id: 'ibrahim', name: 'Ibrahim Selim', age: 55, role: 'Night watchman', desc: 'Keeps the gate and a log of everyone who passes his hut. Has two dogs and a lamp.', look: { skin: '#b9875f', hair: '#ddd', hs: 2, coat: '#5a4a3a', acc: 'mustache' } }
    ],
    evidence: [
      { id: 'o1', type: 'doc', title: 'Note from the police', stamp: 'Suspicious death',
        head: ['Helwan police', 'To: the investigator', 'Thursday 19 May 1910, 08:00'],
        body: 'Dr. Arthur Penrose, 58, director of the observatory, was found by his assistant at 03:10 this morning at the foot of the stone stair in the office tower. He had a broken neck. His wife says he went to his office at a quarter past midnight to finish a letter.\n\nIt may be a fall: the stair is steep and worn. But I am not easy about it.\n\nThe night watchman keeps a log of everyone who passes his hut, and the astronomers keep a log of every photograph. Both are attached, with a plan of the grounds.',
        sign: 'Mulazim Hassan Rifaat' },
      { id: 'o2', type: 'map', title: 'The observatory grounds',
        roads: [[4, 60, 20, 50, 'Road from Helwan', 'main'], [20, 50, 34, 42, 'Main path', ''], [34, 42, 55, 32, '', ''], [20, 50, 8, 36, '', ''], [55, 32, 82, 18, 'Back path', '']],
        places: [[4, 60, 'Gate', 0, 'b'], [20, 50, 'Watchman\'s hut'], [34, 42, 'Darkroom'], [8, 36, 'Director\'s house', 0, 'b'], [55, 32, 'Office tower', 1, 'b'], [82, 18, 'Great Dome', 1, 'b']],
        scale: 'On foot: Great Dome to the office tower by the back path, 3 minutes. Darkroom to the tower, 4 minutes. Director\'s house to the tower, 5 minutes.',
        note: 'The watchman\'s hut looks along the main path and the path to the house. The back path runs behind the ridge and cannot be seen from the hut.' },
      { id: 'o3', type: 'scene', title: 'The tower stair',
        bg: [
          ['r', 0, 0, 160, 90, '#7a7060'], ['r', 0, 72, 160, 18, '#5a5248'], ['l', 0, 72, 160, 72, '#3a3228', 0.6],
          ['r', 20, 64, 14, 4, '#a09888'], ['r', 30, 58, 14, 4, '#a09888'], ['r', 40, 52, 14, 4, '#a09888'], ['r', 50, 46, 14, 4, '#a09888'], ['r', 60, 40, 14, 4, '#a09888'], ['r', 70, 34, 14, 4, '#a09888'], ['r', 80, 28, 14, 4, '#a09888'], ['r', 90, 22, 14, 4, '#a09888'], ['r', 100, 16, 50, 4, '#a09888'],
          ['r', 20, 68, 14, 4, '#8a8272'], ['r', 30, 62, 14, 10, '#8a8272'], ['r', 40, 56, 14, 16, '#8a8272'], ['r', 50, 50, 14, 22, '#8a8272'], ['r', 60, 44, 14, 28, '#8a8272'], ['r', 70, 38, 14, 34, '#8a8272'], ['r', 80, 32, 14, 40, '#8a8272'], ['r', 90, 26, 14, 46, '#8a8272'], ['r', 100, 20, 50, 52, '#8a8272'],
          ['l', 22, 56, 106, 8, '#3a3028', 0.6],
          ['r', 132, 0, 18, 16, '#2a1e14'], ['p', '132,0 125,2 125,16 132,16', '#5a4030'], ['r', 136, 4, 10, 8, '#e8c870'],
          ['r', 108, 11, 3, 5, '#c8a040'], ['c', 109.5, 10.5, 1, '#ffd860'],
          ['p', '10,80 30,76 40,80 22,84', '#2a2a2a'], ['c', 8, 80, 2.6, '#e0c0a0'], ['c', 37, 79, 0.9, '#6a5a40'], ['l', 23, 79.2, 26, 79.2, '#ddd', 0.4]
        ],
        spots: [
          [20, 74, 'Dr. Penrose', 'At the foot of the stair, on his back. His neck is broken.'],
          [109, 7, 'Lantern at the top', 'His lantern, standing upright and unbroken on the top step. A man who falls with a lantern drops it; this one was put down.'],
          [38, 76, 'Button in his fist', 'In his right hand, a horn button with a few threads of grey tweed still caught in it.'],
          [27, 84, 'Spectacles', 'Folded in his breast pocket. He wore them only for reading.'],
          [141, 2, 'Office door', 'At the top of the stair, the office door stands open and the desk lamp is still burning.']
        ],
        note: 'Drawn and photographed by the police at 07:00. Tap a numbered marker.' },
      { id: 'o4', type: 'table', title: 'The watchman\'s log',
        caption: 'Night of 18–19 May 1910: everyone who passed the watchman\'s hut',
        cols: ['Time', 'Who', 'Going'],
        rows: [['23:40', 'Dr. Blythe', 'To the Great Dome, by the main path'], ['00:15', 'Dr. Penrose', 'From his house to the office tower'], ['01:50', 'Youssef', 'From the darkroom to the Great Dome, with plates'], ['02:05', 'Youssef', 'Back to the darkroom'], ['02:44', '—', 'A cry from the tower. I thought it was a jackal.'], ['03:10', 'Youssef', 'Towards the tower and the Great Dome, with plates'], ['03:16', 'Youssef', 'Running back, shouting for help']],
        note: 'Kept by Ibrahim Selim, night watchman. Nobody else passed the hut between midnight and dawn.' },
      { id: 'o5', type: 'table', title: 'The Great Dome plate log',
        caption: 'Great Dome, photographic log, night of 18–19 May 1910. Observer: H. Blythe',
        cols: ['Plate', 'Exposure (as logged)', 'Subject', 'Remarks'],
        rows: [['14', '01:00–01:30', 'Comet, head and tail', 'Good'], ['15', '01:30–02:00', 'Comet, head and tail', 'Good'], ['16', '02:00–02:30', 'Comet, head and tail', 'Good'], ['17', '02:30–03:00', 'Comet, head and tail', 'Good'], ['18', '03:00–', 'Comet', 'Abandoned: alarm raised']],
        note: 'The telescope follows the stars with a clockwork drive worked by a falling weight. The observer must wind it every ten minutes, or the drive stops.' },
      { id: 'o6', type: 'doc', style: 'memo', title: 'Statements', by: 'p1',
        head: ['Statements taken at the observatory, 19 May 1910'],
        body: 'DR. HENRY BLYTHE: "I was at the Great Dome from before midnight until Youssef raised the alarm. I never left the eyepiece: one cannot, the drive must be wound every ten minutes. It was a perfectly quiet sky apart from the comet, not so much as a meteor. Plate 17 went beautifully."\n\nYOUSSEF HANNA: "I took plates to the Great Dome at ten to two and went back to develop 14 and 15. At ten past three I went up with fresh plates and found the director at the foot of the tower stair."\n\nMARGARET PENROSE: "I could not sleep for the comet, so I sat on the veranda all night. I could see the watchman\'s lamp and Ibrahim moving about in his hut the whole time."\n\nIBRAHIM SELIM: "I did not leave my hut. At 02:44 I heard a cry from the tower and thought it was a jackal."' },
      { id: 'o7', type: 'scene', title: 'Plate 17 under the glass', by: 'yo1',
        bg: [
          ['r', 0, 0, 160, 90, '#2a2a28'], ['c', 80, 44, 43, '#d4d8cb'],
          ['p', '80,42 44,28 42,34 80,46', '#a9ad9f'], ['p', '80,43 54,33 53,36 80,45', '#8a8e80'],
          ['e', 80, 44, 2.8, 2.2, '#1a1a1a'], ['l', 80, 44, 92, 41.6, '#1a1a1a', 1.4],
          ['c', 56, 20, 0.7, '#1a1a1a'], ['l', 56, 20, 68, 17.6, '#1a1a1a', 0.5],
          ['c', 96, 22, 0.7, '#1a1a1a'], ['l', 96, 22, 108, 19.6, '#1a1a1a', 0.5],
          ['c', 66, 62, 0.7, '#1a1a1a'], ['l', 66, 62, 78, 59.6, '#1a1a1a', 0.5],
          ['c', 102, 58, 0.7, '#1a1a1a'], ['l', 102, 58, 114, 55.6, '#1a1a1a', 0.5],
          ['c', 54, 50, 0.7, '#1a1a1a'], ['l', 54, 50, 66, 47.6, '#1a1a1a', 0.5],
          ['c', 84, 72, 0.7, '#1a1a1a'], ['l', 84, 72, 96, 69.6, '#1a1a1a', 0.5],
          ['c', 106, 38, 0.7, '#1a1a1a'], ['l', 106, 38, 118, 35.6, '#1a1a1a', 0.5],
          ['c', 46, 40, 0.7, '#1a1a1a'], ['l', 46, 40, 58, 37.6, '#1a1a1a', 0.5],
          ['c', 74, 14, 0.7, '#1a1a1a'], ['l', 74, 14, 86, 11.6, '#1a1a1a', 0.5],
          ['l', 12, 82, 36, 82, '#e8e8e0', 0.5], ['l', 12, 80.6, 12, 83.4, '#e8e8e0', 0.4], ['l', 16, 81, 16, 83, '#e8e8e0', 0.3], ['l', 20, 81, 20, 83, '#e8e8e0', 0.3], ['l', 24, 80.6, 24, 83.4, '#e8e8e0', 0.4], ['l', 28, 81, 28, 83, '#e8e8e0', 0.3], ['l', 32, 81, 32, 83, '#e8e8e0', 0.3], ['l', 36, 80.6, 36, 83.4, '#e8e8e0', 0.4],
          ['t', 11, 78.6, '0', 2.4, '#e8e8e0'], ['t', 23, 78.6, '3', 2.4, '#e8e8e0'], ['t', 33.6, 78.6, '6 mm', 2.4, '#e8e8e0'],
          ['r', 118, 74, 38, 12, '#f2ecd8'], ['t', 120, 79, 'No. 17 · 19.v.1910', 2.5, '#333'], ['t', 120, 83.4, '02:30–03:00 · H.B.', 2.5, '#333']
        ],
        spots: [
          [80, 40, 'Comet head', 'The comet\'s head is sharp at one end, then smeared into a short streak, just like the stars.'],
          [100, 18, 'Star trails', 'Every star starts as a sharp dot and then trails off in a straight line 6.0 mm long, all in the same direction. When the clock drive stops, the stars drift across the plate at 0.3 mm a minute.'],
          [24, 76, 'Scale', 'The scale engraved on the measuring glass, in millimetres. The star trails are as long as the whole scale.'],
          [137, 71, 'Plate label', '"No. 17, 19 May 1910, 02:30–03:00, H.B." in Dr. Blythe\'s hand.'],
          [58, 30, 'Comet tail', 'The tail, faint and wide. The Earth was passing through it that very night.']
        ],
        note: 'Plate 17 on Youssef\'s measuring glass. Tap a numbered marker.' },
      { id: 'o8', type: 'news', title: 'The Egyptian Gazette, 20 May 1910', by: 'p2',
        paper: 'The Egyptian Gazette', date: 'Friday 20 May 1910',
        headline: 'Through the comet\'s tail, and none the worse',
        sub: 'Cairo stays up all night; "comet pills" sell out in the Mouski',
        body: 'Cairo passed through the tail of Halley\'s comet in the early hours of yesterday without the least harm, in spite of all the alarming talk of poisonous gases. Crowds filled the rooftops and the Ezbekieh gardens until dawn, and the sellers of "comet pills" in the Mouski did a roaring trade.\n\nAt Helwan the observatory staff worked through the night, their telescopes turned on the visitor.',
        side: { headline: 'Great fireball at 2.47 a.m.', body: 'A brilliant fireball crossed the sky from north to south at 2.47 yesterday morning, lighting the desert "as bright as day" for several seconds. It was seen from Heliopolis to Helwan, where the observatory\'s wide-field camera caught its trail on a plate.' } },
      { id: 'o9', type: 'doc', style: 'memo', title: 'The doctor\'s report', by: 'p3',
        head: ['Kasr el-Aini hospital, Cairo', 'Dr. Arthur Penrose, 58. Examined 19 May 1910'],
        body: 'Death from a broken neck and a fractured skull, caused by a fall down a stone stair, at about 02:45.\n\nOn the front of his chest are two bruises the shape of two open hands, made just before death. He was pushed hard from in front.\n\nNo alcohol. His eyesight was good at a distance.' },
      { id: 'o10', type: 'doc', style: 'memo', title: 'Search of Dr. Blythe\'s rooms', by: 'p4',
        head: ['Helwan police', 'Search of Dr. Blythe\'s rooms at the observatory, 20 May 1910'],
        body: 'His grey tweed jacket hangs behind the door. The left cuff is missing one horn button; the threads are torn, not cut. The button from Dr. Penrose\'s hand matches the others exactly.\n\nIn the stove, a half-burned sheet of the observatory\'s writing paper in Dr. Penrose\'s hand. We can read: "…the photographs of the comet\'s spectrum shown by Dr. Blythe are copies of plates taken here in 1909 by another hand… I shall lay the whole matter before the Society…"' },
      { id: 'o11', type: 'doc', title: 'Page two, left on the desk', by: 'ma1',
        head: ['Found on Dr. Penrose\'s desk in the office tower', 'Page 2 of a letter. Page 1 is missing.'],
        body: '…and therefore I must ask the Society to withdraw his paper and his medal.\n\nI have told him so tonight, here in my office, and I have given him until Friday to resign quietly. I take no pleasure in it. He is a gifted man, but science cannot live on borrowed light.\n\nI remain, Sir, your obedient servant,\nA. Penrose' }
    ],
    puzzles: [
      { id: 'p1', title: 'Who could reach the tower unseen?', need: ['o2', 'o4'], kind: 'multi', opts: ['Dr. Blythe', 'Youssef', 'Mrs. Penrose', 'Ibrahim'], a: [0, 3],
        prompt: 'At 02:44 the watchman heard a cry from the tower. Who could have been there then without anyone seeing them on a path? Pick everyone.', msg: 'The police take everyone\'s statements.',
        hints: ['The darkroom and the house are joined to the tower by paths the watchman can see. Nobody passed between 02:05 and 03:10.', 'The Great Dome has its own back path to the tower, hidden behind the ridge.', 'Dr. Blythe, by the back path, and Ibrahim, whose log is only his own word about himself.'] },
      { id: 'p2', title: 'How long was the telescope alone?', need: ['o7', 'o5'], kind: 'code', len: 2, ans: ['20'],
        prompt: 'For how many minutes did the Great Dome\'s clock drive stand still during plate 17?', msg: 'You read the next morning\'s Egyptian Gazette.',
        hints: ['When the drive runs, the stars stay as dots. When it stops, they drift and draw lines.', 'Each trail is 6.0 mm long, and the stars drift 0.3 mm every minute.', '6.0 ÷ 0.3 = 20 minutes. Nobody wound the drive for twenty minutes.'] },
      { id: 'p3', title: 'Catch the lie', need: ['o6', 'o8'], kind: 'spot',
        text: 'BLYTHE: "{I was at the Great Dome from before midnight}. {I never left the eyepiece}. {It was a perfectly quiet sky, not so much as a meteor}. {Plate 17 went beautifully}."', a: 2,
        prompt: 'Which part of Dr. Blythe\'s statement does the Egyptian Gazette prove false?', msg: 'The doctor\'s report comes from Kasr el-Aini.',
        hints: ['Read the small piece at the side of the Gazette.', 'At 2.47 a fireball lit the desert "as bright as day", right above Helwan.', 'No astronomer awake under the open dome could miss it: "not so much as a meteor" is false. He was not under the dome at 2.47.'] },
      { id: 'p4', title: 'A fall, or a push?', need: ['o3', 'o9'], kind: 'multi', opts: ['Two hand-shaped bruises on his chest', 'The lantern standing upright on the top step', 'Spectacles folded in his pocket', 'A button with grey tweed in his fist', 'A steep, worn stair'], a: [0, 1, 3],
        prompt: 'Which details show that Dr. Penrose was pushed, not that he slipped? Pick all that apply.', msg: 'The police search Dr. Blythe\'s rooms.',
        hints: ['Think about what a man does with his lantern when he slips, and what he does when he faces someone.', 'The doctor found marks that only hands could make.', 'The hand bruises, the lantern set down before the struggle, and the torn button. A worn stair explains a slip, not a push.'] },
      { id: 'p5', title: 'Put the night in order', need: ['o5', 'o4', 'o8'], kind: 'order',
        items: ['Dr. Blythe begins plate 14', 'Youssef takes fresh plates to the Great Dome', 'Plate 17 begins in the Great Dome', 'The watchman hears a cry from the tower', 'The great fireball lights up the sky', 'Youssef finds the director at the foot of the stair'],
        prompt: 'Put the night of 18–19 May in the order it happened.',
        hints: ['Times you know: 01:00, 01:50, 02:30, 02:44, 02:47, 03:10.', 'The cry comes three minutes before the fireball.', 'Plate 17 starts at 02:30, before the cry; Youssef finds the body last.'] }
    ],
    questions: {
      blythe: [
        { id: 'bl1', q: 'Where were you between 02:30 and 03:00?', a: 'At the eyepiece, winding the drive every ten minutes and guiding plate 17. Where else would an astronomer be on the night of the century?' },
        { id: 'bl2', q: 'A fireball lit up the whole sky at 02:47, and you saw nothing?', need: ['p3'], a: 'I… one sees only a tiny field through the eyepiece. I must have had my eye to it.' },
        { id: 'bl3', q: 'Your button was in his hand, and his letter in your stove.', need: ['p5'], a: 'He called me to his office at midnight and read me that letter. Twenty years of work, gone, because I borrowed a few old plates nobody had looked at. At half past two I started plate 17, wound the drive, and walked down the back path to beg him once more. He would not listen. He put down his lantern to show me the door, and I… I only meant to stop him. Back in the dome I sat in the dark, shaking, and forgot the drive until the plate was over. The stars had run.' }
      ],
      youssef: [
        { id: 'yo1', q: 'Is there anything odd about the night\'s plates?', a: 'Plate 17. Look at it under my glass: the stars trail. The drive stopped while it was exposed. Dr. Blythe never lets the drive stop; he is famous for it.' },
        { id: 'yo2', q: 'What did the director think of Dr. Blythe?', a: 'Last week the director asked me to bring him the old comet plates from 1909, from the store. He spent two nights comparing them with Dr. Blythe\'s famous photographs.' }
      ],
      margaret: [
        { id: 'ma1', q: 'What was your husband writing that night?', a: 'A letter to the Society in London. He said, "Henry will not like this, but science is science." The second page is still on his desk; I could not bear to touch it.' },
        { id: 'ma2', q: 'Did you see anyone in the night?', a: 'Only Ibrahim, in his hut. I watched his lamp all night long. He never left it.' }
      ],
      ibrahim: [
        { id: 'ib1', q: 'Did you leave the hut at any time?', a: 'Never at night. The dogs would follow me and wake the whole hill. Ask the lady; she sat on her veranda all night.' },
        { id: 'ib2', q: 'What exactly did you hear?', a: 'At 02:44 a cry from the tower, then nothing. A few minutes later the whole sky went white, like a magnesium flash, and in that light I heard steps on the back path behind the ridge, quick, going up towards the dome.' }
      ]
    },
    solution: {
      culprit: 'blythe', motive: 'm1', method: 'k1', evidence: ['o2', 'o7', 'o8', 'o9', 'o10'],
      motives: [{ id: 'm1', t: 'Penrose had found that his famous comet photographs were copied, and was going to expose him' }, { id: 'm2', t: 'He wanted to be director' }, { id: 'm3', t: 'An affair with Margaret Penrose' }, { id: 'm4', t: 'Penrose refused to pay his debts' }],
      methods: [{ id: 'k1', t: 'Left the telescope, took the back path to the tower, pushed Penrose down the stair and went back to finish plate 17' }, { id: 'k2', t: 'Loosened a step of the stair earlier in the day' }, { id: 'k3', t: 'Lured him out with a forged message from the darkroom' }, { id: 'k4', t: 'Struck him in his office and carried him to the stair' }],
      story: 'Dr. Henry Blythe made his name with photographs of a comet\'s spectrum that were really copies of plates taken at Helwan in 1909 by someone else. Dr. Penrose found out, and at midnight on 19 May he called Blythe to his office and read him the letter he was sending to London.\n\nAt about 02:36, just after starting plate 17 and winding the drive, Blythe slipped down the back path, which the watchman cannot see. In the tower he pleaded; Penrose put down his lantern on the top step to show him out, and Blythe pushed him with both hands. Penrose tore a button from his cuff as he fell. Blythe was hurrying back up the hidden path when the great fireball lit the sky at 02:47, and the watchman heard his steps. In the dome he sat shaking in the dark and forgot to wind the drive until the plate was over.\n\nHe burned the first page of the letter, but missed the second, and he could not unmake the evidence of his own telescope: twenty minutes of stars, running across plate 17.'
    }
  });
})();
