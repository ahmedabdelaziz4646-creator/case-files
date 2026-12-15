/* Case Files: case data. Every case is plain data read by app.js. */
(function () {
  // Height strip painted on a door frame: 20 units per metre, from 1.5 m to 2.0 m.
  const strip = (x, g) => {
    const a = [['r', x - 1, g - 42, 3.4, 42, '#e9e2c9']];
    for (let cm = 150; cm <= 200; cm += 10) {
      const y = g - (cm / 100) * 20;
      a.push(['l', x - 1, y, x + 2.4, y, '#1b1b1b', 0.5], ['t', x + 3, y + 0.7, (cm / 100).toFixed(1), 1.9, '#e9e2c9']);
    }
    for (let cm = 155; cm <= 195; cm += 10) { const y = g - (cm / 100) * 20; a.push(['l', x - 1, y, x + 0.6, y, '#1b1b1b', 0.3]); }
    return a;
  };
  // A performer swaying on the spot between two times.
  const sway = (x, y, t0, t1, amp, per) => {
    const p = [];
    for (let t = t0, i = 0; t <= t1; t += per, i++) p.push([t, x + (i % 2 ? amp : -amp), y]);
    return p;
  };

  const CASES = [
    /* ------------------------------------------------------------------ */
    {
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
    },

    /* ------------------------------------------------------------------ */
    {
      id: 'lantern',
      title: 'Death at the Blue Lantern',
      diff: 'Medium', level: 2,
      era: 'Port Harrow, 1947', setting: 'Classic noir',
      minutes: '45–60',
      blurb: 'A nightclub owner is found shot in his locked office. The police call it suicide. The inspector isn\'t so sure.',
      brief: 'Saturday night, 15 November 1947. The Blue Lantern is packed for Ruby Vale\'s late set. At 01:15 the owner, Victor Crane, is found dead in his office with his own revolver in his hand.\n\nThe officer on the scene calls it suicide. Inspector Hale doesn\'t believe it and has handed you the file. Find out what really happened, who did it, why, and how.',
      suspects: [
        { id: 'frank', name: 'Frank Doyle', age: 45, role: 'Club manager', desc: 'Has kept the Blue Lantern\'s books since the day it opened. Neat, quiet, always in a dark pinstripe suit.', look: { skin: '#e0b896', hair: '#6b5a48', hs: 0, coat: '#2b2b3a', acc: 'tie mustache' } },
        { id: 'ruby', name: 'Ruby Vale', age: 29, role: 'Headline singer', desc: 'The voice that fills the club every night. Rumoured to be leaving for a club in Chicago.', look: { skin: '#f0cdb0', hair: '#7a1f1a', hs: 1, coat: '#b3262e', acc: 'earrings' } },
        { id: 'margaret', name: 'Margaret Crane', age: 41, role: "Victor's wife", desc: 'Arrived at the club after one in the morning and found the body with Ruby.', look: { skin: '#e8c4a4', hair: '#d8c08a', hs: 2, coat: '#3c5a52', acc: 'earrings' } },
        { id: 'sal', name: 'Salvatore "Sal" Moretti', age: 50, role: 'Moneylender', desc: 'Lends money to people the banks won\'t touch. Came to see Victor about a debt.', look: { skin: '#c9a07a', hair: '#222', hs: 3, coat: '#6f6f6f', acc: 'fedora' } }
      ],
      evidence: [
        { id: 'f1', type: 'doc', title: 'Police report: Inspector Hale', stamp: 'Suspicious death',
          head: ['Port Harrow Police Department', 'Homicide desk, Inspector R. Hale', 'Sunday 16 November 1947, 01:40'],
          body: 'Deceased: Victor Crane, 52, owner of the Blue Lantern nightclub, 9 Harbour Street.\n\nFound at 01:15 in his office at the end of the back corridor by his wife, Margaret Crane, and the singer Ruby Vale. Single gunshot wound to the RIGHT temple. A .38 revolver, registered to the deceased and normally kept in his desk drawer, was in his RIGHT hand.\n\nOn the desk: the club\'s account book, open; a whiskey glass, half full; and a second glass with a trace of rye. The desk drawer has a 3-digit combination lock. Nobody heard the shot. The band played until 00:45.\n\nThe attending officer\'s first impression: suicide. I am not satisfied. Hold all staff for questioning.',
          sign: 'Insp. R. Hale' },
        { id: 'f2', type: 'doc', style: 'memo', title: "Coroner's first note",
          head: ['Office of the Coroner', 'Preliminary note: V. Crane'],
          body: 'Time of death: between 00:30 and 01:00.\n\nContact wound to the right temple, consistent with a .38 fired at very close range. No other injuries. Alcohol present.\n\nFor the inspector: the right hand shows no writing callus. The left hand has a pronounced writer\'s callus on the middle finger.',
          sign: 'Dr. A. Whitlock' },
        { id: 'f3', type: 'news', title: 'Newspaper profile of Victor, 1946',
          paper: 'The Harbour Gazette', date: 'Saturday, March 9, 1946',
          headline: 'The Southpaw of Harbour Street',
          sub: 'Victor Crane on music, money and the night the Blue Lantern opened',
          body: 'Ask Victor Crane how the Blue Lantern began and he\'ll give you the exact minute: "A quarter past nine, New Year\'s Eve, 1938. Nine-fifteen sharp the doors opened and the band played."\n\nCrane signs every contract with his left hand ("my mother tried to fix it, the nuns tried, the Army tried") and still plays left-handed tennis at the harbour club on Sundays.\n\nHe credits his long-time manager Frank Doyle, "the man who has kept my books since day one," and his star singer Ruby Vale for the club\'s success. "I trust Frank with every dollar," Crane says. "Numbers are his business. Music is mine."',
          side: { headline: 'Harbour Club tennis', body: 'In Sunday\'s doubles, V. Crane, playing left-handed as ever, and partner J. Pell won 6–3, 6–4. The club thanks the Blue Lantern for the trophy.' } },
        { id: 'f4', type: 'table', title: "Doorman's book",
          caption: 'Doorman\'s book, Saturday 15 November 1947 (guests and visitors only; staff are not logged)',
          cols: ['Time', 'Name', 'In / out', 'Remark'],
          rows: [['22:05', 'Mr. & Mrs. Gould', 'In', 'Table 4'], ['23:28', 'Mr. S. Moretti', 'In', 'To see Mr. Crane'], ['00:15', 'Mr. S. Moretti', 'Out', 'Took a cab to Lucky\'s diner'], ['00:52', 'Party of six', 'Out', ''], ['01:04', 'Mrs. M. Crane', 'In', 'Arrived by cab'], ['01:20', 'Police', 'In', 'Called by Miss Vale']],
          note: 'The back door to the alley is bolted from inside at 22:00 every night. It was still bolted when the police arrived.' },
        { id: 'f5', type: 'doc', style: 'note', title: "Ruby's set list",
          head: ['Ruby Vale, late set', 'Saturday 15 November'],
          body: '00:00  Harbour Lights\n00:07  Blue Moon over Dock Street\n00:15  Ain\'t Nobody\'s Business\n00:22  Lantern Swing\n00:30  Lady in Grey\n00:38  Thunder on Harbour Street (finale)\n          00:39 to 00:43: Joey\'s drum solo, FULL VOLUME, four minutes\n00:44  Bows. Off by 00:45.\n\nJoey, don\'t hold back on the solo this time! R.' },
        { id: 'f6', type: 'plan', title: 'Club floor plan',
          rooms: [[2, 2, 60, 60, 'Main room'], [4, 4, 24, 14, 'Stage'], [38, 44, 22, 14, 'Bar'], [30, 4, 28, 8, 'Balcony'], [64, 26, 34, 8, 'Back corridor'], [76, 2, 22, 22, "Victor's office"], [64, 36, 16, 26, 'Cellar stairs'], [82, 36, 16, 26, 'Back door (bolted)']],
          items: [[87, 11, 'Desk + body', 1], [63, 30, 'Corridor door', 1], [6, 58, 'Front door, doorman', 0], [44, 8, 'Newsreel camera', 0]],
          note: 'The only way to the office is through the corridor door next to the bar.' },
        { id: 'f7', type: 'doc', style: 'note', title: 'Note on the desk blotter',
          head: ['Found on Victor\'s desk blotter'],
          body: 'Drawer: same numbers as the night we opened. Hour, then minutes.\n\n(The handwriting slants sharply to the left.)' },
        { id: 'f8', type: 'table', title: "Victor's notes on the account book", by: 'p1',
          caption: 'Found in the locked drawer: Victor\'s private notes on the club account book',
          cols: ['Date', 'Entry in the account book', 'Initialled', 'Victor\'s note'],
          rows: [['2 Aug', 'Repairs to stage lights, $1,200', 'F.D.', 'No repairs done. Asked the electrician.'], ['13 Sep', 'Extra liquor order, $850', 'F.D.', 'Supplier never got it.'], ['4 Oct', 'New band uniforms, $1,400', 'F.D.', 'The band wears their own suits!'], ['1 Nov', 'Licence renewal fee, $750', 'F.D.', 'Licence already paid in June.'], ['8 Nov', 'Piano tuning, $40', 'R.V.', 'Fine. Ruby arranged it, receipt seen.']],
          note: 'Underlined twice at the bottom: "Every one of them signed off by F. See Gil on Monday."' },
        { id: 'f9', type: 'doc', style: 'telegram', title: 'Telegram to the attorney', by: 'p1',
          head: ['Western Cable Company', 'Sent Friday 14 November 1947, 16:20', 'To: Gilbert Ames, Attorney at Law'],
          body: 'FOUND THEFT IN CLUB BOOKS STOP SOMEONE CLOSE STOP MEET MONDAY TEN AM BRING POLICE STOP TELL NOBODY STOP VICTOR CRANE' },
        { id: 'f10', type: 'cctv', title: 'Newsreel film from the balcony', by: 'p3',
          scene: {
            style: 'reel', cam: 'REEL 3  THE BLUE LANTERN', date: '15.XI.1947', start: '00:10:00', dur: 2400, clock: [90, 15, 7],
            note: 'A newsreel crew was filming "Nights of Port Harrow" from the balcony. The wall clock is in the shot. The reel runs out at 00:50.',
            marks: [120, 240, 300, 1620, 2160],
            bg: [
              ['r', 0, 0, 160, 80, '#3b302a'], ['r', 0, 80, 160, 10, '#221a16'],
              ['r', 2, 6, 62, 56, '#2a211d'], ['r', 2, 6, 7, 56, '#5a1e22'], ['r', 57, 6, 7, 56, '#5a1e22'], ['r', 2, 62, 62, 4, '#4a3426'],
              ['r', 11, 52, 14, 10, '#141414'], ['c', 46, 58, 3, '#7a6a55'], ['c', 52, 59, 2.4, '#7a6a55'],
              ['r', 140, 38, 15, 42, '#1f1814'], ['r', 141.5, 33, 12, 4, '#cdbb92'], ['t', 142.4, 36, 'OFFICE', 2.6, '#1f1814'],
              ['r', 96, 64, 38, 16, '#4a3326'], ['t', 110, 74, 'BAR', 3.4, '#cdbb92'],
              ['r', 98, 52, 2, 6, '#6d8a6a'], ['r', 102, 51, 2, 7, '#8a6d4a'], ['r', 106, 52, 2, 6, '#6d6d8a'], ['r', 96, 58, 38, 1, '#5d4636']
            ],
            fg: [['c', 20, 90, 6, '#120d0b'], ['c', 34, 91, 7, '#120d0b'], ['c', 58, 90, 6, '#120d0b'], ['c', 76, 91, 7, '#120d0b'], ['c', 150, 90, 6, '#120d0b']],
            actors: [
              { c: '#b3262e', dress: 1, skin: '#f0cdb0', hair: '#7a1f1a', h: 0.95, p: sway(32, 62, 0, 2100, 1.4, 30).concat([[2130, 4, 62]]) },
              { c: '#262626', skin: '#c9a07a', hair: '#111', h: 0.82, p: [[0, 50, 62], [2400, 50, 62]] },
              { c: '#7b7b7b', w: 1.3, hat: 'fedora', hatc: '#2c2c2c', skin: '#c9a07a', h: 1, p: [[0, 88, 80], [200, 88, 80], [300, -12, 80]] },
              { c: '#5a4a3a', skin: '#d9b08c', hair: '#3a2a1a', h: 0.97, p: [[0, 126, 80], [1200, 124, 80], [2400, 127, 80]] },
              { c: '#eeeeee', l: '#222', tray: 1, skin: '#c58c5c', hair: '#111', h: 0.95, p: [[0, 104, 80], [90, 104, 80], [120, 147, 80], [124, 147, 80]] },
              { c: '#eeeeee', l: '#222', skin: '#c58c5c', hair: '#111', h: 0.95, p: [[240, 147, 80], [270, 108, 80], [2400, 108, 80]] },
              { c: '#2b2b3a', pin: 1, skin: '#e0b896', hair: '#6b5a48', h: 1, p: [[0, 118, 80], [1500, 118, 80]] },
              { c: '#2b2b3a', pin: 1, glass: 1, skin: '#e0b896', hair: '#6b5a48', h: 1, p: [[1500, 118, 80], [1530, 120, 80], [1620, 147, 80], [1624, 147, 80]] },
              { c: '#2b2b3a', pin: 1, skin: '#e0b896', hair: '#6b5a48', h: 1, p: [[2160, 147, 80], [2200, 116, 80], [2400, 116, 80]] }
            ]
          } },
        { id: 'f11', type: 'table', title: "Frank Doyle's bank deposits", by: 'p2',
          caption: 'Port Harrow Savings Bank: deposits to the account of F. Doyle, 1947',
          cols: ['Date', 'Deposit', 'Paid in as'],
          rows: [['4 Aug', '$1,200', 'Cash'], ['15 Sep', '$850', 'Cash'], ['6 Oct', '$1,400', 'Cash'], ['3 Nov', '$750', 'Cash']],
          note: 'Mr. Doyle\'s salary is paid by cheque on the 1st of each month: $260.' },
        { id: 'f12', type: 'doc', title: "Victor's life insurance policy", by: 'm2',
          head: ['Atlantic Mutual Life', 'Policy no. 55-10294', 'Insured: Victor Crane   Beneficiary: Margaret Crane'],
          body: 'Sum assured: $50,000.\n\nClause 7 (exclusions): No sum is payable if the insured dies by his own hand, whether sane or insane, within five years of the policy date.\n\nPolicy date: 2 January 1945.' },
        { id: 'f13', type: 'prints', title: 'Police lab: prints from the office', by: 'p3',
          found: { seed: 512, type: 'loop', rot: 18, label: 'Clear print on the rye glass found on Victor\'s desk' },
          refs: [{ name: 'Frank Doyle', seed: 512, type: 'loop' }, { name: 'Salvatore Moretti', seed: 640, type: 'whorl' }, { name: 'Ruby Vale', seed: 77, type: 'arch' }, { name: 'Margaret Crane', seed: 118, type: 'loop' }, { name: 'Victor Crane', seed: 9, type: 'whorl' }],
          note: 'The revolver carries only Victor\'s prints, oddly few and neat, as if it had been wiped and pressed into his hand. The whiskey glass has Victor\'s prints only.' },
        { id: 'f14', type: 'doc', style: 'memo', title: "Bartender's statement", by: 'p4',
          head: ['Statement of Leo Banks, head bartender', 'Taken 02:30, 16 November 1947'],
          body: 'Mr. Doyle wasn\'t behind my bar during the finale, whatever he says. Around half past twelve he poured himself a rye, his usual, and carried it off toward the back corridor.\n\nI didn\'t see him again until ten to one. He came up to the bar sweating, no glass, and ordered a double. His hands were shaking so badly he spilled it. Said it was the heat.',
          sign: 'L. Banks' },
        { id: 'f15', type: 'doc', style: 'note', title: "Victor's IOU to Sal", by: 's2',
          head: ['I.O.U.'],
          body: 'I, Victor Crane, owe Salvatore Moretti the sum of three thousand dollars ($3,000), to be repaid in full on or before 1 December 1947.\n\nSigned: V. Crane (the signature slants to the left)\n2 September 1947' }
      ],
      puzzles: [
        { id: 'p1', title: 'Open the desk drawer', need: ['f3', 'f7'], kind: 'code', len: 3, ans: ['915'],
          prompt: 'Victor\'s drawer has a 3-digit combination lock. What is the combination?',
          hints: ['The note on the blotter says the numbers come from the night the club opened.', 'The newspaper profile gives the exact time the doors opened.', '"A quarter past nine": 9 and 15. Enter 915.'] },
        { id: 'p2', title: 'Count the missing money', need: ['f8'], kind: 'code', len: 4, ans: ['4200'],
          prompt: 'Add up the fake entries Victor found in the account book. How many dollars are missing?', msg: 'The bank releases Frank Doyle\'s deposits.',
          hints: ['Leave out the entry Victor marked as fine.', 'Only the four entries initialled F.D. are fake.', '1,200 + 850 + 1,400 + 750 = 4,200.'] },
        { id: 'p3', title: 'Suicide or murder?', need: ['f1', 'f2'], kind: 'choice', opts: ['Suicide', 'Murder made to look like suicide', 'An accident while cleaning the gun'], ans: ['Murder made to look like suicide'],
          prompt: 'The gun was in Victor\'s right hand and the wound is on the right side. What really happened?', msg: 'Police open a murder inquiry. A newsreel crew hands in their film and the lab sends its print results.',
          hints: ['Was Victor right-handed?', 'The coroner (and the newspaper) say Victor did everything with his left hand.', 'A left-handed man would not shoot himself in the right temple with his right hand. It was murder.'] },
        { id: 'p4', title: 'Who went down the corridor?', need: ['f10'], kind: 'choice', opts: ['00:12', '00:15', '00:37', '00:46'], ans: ['00:37'],
          prompt: 'Watch the film. At what time does someone go into the back corridor just before the finale and stay there until it ends?',
          hints: ['The finale runs from 00:38 to 00:44.', 'Watch the office corridor door on the right, just before the finale.', 'The man in the dark suit goes in at 00:37 and comes back out at 00:46.'] },
        { id: 'p5', title: 'Match the print on the glass', need: ['f13'], kind: 'choice', opts: ['Frank Doyle', 'Salvatore Moretti', 'Ruby Vale', 'Margaret Crane', 'Victor Crane'], ans: ['Frank Doyle'],
          prompt: 'Whose print is on the rye glass from Victor\'s desk?',
          hints: ['The found print is turned slightly. Start with the pattern type.', 'It is a loop, and only Frank and Margaret have loops. Look where the ridges break.', 'It is Frank Doyle\'s print.'] }
      ],
      questions: {
        frank: [
          { id: 'fr1', q: 'Where were you during Ruby\'s last number?', a: 'Behind the bar, counting the night\'s takings. Ask anyone.' },
          { id: 'fr2', q: 'When did you last see Victor?', a: 'Around eleven. He was in a mood and shut himself in the office. I didn\'t go near him after that.' },
          { id: 'fr3', q: 'Victor wired his attorney about theft from the books.', need: ['f9'], a: 'Theft? Must have been one of the waiters. I\'ve kept those books spotless for nine years.' },
          { id: 'fr4', q: 'The bartender says you came to the bar at ten to one, sweating. Not before.', need: ['f14'], a: 'It was hot in there, big crowd. So I was down in the cellar checking stock. What of it?' },
          { id: 'fr5', q: 'Your fingerprint is on the rye glass on Victor\'s desk.', need: ['p5'], a: '…All right. I went in. We argued about the books. But he was alive when I left, I swear it!' }
        ],
        ruby: [
          { id: 'r1', q: 'Where were you between midnight and one?', a: 'On that stage until a quarter to one, in front of two hundred people. Then I changed and went to collect my pay.' },
          { id: 'r2', q: 'Did you hear anything during the finale?', a: 'During Joey\'s drum solo? You couldn\'t have heard a cannon. Though… I thought I saw the corridor door swing just as the drums started.' },
          { id: 'r3', q: 'You wanted out of your contract.', a: 'Victor was a tough boss, and yes, I want to sign with a club in Chicago. He\'d agreed to let me go in January. Ask Margaret.' }
        ],
        margaret: [
          { id: 'mg1', q: 'Where were you tonight?', a: 'At my sister\'s on Dover Street until a quarter to one. Then a cab here. The driver will remember me; I tipped badly.' },
          { id: 'm2', q: 'Did Victor have life insurance?', a: 'Fifty thousand dollars. I know how that sounds. Here, read it yourself.' },
          { id: 'mg3', q: 'The policy pays nothing for a suicide.', need: ['f12'], a: 'Exactly. Whoever made it look like Victor shot himself robbed me too. I would never have done it that way. I would never have done it at all.' },
          { id: 'mg4', q: 'Was Victor worried about anything?', a: 'The books. He said the numbers didn\'t add up and he\'d "deal with it on Monday". He trusted Frank with everything.' }
        ],
        sal: [
          { id: 's1', q: 'Why were you here tonight?', a: 'Victor owed me three grand, due December first. We talked, friendly. I left at a quarter past twelve, ask the doorman.' },
          { id: 's2', q: 'Can you prove the debt?', a: 'Here\'s his IOU. A dead man doesn\'t pay, detective. I wanted Victor healthy.' },
          { id: 's3', q: 'Did you see anyone near the office corridor?', need: ['f10'], a: 'Benny the waiter, taking Victor a fresh drink just before I left. Victor was fine then, shouting about numbers.' }
        ]
      },
      solution: {
        culprit: 'frank', motive: 'm1', method: 'w1', evidence: ['f13', 'f10', 'f14', 'f8', 'f11', 'f9'],
        motives: [{ id: 'm1', t: 'Victor found out he was stealing and was going to the police' }, { id: 'm2', t: 'To collect the life insurance' }, { id: 'm3', t: 'To get out of a contract' }, { id: 'm4', t: 'Over an unpaid debt' }],
        methods: [{ id: 'w1', t: 'Shot him during the drum solo, then put the gun in his right hand to fake a suicide' }, { id: 'w2', t: 'Poisoned his whiskey' }, { id: 'w3', t: 'Shot him through the window from the alley' }, { id: 'w4', t: 'Killed him after the club closed' }],
        story: 'Frank Doyle had been stealing from the club for months: four fake entries worth $4,200, all paid into his own bank account in cash. When Victor found them and wired his attorney to bring the police on Monday, Frank had two days.\n\nAt 00:37 he carried his rye down the back corridor, took Victor\'s revolver from the desk and waited for Joey\'s four-minute drum solo to cover the shot. He pressed the gun into Victor\'s right hand to fake a suicide, forgetting that Victor was left-handed, and left his rye glass on the desk. He came back out at 00:46 and turned up at the bar at 00:50, shaking.'
      }
    },

    /* Coming in stage 2 ------------------------------------------------- */
    { id: 'gallery', soon: 1, title: 'The Gallery Swap', diff: 'Easy', level: 1, era: 'Alexandria, 2024', setting: 'Modern city', blurb: 'A painting is still on the wall at closing time, but by morning it is a fake.' },
    { id: 'kestrel', soon: 1, title: 'Snowbound at Kestrel Lodge', diff: 'Medium', level: 2, era: 'The Alps, 1968', setting: 'Mountain lodge', blurb: 'Eight guests, one blizzard, and a missing heir.' },
    { id: 'orchid', soon: 1, title: 'The Orchid Room Will', diff: 'Hard', level: 3, era: 'English countryside, 1931', setting: 'Mansion mystery', blurb: 'A millionaire changes his will at dinner and is poisoned before dessert.' },
    { id: 'signal', soon: 1, title: 'Signal Lost', diff: 'Hard', level: 3, era: 'Dubai, 2026', setting: 'Modern tech', blurb: 'A startup founder disappears from a building where every door logs who opens it.' }
  ];
  window.CASES = CASES;
})();
