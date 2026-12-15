/* Case Files case: The Leaked Exam. */
(function () {
  window.CF.add({
    id: 'exam',
    title: 'The Leaked Exam',
    diff: 'Easy', level: 1,
    era: 'Giza, 2025', setting: 'School',
    minutes: '30–40',
    blurb: 'Nine hours before the final physics exam, a photo of the paper lands in a student group chat. Thirty copies were printed. The photo shows copy 31.',
    brief: 'Sunday 1 June 2025, Nile Hills School, Giza. At 23:04 a photo of the Grade 12 physics final appeared in a student group chat. The exam, due at 08:00 on Monday, has been cancelled and 214 students must sit a new one.\n\nThe head teacher wants to know who leaked it before the new paper is printed. Read the file, get into the print server, watch the science corridor and question four people. Then name the leaker, why they did it and how.',
    suspects: [
      { id: 'sameh', name: 'Sameh Ragab', age: 41, role: 'Science lab assistant', desc: 'Prepares experiments and looks after the lab. Has the lab key. Always wears blue gloves.', look: { skin: '#b07a52', hair: '#222', hs: 3, coat: '#eeeeee', acc: 'glasses mustache' } },
      { id: 'rasha', name: 'Rasha Adel', age: 38, role: 'Physics teacher', desc: 'Wrote the exam. Also gives private lessons at a tutoring centre, like many teachers.', look: { skin: '#d9a57a', hair: '#3a2214', hs: 1, coat: '#8a3a5a', acc: 'earrings' } },
      { id: 'youssef', name: 'Youssef Hamdy', age: 17, role: 'Grade 12 student', desc: 'Posted the photo in the group chat at 23:04. Says he only forwarded it.', look: { skin: '#c9a07a', hair: '#1a1210', hs: 0, coat: '#2b4a8a', acc: '' } },
      { id: 'amal', name: 'Amal Fouad', age: 55, role: 'Print room supervisor', desc: 'Has printed every exam for 22 years. Prints, numbers and locks away each paper.', look: { skin: '#e0b896', hair: '#6b5a48', hs: 2, coat: '#5a6a4a', acc: 'glasses' } }
    ],
    evidence: [
      { id: 'x1', type: 'doc', title: 'Letter from the head teacher', stamp: 'Exam cancelled',
        head: ['Nile Hills School, office of the head teacher', 'To: the investigator', 'Monday 2 June 2025, 07:00'],
        body: 'Last night at 23:04 a photo of the Grade 12 physics final was posted in the students\' group chat "G12 Survivors". I have cancelled this morning\'s exam.\n\nOur rules: a teacher writes the paper and saves it in the shared "Exams" folder. The print room prints the copies, numbers each one ("Copy 1 / 30" and so on) and seals them in the exam safe.\n\nThe print server keeps a record of every job, but its admin screen is locked with a PIN. Our IT man, Karim, is abroad; he left the rule for the PIN on the print room door.\n\nPlease find out how this happened before we print the new paper on Thursday.',
        sign: 'Dr. Laila Shawky' },
      { id: 'x2', type: 'doc', style: 'memo', title: 'Police description of the leaked photo',
        head: ['Giza Police, cyber unit', 'Description of image posted in "G12 Survivors"', 'Monday 2 June 2025'],
        body: 'The photo shows page 1 of the Grade 12 physics final, held flat on a work surface.\n\nTop right corner, printed: "Copy 31 / 30".\n\nIn the background: the leg of a green metal stool, and a yellow sticker reading "DANGER: ACID" on a cupboard door. The thumb of the person holding the page is in a blue rubber glove. A wall clock at the edge of the picture shows about a quarter to five.\n\nThe app removed the photo\'s hidden data, so we cannot tell which phone took it.' },
      { id: 'x3', type: 'table', title: 'Exam week print order',
        caption: 'Print order form: final exams, week of 1 June 2025',
        cols: ['Grade', 'Subject', 'Copies', 'Ordered by'],
        rows: [['Grade 10', 'Biology', '120', 'M. Saad'], ['Grade 11', 'Mathematics', '96', 'H. Nasr'], ['Grade 12', 'Physics', '30', 'R. Adel']],
        note: 'Grade 12 sits physics in seven rooms of 30, so the print room makes one numbered set of 30 and the exam office photocopies it on the morning, under supervision.' },
      { id: 'x4', type: 'doc', style: 'note', title: 'Note on the print room door',
        head: ['Taped to the print room door'],
        body: 'Print server admin PIN = the total number of copies on this week\'s print order form. It changes every week, so stop writing it on the wall!\n\nKarim (IT)' },
      { id: 'x5', type: 'plan', title: 'School floor plan (ground floor)',
        rooms: [[2, 2, 30, 24, 'Print room'], [34, 2, 30, 24, 'Exam office + safe'], [66, 2, 32, 24, 'Staff room'], [2, 28, 96, 10, 'Science corridor'], [2, 40, 46, 22, 'Science lab'], [50, 40, 48, 22, 'Classrooms']],
        items: [[10, 12, 'Print room printer', 0], [46, 12, 'Exam safe', 1], [14, 52, 'Lab colour printer', 1], [30, 56, 'Computer lab-02', 1], [90, 32, 'Corridor camera', 0], [40, 46, 'Green stools', 0]],
        note: 'The corridor camera sees the science lab door. The lab is the only room with green metal stools.' },
      { id: 'x6', type: 'table', title: 'Print server log', by: 'p1',
        caption: 'Print server: jobs on Sunday 1 June 2025',
        cols: ['Time', 'File', 'Copies', 'User', 'Printer'],
        rows: [['14:20', 'PHY-G12-FINAL.pdf', '30 (numbered 1–30)', 'amal.f', 'Print room'], ['14:31', 'MATH-G11-FINAL.pdf', '96 (numbered 1–96)', 'amal.f', 'Print room'], ['14:52', 'BIO-G10-FINAL.pdf', '120 (numbered 1–120)', 'amal.f', 'Print room'], ['16:42', 'PHY-G12-FINAL.pdf', '1 (numbered 31)', 'lab-02', 'Lab colour printer'], ['16:44', 'Titration-worksheet.docx', '28', 'lab-02', 'Lab colour printer']],
        note: 'Numbering carries on from the last job of the same file. "lab-02" is the science lab computer, logged in all day.' },
      { id: 'x7', type: 'cctv', title: 'Science corridor camera', by: 'p2',
        scene: {
          cam: 'CAM 4  SCIENCE CORRIDOR', date: 'SUN 01-06-2025', start: '16:00:00', dur: 7200,
          note: 'Sunday 16:00 to 18:00. The science lab door is on the left.',
          marks: [600, 2280, 2820, 3900, 5400],
          bg: [
            ['r', 0, 0, 160, 80, '#8f9a8c'], ['r', 0, 80, 160, 10, '#4a4f4a'], ['r', 0, 58, 160, 1.4, '#6d7a6a'],
            ['r', 30, 36, 20, 44, '#3a3f3a'], ['r', 32, 38, 16, 42, '#a8b0a0'], ['r', 35, 42, 10, 10, '#6f8a99'], ['r', 30, 29, 20, 5, '#e8e8e0'], ['t', 32.2, 32.6, 'SCIENCE LAB', 2.6, '#2a3a2a'],
            ['r', 51, 44, 6, 6, '#e8c228'], ['t', 51.3, 47.6, 'ACID', 1.8, '#222'], ['r', 47.6, 58, 1.8, 3, '#bbb'],
            ['r', 64, 22, 26, 18, '#c9b98a'], ['r', 66, 24, 9, 6, '#f2f2f2'], ['r', 77, 26, 10, 8, '#e8d0d0'], ['r', 68, 32, 7, 6, '#d0e0f0'],
            ['r', 104, 40, 50, 40, '#5b7a99'], ['l', 114, 40, 114, 80, '#3d5670', 0.6], ['l', 124, 40, 124, 80, '#3d5670', 0.6], ['l', 134, 40, 134, 80, '#3d5670', 0.6], ['l', 144, 40, 144, 80, '#3d5670', 0.6]
          ],
          actors: [
            { c: '#8a3a5a', dress: 1, skin: '#d9a57a', hair: '#3a2214', h: 0.94, bag: '#d8d0b8', bagS: 1, p: [[570, -12, 80], [650, 175, 80]] },
            { c: '#eeeeee', l: '#334', sh: '#222', skin: '#b07a52', hair: '#222', h: 0.98, p: [[2240, 175, 80], [2280, 40, 80], [2284, 40, 80]] },
            { c: '#eeeeee', l: '#334', sh: '#222', skin: '#b07a52', hair: '#222', h: 0.98, bag: '#3a6ad0', bagS: 1.1, p: [[2820, 40, 80], [2826, 43, 80], [2890, 175, 80]] },
            { c: '#2b4a8a', l: '#1f2a40', sh: '#eee', skin: '#c9a07a', hair: '#1a1210', h: 0.96, bag: '#e8e8e8', bagS: 0.9, p: [[3870, -12, 80], [3950, 175, 80]] },
            { c: '#7a7a50', l: '#333', sh: '#111', skin: '#8d5a3a', hair: '#555', h: 0.95, bag: '#3a7ad0', bagS: 1.3, p: [[5370, 175, 80], [5450, -12, 80]] }
          ]
        } },
      { id: 'x8', type: 'prints', title: 'Lab: print on copy 31', by: 'yo1',
        found: { seed: 777, type: 'arch', rot: 6, label: 'Toner-smudged print on the paper copy marked "Copy 31 / 30", seized from a photocopier at Mr. Genius Academy' },
        refs: [{ name: 'Sameh Ragab', seed: 777, type: 'arch' }, { name: 'Rasha Adel', seed: 92, type: 'loop' }, { name: 'Youssef Hamdy', seed: 260, type: 'arch' }, { name: 'Amal Fouad', seed: 315, type: 'whorl' }, { name: 'Hazem Khalil (Mr. Genius)', seed: 48, type: 'loop' }],
        note: 'The print was made while the toner was still fresh, minutes after printing. Hazem Khalil\'s prints are also on the page, but only at the edges.' },
      { id: 'x9', type: 'phone', title: 'Sameh\'s messages', by: 'p4',
        owner: 'Sameh Ragab (released under warrant)', contact: 'Hazem (Mr. Genius Academy)',
        msgs: [['Thu 29 May 20:12', 'them', 'Same deal as the midterms? 40% of what the VIP channel makes.'], ['Thu 29 May 20:20', 'me', 'Physics G12 is the big one. The file goes in the shared folder on Sunday.'], ['Sun 1 Jun 16:51', 'me', 'Got it. Sent you a photo so you can start selling. Paper goes with your driver, back gate, 18:00.'], ['Sun 1 Jun 16:53', 'them', 'VIP is 500 a head. Big night for you.'], ['Sun 1 Jun 23:30', 'me', 'It\'s in a group chat!! You said VIP only!'], ['Sun 1 Jun 23:34', 'them', 'Kids talk. Relax, nobody can trace a piece of paper.']] },
      { id: 'x10', type: 'doc', style: 'post', title: 'The group chat',
        head: ['Group chat "G12 Survivors" (214 members)', 'Sunday 1 June 2025, 23:04'],
        body: 'Youssef H.: [photo of the physics paper]\nForwarded from: Mr. Genius VIP\n\nYoussef H.: guys it\'s REAL\nMariam S.: delete it!!! they\'ll cancel the exam\nYoussef H.: too late, everyone has it' },
      { id: 'x11', type: 'table', title: 'Key book', by: 'p3',
        caption: 'Caretaker\'s key book, Sunday 1 June 2025',
        cols: ['Key', 'Out', 'Back', 'Signed'],
        rows: [['Print room', '13:55', '15:30', 'A. Fouad'], ['Exam safe', '14:35', '14:40', 'A. Fouad'], ['Science lab', '07:50', '15:00', 'S. Ragab'], ['Science lab', '16:35', '16:50', 'S. Ragab'], ['Staff room', '16:05', '16:30', 'R. Adel']],
        note: 'The science lab is locked whenever nobody is working in it. There is one key.' }
    ],
    puzzles: [
      { id: 'p1', title: 'Unlock the print server', need: ['x3', 'x4'], kind: 'code', len: 3, ans: ['246'],
        prompt: 'The print server\'s admin screen wants a 3-digit PIN. What is it?', msg: 'The server shows Sunday\'s print jobs.',
        hints: ['The note on the print room door gives the rule.', 'Add up every number in the "Copies" column of the print order.', '120 + 96 + 30 = 246.'] },
      { id: 'p2', title: 'Where was copy 31 printed?', need: ['x2', 'x6'], kind: 'choice', opts: ['On the print room printer at 14:20', 'On the lab colour printer at 16:42', 'On the photocopier in the exam office'], a: 1,
        prompt: 'The leaked photo shows "Copy 31 / 30". Which printer made that copy?', msg: 'The office pulls the science corridor camera.',
        hints: ['The 14:20 job made copies 1 to 30.', 'Find the job that made a copy numbered 31.', 'The lab colour printer, at 16:42, from the lab computer.'] },
      { id: 'p3', title: 'Into the lab', need: ['x7'], kind: 'choice', opts: ['16:10', '16:38', '17:05', '17:30'], a: 1,
        prompt: 'The extra copy was printed at 16:42. Watch the corridor: at what time does someone go into the science lab just before that?', msg: 'The caretaker brings his key book.',
        hints: ['Most people only walk past the lab door.', 'Look for someone who stops at the lab door and goes in.', 'At 16:38 a man in a white lab coat goes into the lab. He comes out at 16:47 with a blue folder.'] },
      { id: 'p4', title: 'Match the print on copy 31', need: ['x8'], kind: 'choice', opts: ['Sameh Ragab', 'Rasha Adel', 'Youssef Hamdy', 'Amal Fouad', 'Hazem Khalil'], a: 0,
        prompt: 'Whose print is smudged into the fresh toner on copy 31?', msg: 'A judge allows the police to read Sameh\'s phone.',
        hints: ['The found print is an arch: waves, no circles.', 'Only Sameh and Youssef have arches. Compare the breaks in the ridges.', 'It is Sameh Ragab\'s print.'] },
      { id: 'p5', title: 'Follow the money', need: ['x9', 'yo2'], kind: 'code', len: 5, ans: ['32000'],
        prompt: 'How many Egyptian pounds did Sameh expect to make from the physics leak?',
        hints: ['The VIP channel charged 500 pounds a head, and Sameh gets 40%.', 'Youssef told you how many members the VIP channel has.', '160 members × 500 = 80,000. 40% of that is 32,000.'] }
    ],
    questions: {
      sameh: [
        { id: 'sa1', q: 'Where were you on Sunday afternoon?', a: 'In the lab until three, cleaning glassware. Then home. Alone, as always.' },
        { id: 'sa2', q: 'The extra copy was printed from the lab computer at 16:42.', need: ['p2'], a: 'Anyone can use that computer. It\'s logged in all day. Ask the students.' },
        { id: 'sa3', q: 'You signed out the lab key at 16:35. You said you went home at three.', need: ['x11'], a: 'I… forgot my folder. I went back for ten minutes. That\'s not a crime.' },
        { id: 'sa4', q: 'Your print is on copy 31, found at Mr. Genius Academy.', need: ['p4'], a: 'Hazem said nobody would ever know. It\'s one paper. They make millions off these kids, why shouldn\'t I…' }
      ],
      rasha: [
        { id: 'ra1', q: 'Who could open the exam file?', a: 'Every teacher and the lab account. It sits in the shared Exams folder. I told the head that was a terrible idea.' },
        { id: 'ra2', q: 'You give private lessons too.', a: 'At Bright Minds, yes, like half the teachers in Giza. Not Mr. Genius. Hazem has tried to hire me twice. I refused.' },
        { id: 'ra3', q: 'Look at the description of the leaked photo. Do you recognise anything?', need: ['x2'], a: 'Green stools and an acid sticker: that\'s our science lab. And the blue gloves… Sameh wears those. He\'s allergic to the normal ones.' }
      ],
      youssef: [
        { id: 'yo1', q: 'You posted the paper in the group chat at 23:04.', a: 'I forwarded it! It came from the Mr. Genius VIP channel. I paid 500 pounds like everybody else. Here, I\'ll show the police the channel.' },
        { id: 'yo2', q: 'How many people are in that VIP channel?', need: ['yo1'], a: '160. It says so at the top. Everyone who could pay.' },
        { id: 'yo3', q: 'Who runs Mr. Genius?', a: 'Mr. Hazem. He always brags that he has "friends inside every school".' }
      ],
      amal: [
        { id: 'am1', q: 'When did you print the physics exam?', a: 'At 14:20. Thirty copies, numbered. Sealed in the exam safe at 14:40. I signed out at half past three.' },
        { id: 'am2', q: 'Could anyone else print the exam?', need: ['am1'], a: 'Anyone who opens the file from the Exams folder. And the numbering carries on from the last job. That\'s why the leaked one says 31.' },
        { id: 'am3', q: 'Where were you at 16:40?', a: 'At my sister\'s in Dokki, drinking tea. Check the key book: I returned the print room key at 15:30.' }
      ]
    },
    solution: {
      culprit: 'sameh', motive: 'm1', method: 'w1', evidence: ['x8', 'x9', 'x6', 'x11', 'x7'],
      motives: [{ id: 'm1', t: 'A tutoring centre paid him a share of what it made selling the paper' }, { id: 'm2', t: 'Revenge on the head teacher' }, { id: 'm3', t: 'To help a relative pass' }, { id: 'm4', t: 'To get the physics teacher fired' }],
      methods: [{ id: 'w1', t: 'Printed an extra copy on the lab printer, photographed it and handed it to the centre\'s driver' }, { id: 'w2', t: 'Took a copy out of the exam safe' }, { id: 'w3', t: 'Photographed the paper in the print room' }, { id: 'w4', t: 'Broke into the teacher\'s email' }],
      story: 'Sameh Ragab had leaked papers to Hazem Khalil of Mr. Genius Academy before. For the physics final he was promised 40% of what Hazem\'s "VIP channel" made at 500 pounds a student.\n\nOn Sunday he signed out the lab key at 16:35, opened the exam file from the shared folder on the lab computer and printed one copy at 16:42. Because numbering carries on, it came out as "Copy 31 / 30". He photographed it in his blue gloves next to the green stools and the acid sticker, sent the photo to Hazem, and handed the paper to Hazem\'s driver. A student forwarded the photo to the class group at 23:04. His print in the fresh toner, the print log, the key book and his messages close the case.'
    }
  });
})();
