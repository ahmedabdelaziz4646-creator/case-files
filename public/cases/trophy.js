/* Case Files case: The Vanishing Cup. */
(function () {
  window.CF.add({
    id: 'trophy',
    title: 'The Vanishing Cup',
    diff: 'Easy', level: 1,
    era: 'Port Said, 2023', setting: 'Football club',
    minutes: '30–40',
    blurb: 'The night before the victory parade, the league cup disappears from a locked museum. By breakfast, the club is posting treasure-hunt clues.',
    brief: 'Friday 19 May 2023, Al-Manara Sporting Club, Port Said. The team won the league for the first time in 89 years. The cup spent the night in the club museum, ready for the afternoon parade.\n\nAt 07:30 the chairman found the glass cabinet open and empty. At 08:15 the club\'s own account announced a "cup hunt" for fans. Nobody on the board approved it. Find out who took the cup, why, and how.',
    suspects: [
      { id: 'nour', name: 'Nour El-Sayed', age: 27, role: 'Social media manager', desc: 'Turned the club page into the most-followed sports page in Egypt. Always filming, always posting.', look: { skin: '#d9a57a', hair: '#2b1a12', hs: 1, coat: '#1f7a4a', acc: 'cap' } },
      { id: 'hassan', name: 'Hassan Gaber', age: 58, role: 'Kit manager', desc: 'Thirty years washing the team\'s shirts. Carries the only master card for the kit room and the museum.', look: { skin: '#a8714a', hair: '#ccc', hs: 3, coat: '#3a3a3a', acc: 'mustache glasses' } },
      { id: 'magdy', name: 'Magdy Fahmy', age: 50, role: 'Head coach', desc: 'Won the title, then heard the board will not renew his contract. Said in public: "They can keep their cup."', look: { skin: '#c58c5c', hair: '#222', hs: 0, coat: '#1d3b2a', acc: 'beard' } },
      { id: 'rami', name: 'Rami "Zizo" Aziz', age: 22, role: 'Leader of the rival Al-Shams fans', desc: 'Posted "Enjoy it while you can" the night the title was won.', look: { skin: '#e0b896', hair: '#111', hs: 0, coat: '#222', acc: 'scarf' } }
    ],
    evidence: [
      { id: 't1', type: 'doc', title: 'Police report', stamp: 'Theft',
        head: ['Port Said Police, Al-Sharq district', 'Report no. 2023/05/2214', 'Friday 19 May 2023, 08:40'],
        body: 'Complainant: Fathi Zaki, chairman, Al-Manara Sporting Club.\n\nAt 07:30 the complainant found the league cup missing from its glass cabinet in the club museum. The cabinet was unlocked with its key, not broken. The museum door was opened at 23:41 with the kit room master card.\n\nThe master card and the cabinet key are both kept on the lanyard of the kit manager, Hassan Gaber. He says the lanyard never left the building.\n\nAt 08:15 the club\'s official account posted a "cup hunt" for fans. The chairman says the board knew nothing about it.\n\nAction: download the door log and the corridor camera, examine the cabinet, question staff.',
        sign: 'Lt. Mahmoud Selim' },
      { id: 't2', type: 'table', title: 'Museum door log',
        caption: 'Card readers: museum and kit room, Thursday 18 to Friday 19 May',
        cols: ['Time', 'Door', 'Card'],
        rows: [['18:02', 'Museum opened', 'Chairman\'s card'], ['18:10', 'Museum closed', '—'], ['22:04', 'Kit room opened', 'Kit room master (H. Gaber)'], ['23:41', 'Museum opened', 'Kit room master (H. Gaber)'], ['23:52', 'Museum closed', '—'], ['00:02', 'Kit room opened', 'Kit room master (H. Gaber)'], ['07:30', 'Museum opened', 'Chairman\'s card']],
        note: 'There is only one kit room master card. It opens the kit room and the museum.' },
      { id: 't3', type: 'plan', title: 'Club building plan',
        rooms: [[2, 2, 30, 26, 'Museum'], [34, 2, 30, 26, 'Dressing room'], [66, 2, 32, 26, 'Kit room'], [2, 30, 96, 12, 'Stand corridor'], [2, 44, 46, 18, 'Media office'], [50, 44, 48, 18, 'Main gate, street']],
        items: [[14, 14, 'Cup cabinet', 1], [46, 16, 'Bench', 0], [80, 12, 'Washing machines', 0], [12, 54, 'Media laptop', 0], [90, 34, 'Corridor camera', 0]],
        note: 'The corridor camera sees the museum door on the left and, through the bars of the main gate, part of the street on the right.' },
      { id: 't4', type: 'news', title: 'Sports paper, Thursday',
        paper: 'Port Said Sports Daily', date: 'Thursday 18 May 2023',
        headline: 'Al-Manara champions again, 89 years later',
        sub: 'The club\'s first league title since 1934 sets the city alight',
        body: 'Port Said has waited since 1934 for this. Al-Manara\'s 2–0 win on Wednesday sealed only the second league title in the club\'s history, and tomorrow\'s parade is expected to bring 100,000 fans onto the Corniche.\n\nOff the pitch, the club\'s social media manager, Nour El-Sayed, 27, has made Al-Manara the most-followed club page in Egypt. This week she signed a deal with VOLT Energy, whose yellow caps are now everywhere in the stands.\n\nNot everyone is celebrating. Coach Magdy Fahmy, whose contract the board will not renew, said only: "They can keep their cup." And rival Al-Shams fans have promised to "make the party short".',
        side: { headline: 'Parade route', body: 'Friday 16:00: from the old lighthouse, now a club storeroom, along the Corniche to the stadium.' } },
      { id: 't5', type: 'doc', style: 'post', title: 'The club\'s "cup hunt" post',
        head: ['@AlManaraSC (official)', 'Friday 19 May 2023, 08:15'],
        body: 'THE HUNT IS ON! Our league cup has gone on an adventure somewhere in Port Said. The first fan to find it wins two season tickets. Clue #1 at noon.\n\n#FindTheCup #PoweredByVOLT\n\n[38,200 shares in the first hour]' },
      { id: 't6', type: 'doc', style: 'note', title: 'Sticky note on the media laptop',
        head: ['Yellow sticky note on the media office laptop'],
        body: 'Scheduler PIN = the year we were champions for the first time.\n\n(Stop asking me, Hassan! N.)' },
      { id: 't7', type: 'table', title: 'Post scheduler history', by: 'p1',
        caption: 'Scheduling app for the club account: recent activity',
        cols: ['Written', 'By', 'Post', 'Goes out', 'Status'],
        rows: [['Tue 16 May 22:14', 'nour.media', '"THE HUNT IS ON! Our league cup has gone on an adventure…"', 'Fri 19 May 08:15', 'Published'], ['Tue 16 May 22:20', 'nour.media', '"Clue #1: Where ships once found their way home…"', 'Fri 19 May 12:00', 'Waiting'], ['Tue 16 May 22:31', 'nour.media', '"Clue #3: Look inside the brightest crate…"', 'Sun 21 May 12:00', 'Waiting'], ['Thu 18 May 15:02', 'nour.media', '"Champions! See you at the parade tomorrow"', 'Thu 18 May 18:00', 'Published']],
        note: 'Only one user can log in to this account: nour.media.' },
      { id: 't8', type: 'cctv', title: 'Stand corridor camera', by: 'p2',
        scene: {
          cam: 'CAM 1  STAND CORRIDOR', date: 'THU 18-05-2023', start: '23:30:00', dur: 7200,
          note: 'Thursday 23:30 to Friday 01:30. The museum door is on the left; the main gate is on the right.',
          marks: [660, 1320, 1780, 6000],
          bg: [
            ['r', 0, 0, 160, 80, '#3d4a42'], ['r', 0, 80, 160, 10, '#2a2f2c'], ['r', 0, 60, 118, 2, '#1f7a4a'],
            ['r', 22, 36, 18, 44, '#22281f'], ['r', 24, 38, 14, 42, '#6b5a3a'], ['r', 22, 30, 18, 5, '#e8e0c8'], ['t', 24.6, 33.6, 'MUSEUM', 2.6, '#1f3b2a'], ['r', 39.6, 56, 1.8, 3, '#9ab'],
            ['r', 56, 20, 40, 16, '#2a332d'], ['t', 60, 30, 'AL-MANARA SC', 4, '#d6c87a'],
            ['r', 118, 0, 42, 80, '#1e2328'], ['r', 118, 70, 42, 10, '#3a3f44'], ['c', 150, 18, 2, '#f2e2a0']
          ],
          fg: [['r', 117, 0, 2, 80, '#111'], ['l', 123, 28, 123, 80, '#151515', 0.8], ['l', 129, 28, 129, 80, '#151515', 0.8], ['l', 135, 28, 135, 80, '#151515', 0.8], ['l', 141, 28, 141, 80, '#151515', 0.8], ['l', 147, 28, 147, 80, '#151515', 0.8], ['l', 153, 28, 153, 80, '#151515', 0.8], ['r', 118, 26, 42, 2, '#151515']],
          actors: [
            { c: '#1f7a4a', l: '#1a3d2a', sh: '#eee', hat: 'cap', hatc: '#e8c228', skin: '#d9a57a', hair: '#2b1a12', h: 0.93, p: [[600, 112, 80], [660, 31, 80], [664, 31, 80]] },
            { c: '#1f7a4a', l: '#1a3d2a', sh: '#eee', hat: 'cap', hatc: '#e8c228', skin: '#d9a57a', hair: '#2b1a12', h: 0.93, bag: '#14402a', bagS: 2.3, p: [[1320, 31, 80], [1330, 34, 80], [1400, 112, 80]] },
            { c: '#3a3a3a', l: '#222', sh: '#111', skin: '#a8714a', hair: '#ccc', h: 0.98, bag: '#e8e8e8', bagS: 1.6, p: [[1760, -12, 80], [1840, 112, 80]] },
            { c: '#7a2430', hood: 1, l: '#222', sh: '#eee', h: 0.95, p: [[5970, 172, 78], [6000, 140, 78], [6130, 141, 78], [6160, 172, 78]] }
          ]
        } },
      { id: 't9', type: 'prints', title: 'Lab: print inside the cabinet', by: 'p3',
        found: { seed: 455, type: 'loop', rot: -8, label: 'Print on the glass shelf inside the cabinet, where the cup stood' },
        refs: [{ name: 'Nour El-Sayed', seed: 455, type: 'loop' }, { name: 'Hassan Gaber', seed: 88, type: 'whorl' }, { name: 'Magdy Fahmy', seed: 610, type: 'loop' }, { name: 'Rami Aziz', seed: 21, type: 'arch' }, { name: 'Fathi Zaki', seed: 300, type: 'arch' }],
        note: 'The shelf can only be touched when the cabinet is open. The chairman wore white gloves when he placed the cup at 18:02.' },
      { id: 't10', type: 'phone', title: 'Nour\'s messages', by: 'p4',
        owner: 'Nour El-Sayed (handed over voluntarily)', contact: 'Karim, VOLT Energy marketing',
        msgs: [['Mon 15 May 19:30', 'them', 'Board said no to the cup campaign. Shame. Your bonus would have been 500k.'], ['Mon 15 May 19:41', 'me', 'Who says the board has to know?'], ['Wed 17 May 23:05', 'them', 'If #FindTheCup trends number one for 24 hours, the bonus is yours. I know nothing.'], ['Thu 18 May 23:58', 'me', 'Done. It\'s at the old lighthouse store, in the VOLT crate. Clue 3 leads there on Sunday.'], ['Fri 19 May 09:40', 'them', 'POLICE?? This was not the plan.'], ['Fri 19 May 09:41', 'me', 'Stay calm. We\'re trending.']] }
    ],
    puzzles: [
      { id: 'p1', title: 'Log in to the scheduler', need: ['t4', 't6'], kind: 'code', len: 4, ans: ['1934'],
        prompt: 'The media laptop\'s scheduling app asks for a 4-digit PIN. What is it?', msg: 'The scheduler\'s history opens.',
        hints: ['The sticky note says where the PIN comes from.', 'When were Al-Manara champions for the first time? The sports paper says.', 'The first title was in 1934.'] },
      { id: 'p2', title: 'When was the hunt planned?', need: ['t5', 't7'], kind: 'choice', opts: ['Friday morning, after the cup was found missing', 'Thursday afternoon, after training', 'Tuesday night, two days before the cup vanished'], a: 2,
        prompt: 'The "cup hunt" went out at 08:15 on Friday. When was it written?', msg: 'This was planned. Security hands over the corridor camera.',
        hints: ['Look at the "Written" column, not "Goes out".', 'The hunt post was written on Tuesday 16 May at 22:14.', 'Tuesday night: before anyone could have known the cup would go missing.'] },
      { id: 'p3', title: 'Carried out', need: ['t8'], kind: 'choice', opts: ['23:41', '23:52', '23:59', '01:10'], a: 1,
        prompt: 'Watch the corridor. At what time is the cup carried out of the museum?', msg: 'The lab sends the print from inside the cabinet.',
        hints: ['Someone goes in at 23:41. Watch the door after that.', 'Look for the same person coming out with something bulky.', 'At 23:52 the figure in the yellow cap leaves the museum with a big green kit bag.'] },
      { id: 'p4', title: 'Match the print on the shelf', need: ['t9'], kind: 'choice', opts: ['Nour El-Sayed', 'Hassan Gaber', 'Magdy Fahmy', 'Rami Aziz', 'Fathi Zaki'], a: 0,
        prompt: 'Whose print is on the glass shelf inside the cabinet?', msg: 'Nour hands over her phone.',
        hints: ['The found print is a loop, turned slightly.', 'Only Nour and Magdy have loops. Compare where the ridges break.', 'It is Nour El-Sayed\'s print.'] },
      { id: 'p5', title: 'Find the cup', need: ['t7', 't10'], kind: 'choice', opts: ['In the coach\'s car', 'In the old lighthouse storeroom', 'At the rival club\'s ground', 'At the bottom of the canal'], a: 1,
        prompt: 'Use the waiting clues and the messages. Where is the cup hidden?',
        hints: ['Clue #1 talks about where ships found their way home.', 'Nour\'s 23:58 message names the place.', 'The old lighthouse, now a club storeroom, inside the VOLT crate.'] }
    ],
    questions: {
      nour: [
        { id: 'n1', q: 'Why did you post a treasure hunt 45 minutes after the cup went missing?', a: 'The fans were going to panic. I made it fun. That\'s my job: turn bad news into good content.' },
        { id: 'n2', q: 'The scheduler shows you wrote that post on Tuesday night.', need: ['p2'], a: 'A draft. An old idea the board turned down. It went out by mistake. Coincidence.' },
        { id: 'n3', q: 'The person on camera wears a yellow VOLT cap like yours.', need: ['t8'], a: 'VOLT gave away five thousand of those caps this week. Half of Port Said has one.' },
        { id: 'n4', q: 'Your print is on the shelf inside the locked cabinet.', need: ['p4'], a: 'It\'s a campaign! The cup is perfectly safe! Nobody was supposed to call the police…' }
      ],
      hassan: [
        { id: 'h1', q: 'Where were your card and key last night?', a: 'On my lanyard. Well… I hung it on the dressing room bench from ten till midnight while I washed the kits. It was there when I came back.' },
        { id: 'h2', q: 'Who was in the dressing room while you washed the kits?', need: ['h1'], a: 'The coach, for a while. And Nour, taking photos of the shirts for the parade. She\'s always in there with her camera.' },
        { id: 'h3', q: 'You retire next month on a small pension.', a: 'Thirty years and a small pension, yes. And I\'m proud of every one of those years. I would never touch that cup.' }
      ],
      magdy: [
        { id: 'mg1', q: 'Where were you last night?', a: 'In my office until half past eleven writing my resignation letter. Then home. My wife can tell you.' },
        { id: 'mg2', q: 'You said "they can keep their cup".', a: 'I was angry. I want my job, not their piece of metal.' },
        { id: 'mg3', q: 'Did you see anyone near Hassan\'s lanyard?', need: ['h2'], a: 'Nour. Around half past ten. She picked it up off the bench. She said she was moving it out of the photo.' }
      ],
      rami: [
        { id: 'r1', q: 'You posted "Enjoy it while you can".', a: 'Football talk. You\'re going to arrest every fan who talks?' },
        { id: 'r2', q: 'You are on camera by the main gate at 01:10.', need: ['t8'], a: 'I sprayed our club\'s name on their wall, fine. I never got inside. The gate was locked.' },
        { id: 'r3', q: 'Did you see anyone else around the club?', need: ['r2'], a: 'Earlier, around midnight, a woman in a yellow cap drove off in a little red Fiat. Big green bag on the back seat.' }
      ]
    },
    solution: {
      culprit: 'nour', motive: 'm1', method: 'w1', evidence: ['t7', 't9', 't10', 't8'],
      motives: [{ id: 'm1', t: 'A sponsor promised her a bonus if a fake "cup hunt" went viral' }, { id: 'm2', t: 'To get the coach sacked' }, { id: 'm3', t: 'To humiliate the club for its rivals' }, { id: 'm4', t: 'To sell the cup for its silver' }],
      methods: [{ id: 'w1', t: 'Took Hassan\'s lanyard from the bench, opened the museum at 23:41 and carried the cup out in a kit bag' }, { id: 'w2', t: 'Broke the glass cabinet during the night' }, { id: 'w3', t: 'Climbed the main gate at 01:10' }, { id: 'w4', t: 'Hid in the museum before it was locked' }],
      story: 'The board turned down VOLT Energy\'s "cup hunt" campaign, but VOLT\'s marketing man promised Nour El-Sayed a 500,000 bonus if it trended anyway. On Tuesday night she wrote the hunt post and its clues in the scheduler.\n\nOn Thursday she took Hassan\'s lanyard from the dressing room bench, opened the museum at 23:41 and left at 23:52 with the cup in a green kit bag. She put the lanyard back, drove the cup to the old lighthouse storeroom and hid it in a VOLT crate. Her print inside the cabinet, the scheduler history and her messages close the case. The cup was home in time for the parade.'
    }
  });
})();
