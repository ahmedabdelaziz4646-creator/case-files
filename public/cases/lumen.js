/* Case Files case: Closing Time at Café Lumen. */
(function () {
  const { L, strip, sway } = window.CF;
  window.CF.add({
      id: 'lumen',
      title: 'Closing Time at Café Lumen',
      diff: 'Easy', level: 1,
      era: 'Cairo, 2025', setting: 'Modern city',
      minutes: '30–40',
      blurb: 'The weekly takings vanished from a locked safe overnight. No forced entry, four suspects, one rainy Sunday.',
      brief: 'Sunday 9 March 2025, Zamalek, Cairo. When owner Nadia Fares opened Café Lumen at 07:10 on Monday, the office safe stood open and empty. EGP 184,000 in weekly takings was gone, and nothing had been forced.\n\nFour people worked at the café or could get into it this week. Read the file, break into the camera recorder, question everyone, then name the thief: who did it, why, and how.',
      suspects: [
        { id: 'omar', name: 'Omar Haddad', age: 24, role: 'Barista, closed up on Sunday', desc: 'Tall (1.90 m) and easy-going, two years at Lumen. Locked up alone on Sunday night.', look: { skin: '#c58c5c', hair: '#1a1210', hs: 0, coat: '#d9c23a', acc: 'beard' } },
        { id: 'leila', name: 'Leila Mansour', age: 31, role: 'Assistant manager', desc: 'Runs the café when Nadia is away. Sharp and ambitious, 1.62 m tall. Left at 21:15 on Sunday.', look: { skin: '#d9a57a', hair: '#2b1a12', hs: 1, coat: '#7b8590', acc: 'earrings' } },
        { id: 'karim', name: 'Karim Saleh', age: 38, role: 'Delivery driver, Golden Grain Bakery', desc: 'Drops off bread every night around 22:40. Has a key to the back lobby only.', look: { skin: '#a8714a', hair: '#111', hs: 3, coat: '#2f4f8f', acc: 'cap' } },
        { id: 'yara', name: 'Yara Nabil', age: 20, role: "Owner's niece, former cashier", desc: 'Quit two weeks ago after a row about her hours. 1.60 m tall. Still friends with some of the staff.', look: { skin: '#e0b48e', hair: '#4a2a18', hs: 2, coat: '#b0475a', acc: 'glasses' } }
      ],
      evidence: [
        { id: 'e1', type: 'doc', title: 'Police incident report', stamp: 'Open case',
          head: ['Cairo Police, Qasr El Nil district', 'Incident report no. 2025/03/1187', 'Monday 10 March 2025, 07:42'],
          body: 'Complainant: Nadia Fares, 52, owner of Café Lumen, 14 Brazil St., Zamalek.\n\nAt 07:10 the complainant opened the café by the front door. The office safe was open and empty. Missing: EGP 184,000 in banded notes (the week\'s takings) and the canvas cash bag.\n\nNo damage to doors, windows or safe. The safe opens with a 6-digit code, not a key. The back door has an alarm keypad; the alarm was armed when the complainant arrived.\n\nA camera covers the back alley. Its recorder is locked with a PIN. The security company (SecureNile) says the PIN was set to the last four digits of the café\'s landline. The complainant is too shaken to remember the number, but it is printed on the café\'s receipts.\n\nAction: get the camera footage, the alarm log and staff statements. Forensics to sweep the office and the alley bins.',
          sign: 'Sgt. Hany Ezzat' },
        { id: 'e2', type: 'receipt', title: 'Last receipt of the night',
          head: ['CAFÉ LUMEN', '14 Brazil St., Zamalek', 'Tel: +20 2 2735 1948'],
          meta: ['Sun 09/03/2025   20:58', 'Cashier: OMAR'],
          items: [['Flat white x2', '110.00'], ['Basbousa', '45.00'], ['Still water', '20.00']],
          total: 'EGP 175.00', foot: 'Thank you! Open daily 08:00–21:00' },
        { id: 'e3', type: 'doc', style: 'memo', title: 'Staff memo: new safe code',
          head: ['Memo, staff only', 'From: Nadia   To: Leila, Omar', '24 February 2025'],
          body: 'Since Yara left yesterday, I have changed the safe combination. Only Leila and I know the new code. Omar, keep using the drop slot for the till bag; you don\'t need the code for that.\n\nThe alarm code stays the same for now (SecureNile will change it next month). Do NOT share it with anyone outside the team.\n\nAlso: whoever keeps leaving their staff hoodie on the hook in the staff room, it\'s not a coat rack.',
          sign: 'N.' },
        { id: 'e4', type: 'plan', title: 'Café floor plan',
          rooms: [[2, 2, 52, 60, 'Café floor (12 tables)'], [56, 2, 20, 24, 'Office'], [78, 2, 20, 24, 'Staff room'], [56, 28, 42, 16, 'Back lobby'], [56, 46, 42, 16, 'Back alley']],
          items: [[61, 9, 'Safe', 1], [93, 8, 'Hoodie hook', 0], [76, 44, 'Back door + alarm keypad', 1], [62, 57, 'Bin', 0], [95, 49, 'CAM 2', 0], [84, 51, 'Height strip on door frame', 0]],
          note: 'The bread delivery goes into the back lobby, which has its own key. Office, staff room and café are behind the alarmed inner door.' },
        { id: 'e5', type: 'news', title: 'Neighbourhood paper, December 2024',
          paper: 'The Zamalek Weekly', date: 'Thursday 12 December 2024',
          headline: 'Café Lumen pours the best espresso in town',
          sub: 'Readers vote the Brazil Street café their favourite of 2024',
          body: 'Since opening in 2019, Café Lumen has become a fixture of Brazil Street, with its twelve marble tables and a queue out the door on weekend mornings.\n\nOwner Nadia Fares credits her team. "Leila practically runs the place," she says of assistant manager Leila Mansour, who joined in 2020. Mansour laughs and admits she dreams of "a little place with my own name over the door, one day."\n\nBarista Omar Haddad, the tallest man behind any counter in Zamalek, makes the award-winning flat white. Fares\'s niece Yara Nabil works the till at weekends.',
          side: { headline: 'Wet spring ahead', body: 'Forecasters warn of unusual spring showers across Greater Cairo, with the heaviest rain expected on Sunday nights through March.' } },
        { id: 'e6', type: 'cctv', title: 'Back-alley camera (CAM 2)', by: 'p1',
          scene: {
            cam: 'CAM 2  BACK ALLEY', date: 'SUN 09-03-2025', start: '22:30:00', dur: 6000, rain: true,
            note: 'Footage from 22:30 to 00:10. There is a height strip painted on the back door frame.',
            marks: [600, 1020, 2400, 4800, 5580],
            bg: [
              ['r', 0, 0, 160, 80, '#474c50'], ['r', 0, 80, 160, 10, '#2a2d2f'], ['r', 0, 0, 14, 90, '#1c1f21'],
              ['r', 69, 38, 18, 42, '#3a3f42'], ['r', 70, 40, 16, 40, '#6b4a33'], ['t', 72.5, 47, 'STAFF ONLY', 2.4, '#e9e2c9'],
              ['r', 86.6, 57, 1.6, 2.6, '#9ab'], ['c', 78, 34, 1.6, '#f2e6b0'],
              ['r', 24, 66, 13, 14, '#2e5d3a'], ['t', 27.5, 74, 'BIN', 3, '#cfe3d2'],
              ['r', 110, 20, 30, 18, '#3c4145'], ['l', 110, 29, 140, 29, '#2e3235', 0.6], ['l', 125, 20, 125, 38, '#2e3235', 0.6]
            ].concat(strip(89, 80)),
            actors: [
              { kind: 'van', c: '#d8d2c4', text: 'GOLDEN GRAIN', p: [[540, 190, 80], [600, 128, 80], [1020, 128, 80], [1080, 195, 80]] },
              { c: '#2f4f8f', l: '#1d2433', sh: '#111', hat: 'cap', hatc: '#b33', skin: '#a8714a', h: 1, bag: '#b8894a', bagS: 1.4, p: [[610, 114, 80], [660, 79, 80], [668, 79, 80]] },
              { c: '#2f4f8f', l: '#1d2433', sh: '#111', hat: 'cap', hatc: '#b33', skin: '#a8714a', h: 1, p: [[960, 79, 80], [1005, 114, 80]] },
              { c: '#d9c23a', l: '#222', sh: '#111', skin: '#c58c5c', hair: '#1a1210', h: 1.055, bag: '#111', bagS: 1.3, p: [[2400, 79, 80], [2440, 32, 80], [2446, 32, 80]] },
              { c: '#d9c23a', l: '#222', sh: '#111', skin: '#c58c5c', hair: '#1a1210', h: 1.055, p: [[2446, 32, 80], [2500, -12, 80]] },
              { kind: 'car', c: '#e6e6e6', p: [[4680, -30, 80], [4712, 5, 80], [5730, 5, 80], [5760, -30, 80]] },
              { c: '#8a8f96', hood: 1, l: '#2a2d33', sh: '#f4f4f4', h: 0.9, bag: '#2f8a4a', stripe: 1, p: [[4740, 14, 80], [4800, 78, 80], [4818, 78, 80]] },
              { c: '#8a8f96', hood: 1, l: '#2a2d33', sh: '#f4f4f4', h: 0.9, bag: '#2f8a4a', stripe: 1, bagS: 1.6, p: [[5580, 78, 80], [5636, 32, 80], [5660, 32, 80], [5720, 13, 80]] }
            ]
          } },
        { id: 'e7', type: 'table', title: 'Alarm system log', by: 'p2',
          caption: 'SecureNile alarm log: Café Lumen, back door keypad, Sunday 9 to Monday 10 March',
          cols: ['Time', 'Event', 'Code used'],
          rows: [['21:14', 'Inner door opened (staff leaving)', '—'], ['22:40', 'Back lobby door opened', 'Lobby key, no alarm zone'], ['22:47', 'Back lobby door closed', '—'], ['23:11', 'Alarm ARMED', 'Staff code'], ['23:51', 'Alarm DISARMED', 'Staff code'], ['23:58', 'Office door opened', '—'], ['00:02', 'Office door closed', '—'], ['00:04', 'Alarm ARMED', 'Staff code'], ['07:10', 'Alarm DISARMED (front door)', 'Owner code']],
          note: 'All employees, past and present, have shared one staff code since 2023. The owner has her own code.' },
        { id: 'e8', type: 'prints', title: 'Forensics: print on a cash band', by: 'p2',
          found: { seed: 77, type: 'loop', rot: 0, label: 'Partial print lifted from a paper cash band in the alley bin, Monday 07:55' },
          refs: [{ name: 'Omar Haddad', seed: 401, type: 'whorl' }, { name: 'Leila Mansour', seed: 77, type: 'loop' }, { name: 'Karim Saleh', seed: 233, type: 'arch' }, { name: 'Yara Nabil', seed: 31, type: 'loop' }, { name: 'Nadia Fares', seed: 902, type: 'arch' }],
          note: 'The empty canvas cash bag was in the same bin. Prints on the safe dial are smudged and useless, and Nadia and Leila touch it every day anyway.' },
        { id: 'e9', type: 'phone', title: "Leila's text messages", by: 'p5',
          owner: 'Leila Mansour (released under warrant)', contact: 'Mr. Sherif, landlord, Corniche Arcade',
          msgs: [['Thu 6 Mar 19:02', 'them', 'Ms. Leila, unit 4 is yours if the EGP 180,000 deposit is paid by Tuesday 11 March. After that it goes to the next applicant.'], ['Thu 6 Mar 19:15', 'me', 'The bank turned down my loan but I will have the money. Please hold it for me.'], ['Sun 9 Mar 23:31', 'me', 'I will bring the deposit Tuesday morning. Cash.'], ['Sun 9 Mar 23:32', 'them', 'Cash is fine. See you Tuesday.'], ['Mon 10 Mar 08:40', 'me', "Please don't mention the cash to anyone. Personal reasons."]] },
        { id: 'e10', type: 'table', title: "Leila's bank statement", by: 'p5',
          caption: 'Nile Commercial Bank: L. Mansour, February to March 2025',
          cols: ['Date', 'Description', 'Amount (EGP)', 'Balance'],
          rows: [['01 Feb', 'Salary, Café Lumen', '+14,500', '22,310'], ['12 Feb', 'Business loan application, "Mansour Coffee"', '−500 fee', '21,810'], ['20 Feb', 'Loan application DECLINED', '—', '21,810'], ['01 Mar', 'Salary, Café Lumen', '+14,500', '33,960'], ['04 Mar', 'Car payment, white Kia Picanto', '−3,200', '30,760'], ['06 Mar', 'Lease application fee, Corniche Arcade unit 4', '−2,000', '28,760']],
          note: 'Branch note, 7 March: the customer asked how to deposit "a large amount of cash" without questions.' },
        { id: 'e11', type: 'doc', style: 'post', title: "Leila's social media post", by: 'y3',
          head: ['@leila.brews', 'Saturday 8 March 2025'],
          body: '[Photo: Leila on Brazil Street, holding a new green canvas tote with a single white stripe across it.]\n\nNew bag for new beginnings. Big week coming. Some people have no idea what I\'m capable of.' },
        { id: 'e12', type: 'receipt', title: "Yara's cinema ticket", by: 'y2',
          head: ['GALAXY CINEMAS', 'Zamalek'],
          meta: ['Sun 09/03/2025', 'Paid by card: Y. NABIL'],
          items: [['Film', 'The Long Night'], ['Show', '21:45'], ['Seat', 'F7'], ['Running time', '2 h 40 min']],
          total: 'Admit one', foot: 'Scanned at the door 21:38' }
      ],
      puzzles: [
        { id: 'p1', title: 'Unlock the camera recorder', need: ['e1', 'e2'], kind: 'code', len: 4, ans: ['1948'],
          prompt: 'The recorder in the office asks for a 4-digit PIN. What is it?',
          hints: ['The police report says where the PIN comes from.', 'It is the last four digits of the café landline. Which document shows the phone number?', 'The receipt shows +20 2 2735 1948. The PIN is 1948.'] },
        { id: 'p2', title: 'Spot the break-in', need: ['e6'], kind: 'choice', opts: ['22:40', '23:10', '23:50', '00:03'], ans: ['23:50'],
          prompt: 'Watch the footage. At what time does the thief go in through the back door?', msg: 'The alarm log and the forensics report arrive.',
          hints: ['Omar locks up and leaves. Who comes after that?', 'Look for someone going in after the café is closed and the alarm is set.', 'The figure in the grey hoodie goes in at 23:50.'] },
        { id: 'p3', title: 'Read the height strip', need: ['e6'], kind: 'choice', opts: ['About 1.60 m', 'About 1.75 m', 'About 1.90 m'], ans: ['About 1.60 m'],
          prompt: 'Pause the footage while the hooded figure waits at the door (23:50). How tall are they?',
          hints: ['There is a height strip on the door frame. Pause while the figure stands by the door.', 'Compare the top of the hood with the marks. Omar at 23:10 reaches about 1.9 m.', 'The hooded figure only reaches the 1.6 m mark.'] },
        { id: 'p4', title: 'Who could open the safe?', need: ['e3'], kind: 'choice', opts: ['Nadia and Leila', 'Nadia and Omar', 'Every member of staff', 'Only Nadia'], ans: ['Nadia and Leila'],
          prompt: 'The safe was opened with its code, not forced. Who knew the new code?',
          hints: ['One document talks about the safe code changing.', 'Read the staff memo from 24 February.', 'Only Nadia and Leila know the new code.'] },
        { id: 'p5', title: 'Match the print', need: ['e8'], kind: 'choice', opts: ['Omar Haddad', 'Leila Mansour', 'Karim Saleh', 'Yara Nabil', 'Nadia Fares'], ans: ['Leila Mansour'],
          prompt: 'Compare the partial print from the cash band with the reference prints. Whose is it?', msg: 'A judge grants a warrant for Leila\'s phone and bank records.',
          hints: ['Start with the pattern type: whorl (circles), loop (a U shape) or arch (waves).', 'The found print is a loop, and only Leila and Yara have loops. Compare where the ridges break.', 'It is Leila Mansour\'s print.'] }
      ],
      questions: {
        omar: [
          { id: 'o1', q: 'Walk us through closing time.', a: 'I closed alone after Leila left at quarter past nine. Cleaned the machine, did the till, took the rubbish out and locked the back door around ten past eleven. Set the alarm like always.' },
          { id: 'o2', q: 'Do you know the safe code?', a: 'No. Only Nadia and Leila do. I put the till bag through the drop slot; it only goes one way, so you don\'t need the code.' },
          { id: 'o3', q: 'Someone in a staff hoodie went in at 23:50. Was it you?', need: ['e6'], a: 'My hoodie? I left it on the hook in the staff room. It was pouring, so I wore my yellow raincoat home. Check the video: I left in yellow.' },
          { id: 'o4', q: 'You owe money on a credit card, don\'t you?', need: ['o1'], a: 'EGP 32,000, yes. I pay it off every month. That doesn\'t make me a thief. And I\'m 1.90 m, you\'d see me ducking under that door frame.' }
        ],
        leila: [
          { id: 'l1', q: 'Where were you on Sunday night?', a: 'I left at 21:15 and went straight home. Watched a film and went to bed early.' },
          { id: 'l2', q: 'Who knows the safe code?', a: 'Nadia and me. Honestly, Omar has been talking about money a lot lately. I\'d look at him.' },
          { id: 'l3', q: 'The person on camera carried a green tote bag.', need: ['e6'], a: 'Lots of people have green bags. Is that all you have?' },
          { id: 'l4', q: 'You were texting your landlord at 23:31. You said you\'d gone to bed early.', need: ['e9'], a: '…I couldn\'t sleep, all right? I texted from bed.' },
          { id: 'l5', q: 'Your print is on a cash band from the alley bin.', need: ['p5'], a: 'I handle those bands every day! At the café, I mean. Not in a bin. I… I want a lawyer.' }
        ],
        karim: [
          { id: 'k1', q: 'What did you do at the café on Sunday?', a: 'Dropped Monday\'s bread at 22:40 in the back lobby like always. In and out in seven minutes.' },
          { id: 'k2', q: 'Do you have any codes?', a: 'Just a key to the back lobby. The inner door and the alarm? No. I\'m the bread guy.' },
          { id: 'k3', q: 'Did you see anyone in the alley?', need: ['e6'], a: 'A small white car was parked at the end of the alley with its engine off. Someone was sitting inside. Short, dark hair maybe. I didn\'t think much of it.' }
        ],
        yara: [
          { id: 'y1', q: 'Why did you quit?', a: 'Aunt Nadia and I argued about my hours. Leila took her side. She has always wanted to run the place.' },
          { id: 'y2', q: 'Where were you on Sunday night?', a: 'At the cinema with friends, the 21:45 showing. It got out after midnight. I still have the ticket, look.' },
          { id: 'y3', q: 'Has Leila said anything about leaving?', need: ['y1'], a: 'She\'s been posting about "new beginnings" for weeks. Here, look at this one.' },
          { id: 'y4', q: 'Do you know any of the codes?', a: 'The alarm code, yes, Nadia never changed it. The safe code was changed the day after I left, so no.' }
        ]
      },
      solution: {
        culprit: 'leila', motive: 'm1', method: 'w1', evidence: ['e8', 'e9', 'e10', 'e11', 'e6'],
        motives: [{ id: 'm1', t: 'She needed money for the deposit on her own café' }, { id: 'm2', t: 'Revenge for being passed over for a promotion' }, { id: 'm3', t: 'Paying off credit card debt' }, { id: 'm4', t: 'Covering up money already taken from the till' }],
        methods: [{ id: 'w1', t: "Came back after closing in Omar's staff hoodie and opened the safe with the code" }, { id: 'w2', t: 'Hid inside the café at closing time' }, { id: 'w3', t: 'Took the cash during the bread delivery' }, { id: 'w4', t: 'Forced the back door and cracked the safe' }],
        story: 'Leila Mansour needed EGP 180,000 by Tuesday for the lease on her own café after the bank turned her loan down. She left at 21:15, waited in her white car at the end of the alley, and came back at 23:50 wearing Omar\'s staff hoodie from the hook so the footage would point at him.\n\nShe used the shared alarm code and the new safe code that only she and Nadia knew, armed the alarm again at 00:04, and dumped the cash bag and bands in the alley bin, leaving her print on a band. The height strip, the green tote, her texts to the landlord and her bank records close the case.'
      }
    });
})();
