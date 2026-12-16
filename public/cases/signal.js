/* Case Files case: Signal Lost. */
(function () {
  const { strip } = window.CF;
  window.CF.add({
    id: 'signal',
    title: 'Signal Lost',
    diff: 'Hard', level: 3,
    era: 'Dubai, 2026', setting: 'Tech tower',
    minutes: '50–60',
    blurb: 'A fintech founder walks out of her tower at midnight and vanishes, hours before the vote she swore to block. At least, her badge says she walked out. Her badge was in two places at once.',
    brief: 'Friday 6 November 2026, Falcon Tower, Business Bay. Rania Saeed, 36, founder of the payments company Falcon Pay, has not been seen since Thursday night. Her badge says she left through the car park at 23:31. Her phone moved across the city and went silent at 23:58, after sending one message: "Need a few days. Don\'t wait for me."\n\nAt 09:00 this morning the board voted, without her, to sell the company. Dubai Police have opened a missing person case and given you the building\'s logs. Rania may still be alive. Find out where she is, who took her, and why, as fast as you can.',
    suspects: [
      { id: 'tariq', name: 'Tariq Mansour', age: 40, role: 'Co-founder and board chair', desc: 'Built Falcon Pay with Rania. Wanted the sale; she did not. Says he left the building at 23:05 and was home by half past eleven.', look: { skin: '#c9a07a', hair: '#1a1210', hs: 3, coat: '#7a7a80', acc: 'mustache' } },
      { id: 'maya', name: 'Maya Karam', age: 38, role: 'Head of security', desc: 'Runs the tower\'s badges and cameras. Her account made a new badge on Tuesday night.', look: { skin: '#e0b896', hair: '#3a2214', hs: 1, coat: '#1f2a3a', acc: 'glasses' } },
      { id: 'daniel', name: 'Daniel Okafor', age: 31, role: 'Lead engineer', desc: 'Brilliant, loud and owed a fortune in share options if the sale goes through. Argued with Rania in front of everyone last week.', look: { skin: '#5a3a2a', hair: '#111', hs: 0, coat: '#2f5a7a', acc: '' } },
      { id: 'sara', name: 'Sara Al-Hashimi', age: 29, role: 'Rania\'s executive assistant', desc: 'Manages Rania\'s diary, door codes and coffee. Raised the alarm at 08:00 when Rania missed their breakfast.', look: { skin: '#d9b08c', hair: '#2a1a10', hs: 2, coat: '#8a6a4a', acc: 'earrings' } }
    ],
    evidence: [
      { id: 'q1', type: 'doc', title: 'Missing person report', stamp: 'Urgent',
        head: ['Dubai Police, Bur Dubai station', 'Missing person: Rania Saeed, 36', 'Friday 6 November 2026, 10:30'],
        body: 'Reported by: Sara Al-Hashimi, executive assistant, at 08:15.\n\nMs. Saeed was last seen in her office on floor 41 of Falcon Tower at about 22:50 on Thursday. Her laptop was still open on her desk this morning. Her handbag, badge holder and phone are gone. Her car is still in her space on parking level P2.\n\nOn her desk: a café cup with the dregs of chamomile tea. Sent to the lab. Early result: a strong sleeping drug, enough to put an adult to sleep within twenty minutes.\n\nThe building logs say she left by the P2 car park gate at 23:31. Her phone sent a message at 23:50 and went off at 23:58.',
        sign: 'Capt. Khalid Al-Mansoori' },
      { id: 'q2', type: 'doc', style: 'memo', title: 'Rania\'s calendar',
        head: ['Calendar: Rania Saeed', 'Thursday 5 and Friday 6 November 2026'],
        body: 'THURSDAY\n18:00  Investor call (Singapore)\n22:30  Tariq, my office: "last talk before the vote"\n\nFRIDAY\n08:00  Breakfast with Sara\n09:00  BOARD MEETING: vote on Orbis Bank offer ($240m). I VOTE NO. No proxy, I will be there in person.\n\n(Note in Rania\'s hand, typed into the calendar on Wednesday: "If I\'m in the room, it fails 3–2.")' },
      { id: 'q3', type: 'table', title: 'Badge log, Thursday night',
        caption: 'Falcon Tower access system, Thursday 5 November 2026. Badge 0417 = R. Saeed. Badge 0233 = T. Mansour.',
        cols: ['Time', 'Reader', 'Badge', 'Direction'],
        rows: [['22:31', 'F41: Rania\'s office door', '0417 R. Saeed', 'In'], ['22:33', 'F41: Rania\'s office door', '0233 T. Mansour', 'In'], ['23:02', 'F41: Rania\'s office door', '0233 T. Mansour', 'Out'], ['23:05', 'Ground floor lobby turnstile', '0233 T. Mansour', 'Out'], ['23:14', 'F41: Rania\'s office door (inside reader)', '0417 R. Saeed', 'Out'], ['23:15', 'P2 car park pedestrian gate', '0417 R. Saeed', 'In'], ['23:31', 'P2 car park pedestrian gate', '0417 R. Saeed', 'Out']],
        note: 'Every door reader in the tower is synchronised to the same clock, to the second.' },
      { id: 'q4', type: 'doc', style: 'memo', title: 'Facilities memo: lift times',
        head: ['Falcon Tower facilities', 'Lift travel times, tested October 2026'],
        body: 'Floor 41 to P2 car park, fastest possible route (express lift to ground, change to the car park lift), door to door: 2 minutes 40 seconds.\n\nFloor 41 to P2 by the service lift (stops on every floor at night): about 3 minutes 30 seconds.\n\nFloor 41 to basement B3 by the service lift: about 4 minutes.\n\nThe stairs from floor 41 to P2: about 12 minutes.\n\nThere is no other way between floors.' },
      { id: 'q5', type: 'plan', title: 'Plan of Falcon Tower (selected floors)',
        rooms: [[2, 2, 30, 22, 'F41: Rania\'s office'], [34, 2, 30, 22, 'F41: service lobby'], [66, 2, 32, 22, 'F41: open office'], [2, 28, 46, 14, 'G: lobby and turnstiles'], [52, 28, 46, 14, 'P2: car park'], [2, 46, 96, 16, 'B3: archive cages']],
        items: [[40, 10, 'Camera F41-S', 1], [58, 16, 'Service lift', 0], [16, 34, 'Lobby camera', 0], [86, 36, 'Pedestrian gate', 1], [30, 54, 'Cages 01–20', 1]],
        note: 'The service lift runs from B3 to the roof. Rania\'s office opens onto the service lobby. The B3 archive cages hold old paper records and are hardly ever visited.' },
      { id: 'q6', type: 'cctv', title: 'Camera F41-S: service lobby', by: 'p1',
        scene: {
          cam: 'CAM F41-S  SERVICE LOBBY', date: 'THU 05-11-2026', start: '23:00:00', dur: 2400,
          note: 'Floor 41 service lobby, Thursday 23:00 to 23:40. Left: the door to Rania\'s office corridor, with a height scale on the frame. Right: the service lift.',
          marks: [180, 1080, 1445, 1500, 2100],
          bg: [
            ['r', 0, 0, 160, 80, '#b8bcc0'], ['r', 0, 80, 160, 10, '#5a5e62'], ['r', 0, 60, 160, 1.2, '#9a9ea2'],
            ['r', 18, 36, 18, 44, '#4a4e52'], ['r', 20, 38, 14, 42, '#8a9098'], ['t', 19, 33, 'OFFICES 4101–4104', 2, '#333'],
            ['r', 118, 30, 30, 50, '#6a6e72'], ['r', 120, 32, 12.6, 48, '#9aa0a6'], ['r', 133.4, 32, 12.6, 48, '#9aa0a6'], ['t', 121, 27, 'SERVICE LIFT', 2.6, '#333'], ['r', 149, 48, 3, 5, '#333'], ['c', 150.5, 50.5, 0.8, '#e05a3a'],
            ['r', 62, 18, 34, 22, '#d8dce0'], ['t', 64, 24, 'FALCON PAY', 3.4, '#1f4a7a'], ['t', 64, 30, 'Floor 41', 2.4, '#555']
          ].concat(strip(39, 80)),
          actors: [
            { c: '#5a7a6a', dress: 1, skin: '#a8754a', hair: '#222', h: 0.88, bag: '#e8e8e8', bagS: 1.2, p: [[150, -10, 80], [260, 170, 80]] },
            { c: '#7a7a80', l: '#2a2a30', sh: '#eee', hood: 1, skin: '#c9a07a', h: 0.99, p: [[1075, 128, 80], [1080, 128, 80], [1110, 30, 80], [1114, 27, 80]] },
            { c: '#7a7a80', l: '#2a2a30', sh: '#eee', hood: 1, skin: '#c9a07a', h: 0.99, bag: '#a08050', bagS: 3, p: [[1438, 27, 80], [1441, 33, 80], [1452, 33, 80], [1495, 126, 80], [1502, 128, 80]] },
            { c: '#2a3a5a', l: '#1a1a2a', hat: 'cap', hatc: '#1a1a2a', skin: '#8d5a3a', h: 0.93, p: [[2060, 170, 80], [2200, -10, 80]] }
          ]
        } },
      { id: 'q7', type: 'table', title: 'Rania\'s phone, network log',
        caption: 'Mobile network: cell towers used by Rania Saeed\'s phone, Thursday night',
        cols: ['Time', 'Cell tower', 'Event'],
        rows: [['22:40', 'Business Bay 3 (Falcon Tower)', 'Data'], ['23:20', 'Business Bay 3 (Falcon Tower)', 'Data'], ['23:36', 'Al Wasl 1', 'Moving'], ['23:44', 'Jumeirah 2', 'Moving'], ['23:50', 'Umm Suqeim 1', 'Text message sent: "Need a few days. Don\'t wait for me."'], ['23:58', 'Umm Suqeim 1', 'Phone switched off']],
        note: 'The phone moved at the speed of a car along Al Wasl Road and Jumeirah Beach Road.' },
      { id: 'q8', type: 'doc', style: 'memo', title: 'Statement of a taxi driver',
        head: ['Dubai Taxi, driver No. 4471', 'Statement taken Friday 11:10'],
        body: 'At 23:34 on Thursday a man got into my taxi at the Falcon Tower car park exit on P2. Grey hoodie, hood up, tall. He said "Jumeirah Beach Road, Umm Suqeim" and nothing else.\n\nIn the back he was using two phones: one in a black case, one in a pink case. He typed on the pink one near Umm Suqeim, then turned it off.\n\nI dropped him at 23:55 near the Umm Suqeim beach car park. He paid cash and walked inland, towards the villas.' },
      { id: 'q9', type: 'table', title: 'Badge programmer log',
        caption: 'Security office badge printer and programmer, this week',
        cols: ['Date and time', 'User account', 'Action', 'Card'],
        rows: [['Mon 2 Nov 10:14', 'm.karam', 'Print visitor badge', 'VISITOR 0112'], ['Mon 2 Nov 10:15', 'm.karam', 'Print visitor badge', 'VISITOR 0113'], ['Tue 3 Nov 19:02', 'm.karam', 'COPY staff ID onto blank card', 'VISITOR 0117 ← copied from 0417'], ['Wed 4 Nov 09:30', 'm.karam', 'Print visitor badge', 'VISITOR 0118']],
        note: 'The tower\'s badges are an old type: anyone with the programmer and a login can copy a staff ID onto a blank card in a few seconds. Card VISITOR 0117 is not in the drawer.' },
      { id: 'q10', type: 'doc', style: 'note', title: 'Maya Karam\'s boarding pass', by: 'ma1',
        head: ['Boarding pass, DXB → RUH', 'Passenger: KARAM / MAYA'],
        body: 'Flight: EK 819\nDate: Tuesday 3 November 2026\nBoarding: 18:05  Gate B12\nDeparture: 18:40\nArrival in Riyadh: 20:05\n\nScanned at the gate 18:07. Returned to Dubai: Thursday 5 November, 16:00 flight.' },
      { id: 'q11', type: 'doc', title: 'Board meeting minutes', by: 'p3', stamp: 'Approved',
        head: ['Falcon Pay Ltd., board meeting', 'Friday 6 November 2026, 09:00', 'Chair: Tariq Mansour'],
        body: 'Present: T. Mansour (chair), A. Rahimi (Gulf Ventures), J. Lee (Pacific Seed), H. Nasser (independent). Absent: R. Saeed (no proxy received; chair reports she "has gone away to clear her head").\n\nMotion: to accept the offer from Orbis Bank to buy 100% of the company for $240 million.\n\nUnder article 14 of the company\'s rules, when a director is absent without a proxy, the chair casts that director\'s vote. The chair cast Ms. Saeed\'s vote FOR.\n\nVotes for: Mansour, Saeed (by the chair), Rahimi, Nasser. Against: Lee. Carried 4–1. The sale will be signed on Sunday.' },
      { id: 'q12', type: 'table', title: 'Who owns Falcon Pay', by: 'p3',
        caption: 'Falcon Pay share register, 1 November 2026',
        cols: ['Shareholder', 'Shares', 'Wants the sale?'],
        rows: [['Rania Saeed', '30%', 'No'], ['Tariq Mansour', '15%', 'Yes'], ['Gulf Ventures', '25%', 'Yes'], ['Pacific Seed', '20%', 'No'], ['Staff share options (incl. D. Okafor 2%)', '10%', 'Mixed']],
        note: 'In a sale every shareholder is paid the same price per share.' },
      { id: 'q13', type: 'table', title: 'Service lift and archive cage log', by: 'p4',
        caption: 'Falcon Tower: service lift and B3 archive cage readers, Thursday night',
        cols: ['Time', 'Reader', 'Badge', 'Event'],
        rows: [['23:16', 'Service lift, called at P2', '0417 R. Saeed', 'P2 → F41'], ['23:25', 'Service lift, called at F41', '0417 R. Saeed', 'F41 → B3'], ['23:29', 'B3 archive cage 09', '0417 R. Saeed', 'Access refused (wrong department)'], ['23:29', 'B3 archive cage 14', '0417 R. Saeed', 'Opened, then locked 23:30'], ['23:30', 'Service lift, called at B3', '0417 R. Saeed', 'B3 → P2']],
        note: 'Cage 14 holds the legal department\'s paper archive for 2019–2021. Its last visit before Thursday was in July. The cage is locked from outside by badge.' },
      { id: 'q14', type: 'table', title: 'Staff fitness centre cards',
        caption: 'Falcon Tower staff gym, member cards (height and weight are measured at sign-up)',
        cols: ['Member', 'Height', 'Joined'],
        rows: [['Tariq Mansour', '186 cm', '2021'], ['Daniel Okafor', '172 cm', '2023'], ['Maya Karam', '165 cm', '2022'], ['Sara Al-Hashimi', '160 cm', '2024'], ['Rania Saeed', '168 cm', '2021'], ['Youssef Amin (night guard)', '169 cm', '2025']],
        note: 'Every other man who works on floor 41 is under 180 cm.' }
    ],
    puzzles: [
      { id: 'p1', title: 'Two places at once', need: ['q3', 'q4'], kind: 'choice', opts: ['22:31 office and 22:33 office', '23:02 office and 23:05 lobby', '23:14 office and 23:15 car park', '23:15 car park and 23:31 car park'], a: 2,
        prompt: 'One pair of entries in the badge log is impossible for a single card. Which?', msg: 'If badge 0417 has a twin, the cameras may show who carried it. Security pulls the floor 41 service lobby camera.',
        hints: ['Check each pair against the lift times.', 'How long does it take, at the very least, to get from floor 41 to the P2 car park?', 'Badge 0417 was on floor 41 at 23:14 and at P2 at 23:15, one minute later. The fastest trip takes 2 min 40 s. There are two cards with Rania\'s ID.'] },
      { id: 'p2', title: 'The man with the crate', need: ['q6', 'q14'], kind: 'choice', opts: ['Tariq Mansour', 'Daniel Okafor', 'Youssef Amin, the night guard', 'Maya Karam in a hoodie'], a: 0,
        prompt: 'At 23:24 a hooded figure wheels a large crate from Rania\'s corridor to the service lift. Who is it?', msg: 'Now: who made the second card?',
        hints: ['Pause where the figure stops beside the door frame and read the scale.', 'The figure is about 1.85 m tall. Compare the fitness cards.', 'Only Tariq Mansour, at 186 cm, is that tall. The guard walks past at 23:35 in uniform, at 1.69 m.'] },
      { id: 'p3', title: 'Who made the clone?', need: ['q9', 'q10', 'ma2'], kind: 'choice', opts: ['Maya Karam', 'Tariq Mansour, using Maya\'s login', 'Daniel Okafor, using Maya\'s login', 'Sara Al-Hashimi, using Rania\'s card'], a: 1,
        prompt: 'The copy of badge 0417 was made under Maya\'s account on Tuesday at 19:02. Who really made it?', msg: 'The police ask for the board minutes and the share register.',
        hints: ['Where was Maya at 19:02 on Tuesday?', 'She was in the air to Riyadh. Who else knew her password?', 'She gave it to Tariq on Monday to print visitor badges. Tariq made the copy, VISITOR 0117.'] },
      { id: 'p4', title: 'What the vote was worth', need: ['q11', 'q12'], kind: 'code', len: 2, ans: ['36'],
        prompt: 'With the sale approved, how many million dollars does Tariq receive?', msg: 'Security sends the service lift and archive cage log. The lift went down to B3.',
        hints: ['The whole company is sold for $240 million.', 'Tariq owns 15% of the shares.', '15% of 240 = 36. Tariq gets $36 million, but only because Rania missed the vote.'] },
      { id: 'p5', title: 'Find Rania', need: ['q13', 'q6'], kind: 'code', len: 2, ans: ['14'],
        prompt: 'The crate went down in the service lift. Which archive cage is Rania in? (2 digits)',
        hints: ['Follow badge 0417 in the service lift log after 23:25.', 'At B3 the card tried two cages. One refused it.', 'Cage 14 opened at 23:29 and was locked again at 23:30.'] }
    ],
    questions: {
      tariq: [
        { id: 'ta1', q: 'When did you leave the tower on Thursday?', a: 'At 23:05, through the lobby. The camera will show me. Rania was tired but fine; we agreed to disagree about the vote. I was home in Umm Suqeim by half past eleven. Ask my wife.' },
        { id: 'ta2', q: 'A man of your height wheeled a crate out of Rania\'s corridor at 23:24.', need: ['p2'], a: 'Plenty of tall men in Dubai. I was on Sheikh Zayed Road at that time. And what crate? Maintenance moves crates every night.' },
        { id: 'ta3', q: 'You had Maya\'s password, and the clone was made with her account on Tuesday.', need: ['p3'], a: 'She gave it to me for the investors\' visitor badges. I printed two on Monday. I never touched it again. Anyone could have seen it over my shoulder.' },
        { id: 'ta4', q: 'Security has opened cage 14 on B3.', need: ['p5'], a: 'Is she… she\'s all right? I only needed her to sleep through one meeting. Seven years of my life in that company and she was going to throw away $240 million out of pride. She was never in danger. I left her water. I was going to "find" her on Sunday.' }
      ],
      maya: [
        { id: 'ma1', q: 'Your account copied Rania\'s ID onto a blank card on Tuesday at 19:02.', a: 'That\'s impossible: on Tuesday evening I was on a plane to Riyadh. Here is my boarding pass. I was in the air at seven o\'clock.' },
        { id: 'ma2', q: 'Who else could use your login?', need: ['ma1'], a: 'Oh no. On Monday morning Tariq asked me to print two visitor badges for investors coming while I was away. I gave him my password. I meant to change it when I got back.' },
        { id: 'ma3', q: 'How easy is it to copy a badge?', a: 'Too easy. These are old 125 kHz cards. Put the staff card on the programmer, put a blank on, press copy. Ten seconds. I have asked for new cards for two years.' },
        { id: 'ma4', q: 'Is anything missing from your office?', need: ['q9'], a: 'Blank visitor card 0117. It\'s in the log as made, but it\'s not in the drawer, and nobody has signed it out.' }
      ],
      daniel: [
        { id: 'da1', q: 'You argued with Rania last week.', a: 'Loudly, yes. My options are worth two million if we sell. She said we could be worth ten times that in five years. She\'s probably right. I was angry, but I don\'t kidnap people.' },
        { id: 'da2', q: 'Where were you on Thursday night?', a: 'Streaming a coding session live, from my flat in Al Barsha, from ten until two. Four thousand people watched me. The recording is online with timestamps.' },
        { id: 'da3', q: 'Did you see anything on Thursday evening?', a: 'I left at nine. Tariq came up from the lobby café with two teas. He said, "Peace offering for the boss." Rania only drinks chamomile at night; everybody knows.' },
        { id: 'da4', q: 'Do you know where Tariq lives?', a: 'Umm Suqeim, five minutes from the beach. He has a barbecue there every month. Why?' }
      ],
      sara: [
        { id: 'sr1', q: 'Would Rania leave without telling you?', a: 'Never. Not the night before the vote. She wrote "I VOTE NO" in capital letters in her own calendar. And she never, ever leaves her car.' },
        { id: 'sr2', q: 'What happened at the board meeting?', a: 'Tariq read out the message from her phone, "Need a few days. Don\'t wait for me," and said she\'d gone away to think. Then he used article 14 to vote her shares. It took four minutes.' },
        { id: 'sr3', q: 'What did you find in her office this morning?', a: 'Her laptop open, her chair pushed back, the tea cup half drunk. And her shoes under the desk. Who leaves for "a few days" without their shoes?' },
        { id: 'sr4', q: 'What colour is Rania\'s phone case?', a: 'Pink. Bright pink. She says it\'s so she can never lose it.' }
      ]
    },
    solution: {
      culprit: 'tariq', motive: 'm1', method: 'w1', evidence: ['q3', 'q6', 'q9', 'q11', 'q13'],
      motives: [{ id: 'm1', t: 'With Rania absent, he could cast her vote for the $240 million sale and collect $36 million' }, { id: 'm2', t: 'Revenge for a personal quarrel' }, { id: 'm3', t: 'To steal her share options' }, { id: 'm4', t: 'A ransom from her family' }],
      methods: [{ id: 'w1', t: 'Drugged her tea, copied her badge with Maya\'s login, came back in through the car park, wheeled her in a crate to an archive cage on B3, then faked her departure with her phone in a taxi' }, { id: 'w2', t: 'Forced her into a car in the car park' }, { id: 'w3', t: 'Paid the night guard to let her out' }, { id: 'w4', t: 'Hid her in his office on floor 41' }],
      story: 'Rania Saeed held the deciding vote against selling Falcon Pay to Orbis Bank. Under article 14, if she was absent without a proxy, the chair, Tariq Mansour, would cast her vote. With the sale he would make $36 million.\n\nOn Monday Tariq borrowed Maya Karam\'s password. On Tuesday at 19:02, while Maya was in the air, he copied Rania\'s badge onto blank card VISITOR 0117. On Thursday he brought Rania a drugged chamomile tea, left by the lobby at 23:05 to be seen, then came back in through the car park with the clone at 23:15, one minute after Rania\'s real badge had been used on floor 41.\n\nHe wheeled her in a crate to the service lift at 23:24 and locked her in archive cage 14 on B3 at 23:29. Then he walked out of the car park with the clone, took a taxi with her pink phone, sent the "few days" message near his home in Umm Suqeim and switched it off. The impossible minute in the badge log, his height on camera and the programmer log bring him back to cage 14, where Rania is found alive.'
    }
  });
})();
