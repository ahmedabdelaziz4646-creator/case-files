/* Case Files case: The Orchid Room Will. */
(function () {
  window.CF.add({
    id: 'orchid',
    title: 'The Orchid Room Will',
    diff: 'Hard', level: 3,
    era: 'English countryside, 1931', setting: 'Country house',
    minutes: '50–60',
    blurb: 'Two days before he signs a new will, Sir Gerald Ashby dies at his own dinner table. The lights went out for forty seconds. Everyone remembers who sat at his right hand.',
    brief: 'Saturday 14 November 1931, Hollins Court, Wiltshire. A storm is blowing. At 21:25, at the end of dinner, Sir Gerald Ashby, 68, collapsed and died within minutes. The police surgeon says nicotine. Sir Gerald grew orchids, and the orchid house is full of nicotine insecticide.\n\nOn Monday his solicitor was coming to witness a new will. Seven people sat at that table, and at 21:10 the lights failed. Inspector Lane has the house locked up. Work out where everyone sat, when the poison really went in, and who could not let Sir Gerald live until Monday.',
    suspects: [
      { id: 'clara', name: 'Clara Ashby', age: 34, role: 'Sir Gerald\'s daughter', desc: 'Lives in London on an allowance from her father. Elegant, clever and always in green. Quarrelled with her father at tea.', look: { skin: '#f0d2b8', hair: '#3a2a1a', hs: 1, coat: '#2f5a3a', acc: 'earrings' } },
      { id: 'rupert', name: 'Rupert Ashby', age: 30, role: 'Nephew', desc: 'Sat at Sir Gerald\'s right hand. Owes money to bookmakers at Newmarket. Everyone in the house is looking at him.', look: { skin: '#e8c4a4', hair: '#c9a24a', hs: 0, coat: '#1f1f2a', acc: 'tie' } },
      { id: 'margaret', name: 'Lady Margaret Ashby', age: 52, role: 'Sir Gerald\'s second wife', desc: 'Married Sir Gerald five years ago. Calm, kind and very hard to read.', look: { skin: '#e8c4a4', hair: '#9a8a7a', hs: 2, coat: '#5a3a5a', acc: 'earrings glasses' } },
      { id: 'nora', name: 'Nora Pell', age: 41, role: 'Secretary', desc: 'Has typed every letter Sir Gerald sent for twelve years, including the new will. Knows everything and says little.', look: { skin: '#e0b896', hair: '#6b5a48', hs: 1, coat: '#3a4a5a', acc: 'glasses' } }
    ],
    evidence: [
      { id: 'o1', type: 'doc', title: 'Police report', stamp: 'Poisoning',
        head: ['Wiltshire Constabulary', 'Detective Inspector H. Lane', 'Sunday 15 November 1931, 01:00'],
        body: 'Deceased: Sir Gerald Ashby, Bt., 68, of Hollins Court.\n\nCollapsed at the dinner table at about 21:25 after drinking from his glass of Madeira. Convulsions, then death within ten minutes. Dr. Fenwick, a guest, could do nothing.\n\nPresent at dinner (seven): Sir Gerald, Lady Margaret Ashby, Miss Clara Ashby, Mr. Rupert Ashby, Miss Nora Pell, Dr. Fenwick, Major Thorne. Served by the butler, Hobbs.\n\nAt 21:10 the lights failed for about forty seconds when the storm blew a fuse. The place cards were swept into the fire by Lady Margaret afterwards, "without thinking". Nobody has been allowed to leave the house.\n\nI have taken the Madeira glass and the Madeira decanter for analysis.',
        sign: 'D.I. H. Lane' },
      { id: 'o2', type: 'doc', style: 'memo', title: 'Police surgeon\'s note',
        head: ['Dr. R. Ames, police surgeon', 'Preliminary note: Sir G. Ashby'],
        body: 'Cause of death: nicotine poisoning. The signs are clear: burning mouth, sweating, convulsions, heart failure.\n\nNicotine acts fast. A large dose causes collapse within two to five minutes of swallowing. So the fatal mouthful was taken at about 21:20.\n\nThe stomach contains Madeira wine and the remains of dinner. Nicotine is bitter, but a strong sweet wine like Madeira hides the taste well.\n\nNicotine is easy to obtain in any house with a greenhouse: gardeners use it to kill insects on plants.',
        sign: 'R. Ames' },
      { id: 'o3', type: 'table', title: 'Butler\'s timeline',
        caption: 'Evening of Saturday 14 November, set down by Hobbs, butler',
        cols: ['Time', 'What happened'],
        rows: [['19:30', 'Sir Gerald has a glass of Madeira in the library, as every evening. I pour it from his decanter. He is perfectly well.'], ['19:35', 'I leave the decanter on the library table and go to lay the dining room. Everyone else goes up to dress.'], ['20:00', 'Dinner gong. I carry the decanter from the library to the dining room sideboard.'], ['21:05', 'With dessert, I pour Sir Gerald\'s Madeira and set the glass at his RIGHT hand. Only Sir Gerald drinks Madeira; the others take port.'], ['21:10', 'Lights fail for about forty seconds.'], ['21:20', 'Sir Gerald stands, proposes a toast to "Monday", and drinks.'], ['21:25', 'He collapses.']],
        note: 'Hobbs adds: "The glass stood untouched at his right hand from 21:05 until the toast."' },
      { id: 'o4', type: 'plan', title: 'Plan of the ground floor',
        rooms: [[2, 2, 30, 26, 'Dining room'], [34, 2, 26, 26, 'Library'], [62, 2, 36, 26, 'Orchid house'], [2, 30, 30, 14, 'Butler\'s pantry'], [34, 30, 26, 32, 'Hall and stairs'], [62, 30, 18, 14, 'Cloakroom'], [62, 46, 36, 16, 'Morning room'], [2, 46, 30, 16, 'Kitchen']],
        items: [[16, 14, 'Table', 1], [44, 12, 'Madeira decanter (19:35–20:00)', 1], [80, 10, 'Insecticide shelf', 1], [70, 36, 'Cloak hooks', 0], [26, 6, 'Sideboard', 0]],
        note: 'The library door opens onto the hall, at the foot of the main stairs. The orchid house can be entered from the library or from the garden.' },
      { id: 'o5', type: 'doc', style: 'memo', title: 'Hobbs on the seating',
        head: ['What the butler remembers of the table', 'The place cards were burned'],
        body: 'The table was laid like this:\n\n          A = Sir Gerald, at the head\nHis RIGHT side, from the head:  B, C, D\nHis LEFT side, from the head:   E, F, G\nB faces E, C faces F, D faces G.\n\nWhat Hobbs is sure of:\n1. On each side, ladies and gentlemen sat alternately, as Lady Margaret always insists.\n2. Major Thorne sat at the far end of Sir Gerald\'s right side.\n3. Miss Clara sat next to her father.\n4. Mr. Rupert did not sit on the same side as his cousin Clara.\n5. Lady Margaret sat directly opposite Dr. Fenwick.\n\nThe ladies were Lady Margaret, Miss Clara and Miss Pell. The gentlemen, besides Sir Gerald, were Mr. Rupert, Dr. Fenwick and the Major.' },
      { id: 'o6', type: 'doc', style: 'note', title: 'Card in the orchid house desk',
        head: ['Pinned inside the lid of Sir Gerald\'s writing box in the orchid house'],
        body: 'Drawer: my Cattleyas and my Dendrobiums, added together.\n\nG. A.' },
      { id: 'o7', type: 'table', title: 'Orchid house inventory',
        caption: 'The Hollins Court orchid collection, counted by Sir Gerald on 1 November 1931',
        cols: ['Kind', 'Plants', 'In flower'],
        rows: [['Cattleya', '212', '31'], ['Dendrobium', '175', '20'], ['Vanda', '48', '6'], ['Oncidium', '96', '12'], ['Paphiopedilum', '63', '9']],
        note: 'Sir Gerald\'s note: "Spray every ten days with nicotine wash against greenfly. Gloves! Keep the bottle on the high shelf."' },
      { id: 'o8', type: 'doc', title: 'Draft of a new will', by: 'p1', stamp: 'Unsigned',
        head: ['Draft will of Sir Gerald Ashby, Bt.', 'Typed by N. Pell, Friday 13 November 1931', 'To be signed before Mr. Crabbe, solicitor, on Monday 16 November'],
        body: '1. To my wife Margaret, the right to live at Hollins Court and an income of £1,200 a year for the rest of her life.\n\n2. Subject to that, Hollins Court and the rest of my estate to my nephew RUPERT ASHBY, on condition he pays his debts within the year.\n\n3. My daughter CLARA, who has forged my name on cheques to the sum of £4,000, shall receive NOTHING. I cancel all earlier wills.\n\n(Until this is signed, my will of 1925 stands: my estate to be divided equally between my daughter Clara and my nephew Rupert.)' },
      { id: 'o9', type: 'doc', title: 'Letter from the solicitor',
        head: ['Crabbe & Lowther, Solicitors, Salisbury', 'To: Sir Gerald Ashby', 'Thursday 12 November 1931'],
        body: 'Dear Sir Gerald,\n\nThank you for your telephone call. I shall come to Hollins Court at 10 o\'clock on Monday 16 November, with my clerk as a witness, so that you may sign your new will.\n\nUntil then, as I explained, your will of 1925 remains in force.\n\nYours sincerely,',
        sign: 'A. Crabbe' },
      { id: 'o10', type: 'prints', title: 'Prints on the decanter stopper', by: 'p3',
        found: { seed: 733, type: 'whorl', rot: 4, label: 'Clear print on the glass stopper of the Madeira decanter, over Hobbs\'s own prints' },
        refs: [{ name: 'Clara Ashby', seed: 733, type: 'whorl' }, { name: 'Rupert Ashby', seed: 182, type: 'loop' }, { name: 'Lady Margaret', seed: 540, type: 'arch' }, { name: 'Nora Pell', seed: 296, type: 'loop' }, { name: 'Hobbs (butler)', seed: 61, type: 'whorl' }],
        note: 'Hobbs polishes the stopper every morning and was the only one who poured from it at 19:30 and 21:05. The print on top of his was put there by somebody else.' },
      { id: 'o11', type: 'table', title: 'Gardener\'s spray log',
        caption: 'Kept by Jessop, gardener: nicotine wash (one bottle, 500 ml, opened 1 November)',
        cols: ['Date', 'Used on', 'Amount'],
        rows: [['3 Nov', 'Cattleyas, greenfly', '80 ml'], ['7 Nov', 'Whole house', '120 ml'], ['12 Nov', 'Vandas and Oncidiums', '90 ml']],
        note: 'Nothing else has been used since the 12th. Jessop works in the orchid house only in daylight; it is locked from the garden side at dusk, but the library door is never locked.' },
      { id: 'o12', type: 'doc', title: 'County analyst\'s report', by: 'p2', stamp: 'Urgent',
        head: ['County Analyst, Salisbury', 'Telephoned to D.I. Lane, Sunday 08:40'],
        body: 'Item 1, the Madeira glass: nicotine, a heavy dose.\n\nItem 2, the Madeira DECANTER: about 300 ml of wine remaining. Nicotine throughout, at the same strength as the glass. The poison was mixed into the decanter, not dropped into the glass.\n\nItem 3, bottle of nicotine wash from the orchid house shelf: 175 ml remaining.\n\nNote: Sir Gerald drank from this decanter at 19:30 without harm. Anyone poisoning the decanter did so after 19:30. The glass was poured at 21:05 from an already poisoned decanter.',
        sign: 'J. Marsh, County Analyst' },
      { id: 'o13', type: 'doc', title: 'Letter from the bank', by: 'ma2',
        head: ['Westminster Bank, Salisbury branch', 'To: Sir Gerald Ashby, private', 'Wednesday 11 November 1931'],
        body: 'Dear Sir Gerald,\n\nAs you asked, we have examined the cheques drawn on your account this year. Eleven cheques, totalling £4,000, were paid to Miss C. Ashby\'s account in London. The signatures are good imitations of yours, but our clerk is certain they are not your own hand.\n\nWe await your instructions on whether to inform the police.\n\nYours faithfully,',
        sign: 'T. Harker, Manager' },
      { id: 'o14', type: 'doc', style: 'memo', title: 'Statement of Elsie, housemaid', by: 'cl1',
        head: ['Elsie Bright, 19, housemaid', 'Taken by D.I. Lane, Sunday 09:30'],
        body: 'At a quarter to eight I took hot water up to Miss Clara\'s room for her to dress. The room was empty and the bed had her green evening dress laid out on it.\n\nAt about five to eight I was on the back stairs and saw Miss Clara come quickly up the main stairs from the hall, still in her day clothes, with her green cloak over her arm. The bottom of the cloak was wet. She was down again, dressed, just after the gong.\n\nThe only rooms at the foot of the main stairs are the library and the hall.' }
    ],
    puzzles: [
      { id: 'p1', title: 'The orchid house drawer', need: ['o6', 'o7'], kind: 'code', len: 3, ans: ['387'],
        prompt: 'Sir Gerald\'s writing box has a 3-digit lock. What is the code?', msg: 'In the drawer: the unsigned draft of the new will.',
        hints: ['The card names two kinds of orchid.', 'Count the plants, not the flowers.', '212 Cattleyas + 175 Dendrobiums = 387.'] },
      { id: 'p2', title: 'Who sat at his right hand?', need: ['o5'], kind: 'choice', opts: ['Rupert Ashby', 'Dr. Fenwick', 'Major Thorne', 'Clara Ashby', 'Lady Margaret', 'Nora Pell'], a: 0,
        prompt: 'The glass stood at Sir Gerald\'s right hand in the dark at 21:10. Who sat in seat B?', msg: 'Every eye turns to Rupert. Then the county analyst telephones.',
        hints: ['Start with the Major at D. With alternating ladies and gentlemen, what must B and C be?', 'The right side has only one lady (at C), so the left side has two: E and G. Clara sits next to her father, so she is at E.', 'Rupert must be on the other side from Clara, and the only gentleman\'s seat left there is B. (Then Fenwick F, Margaret C, Nora G.)'] },
      { id: 'p3', title: 'The missing nicotine', need: ['o11', 'o12'], kind: 'code', len: 2, ans: ['35'],
        prompt: 'How many millilitres of nicotine wash are missing from the bottle, beyond what Jessop used?', msg: 'The police lab examines the decanter stopper.',
        hints: ['The bottle held 500 ml when it was opened.', 'Jessop used 80 + 120 + 90 ml. What should be left?', '500 − 290 = 210 ml should remain. Only 175 ml does, so 35 ml is missing.'] },
      { id: 'p4', title: 'Whose print on the stopper?', need: ['o10'], kind: 'choice', opts: ['Clara Ashby', 'Rupert Ashby', 'Lady Margaret', 'Nora Pell', 'Hobbs (butler)'], a: 0,
        prompt: 'Whose print lies on top of the butler\'s on the stopper of the Madeira decanter?',
        hints: ['The found print is a whorl.', 'Clara and Hobbs both have whorls, but the print is on top of Hobbs\'s own.', 'It is Clara Ashby\'s print.'] },
      { id: 'p5', title: 'When did the poison go in?', need: ['o3', 'o12', 'o14'], kind: 'choice', opts: ['During the blackout at 21:10', 'In the library, between 19:35 and 20:00', 'When Hobbs poured at 21:05', 'In the orchid house at the toast'], a: 1,
        prompt: 'The decanter was safe at 19:30 and poisoned by 21:05. When was the nicotine put in, and where?',
        hints: ['The poison was in the decanter, not only the glass. So the blackout does not matter.', 'Where was the decanter, and was anyone watching it, between 19:35 and 20:00?', 'It stood alone in the library while Hobbs laid the table. Elsie saw Clara come up from the library side at 19:55 with a wet cloak.'] }
    ],
    questions: {
      clara: [
        { id: 'cl1', q: 'Where were you between half past seven and eight?', a: 'In my room, dressing for dinner, like everyone else. I came down at the gong.' },
        { id: 'cl2', q: 'Your father\'s new will would have left you nothing.', need: ['o8'], a: 'I have no idea what Father wrote with that typist of his. He never told me about any new will.' },
        { id: 'cl3', q: 'The bank says you forged his name on cheques for £4,000.', need: ['o13'], a: 'A loan. He would have given it to me if I\'d asked. We argued about it at tea, yes. He shouted "thief" at me across the cake. He would have calmed down.' },
        { id: 'cl4', q: 'Your print is on the decanter stopper, and Elsie saw you come up from the library with a wet cloak.', need: ['p4'], a: 'On Monday he would have made me a beggar and told the police. Rupert, who gambles, would get everything, and I would get prison. I only needed him to die before Monday. It was so easy. He showed me himself how to use the stuff on his precious flowers.' }
      ],
      rupert: [
        { id: 'ru1', q: 'You sat at his right hand, next to his glass, when the lights went out.', need: ['p2'], a: 'I sat still in the dark like everyone else and said something stupid about candles. I never touched his glass. Why on earth would I?' },
        { id: 'ru2', q: 'You owe money to bookmakers.', a: 'Six hundred pounds at Newmarket. Uncle knew. He was going to leave me the house if I paid it off. I wanted him alive and holding a pen on Monday morning more than anyone in England.' },
        { id: 'ru3', q: 'What happened at tea?', a: 'He and Clara had a dreadful row. He called her a thief and said "Crabbe comes on Monday, and then we\'ll see." She went white and walked out into the rain.' },
        { id: 'ru4', q: 'Do you go into the orchid house?', a: 'Never if I can help it. It\'s like a Turkish bath in there and it smells of chemicals. Uncle used to drag Clara round it when she was small; she knows every plant.' }
      ],
      margaret: [
        { id: 'ma1', q: 'How were things between you and Sir Gerald?', a: 'Quiet and kind. We married late, for company. I did not expect his money and I did not ask for it.' },
        { id: 'ma2', q: 'Why did he decide to change his will?', a: 'The bank wrote to him on Wednesday. He showed me the letter on Thursday and then telephoned Mr. Crabbe. Here it is.' },
        { id: 'ma3', q: 'The new will gives you an income for life.', need: ['o8'], a: 'It does. Under the old will I have nothing at all. If I wanted Gerald\'s money, Inspector, I would have kept him alive until Monday afternoon.' },
        { id: 'ma4', q: 'Why did you burn the place cards?', a: 'I didn\'t think. I was clearing the table so the doctor could lay Gerald down, and they went into the fire with the napkins. I am sorry.' }
      ],
      nora: [
        { id: 'no1', q: 'You typed the new will.', a: 'On Friday afternoon, in the orchid house, which is where Sir Gerald liked to work. Then he locked the draft in his writing box. I told no one. But Miss Clara asked me on Saturday morning whether her father had "been busy with Crabbe".' },
        { id: 'no2', q: 'Where were you between half past seven and eight?', a: 'In the morning room playing piquet with Major Thorne. He beat me twice. We heard the gong together.' },
        { id: 'no3', q: 'Did anyone see someone near the orchid house?', a: 'Jessop told me this morning that at dusk, about six, he saw a lady in a green cloak by the library door to the orchid house. He thought nothing of it; the family come and go.' },
        { id: 'no4', q: 'Who could reach the Madeira decanter before dinner?', a: 'Anyone. Hobbs always leaves it on the library table while he lays the dining room, from about twenty-five to eight until the gong. Everyone in the house knows Sir Gerald\'s habits.' }
      ]
    },
    solution: {
      culprit: 'clara', motive: 'm1', method: 'w1', evidence: ['o10', 'o12', 'o14', 'o8', 'o13'],
      motives: [{ id: 'm1', t: 'The new will, to be signed on Monday, would cut her out completely and expose her forged cheques' }, { id: 'm2', t: 'To pay her cousin\'s gambling debts' }, { id: 'm3', t: 'Jealousy of her stepmother' }, { id: 'm4', t: 'To inherit the orchid collection' }],
      methods: [{ id: 'w1', t: 'Took nicotine wash from the orchid house and poured it into his Madeira decanter in the library before dinner' }, { id: 'w2', t: 'Dropped poison in his glass during the blackout' }, { id: 'w3', t: 'Poisoned his soup in the kitchen' }, { id: 'w4', t: 'Switched glasses during the toast' }],
      story: 'Clara Ashby had forged her father\'s signature on cheques worth £4,000. The bank told him on Wednesday. His new will, to be signed on Monday, gave her nothing; the old will of 1925 gave her half of everything. So he had to die before Monday.\n\nAt dusk she took the nicotine wash from the orchid house shelf (35 ml are missing) and waited. At 19:35 Hobbs left the Madeira decanter alone in the library, as he did every evening. She poured the poison in, still in her day clothes, and hurried up the main stairs at 19:55, where Elsie saw her with a wet cloak.\n\nThe blackout at 21:10 was just the storm. It made everyone look at Rupert, who sat at his uncle\'s right hand, though he needed his uncle alive on Monday more than anyone. But the poison was in the decanter, not the glass, and her print sits on top of the butler\'s on its stopper.'
    }
  });
})();
