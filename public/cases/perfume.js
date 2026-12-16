/* Case Files case: The Marked Formula. Four marked copies, one chemical analysis, one answering machine. */
(function () {
  window.CF.add({
    id: 'perfume',
    title: 'The Marked Formula',
    diff: 'Medium', level: 2,
    era: 'Grasse, 1987', setting: 'Perfume house',
    minutes: '40–50',
    blurb: 'A secret perfume formula turns up in a rival\'s bottle. The perfumer had set a trap: four copies, each with one tiny change. The chemistry says whose copy leaked. It does not say who leaked it.',
    brief: 'Tuesday 23 June 1987, Maison Ferrand, Grasse. Hélène Ferrand, the house\'s master perfumer, spent two years on "Nuit de Jasmin". On Monday 15 June the Paris house Valmont launched "Jasmin Noir", and Hélène\'s nose told her at once: it is her formula.\n\nNobody has died, but the house may not survive the theft. Hélène suspected a leak months ago and set a trap. She has hired you to spring it: find out whose copy was stolen, how, and by whom.',
    suspects: [
      { id: 'lucien', name: 'Lucien Arnaud', age: 38, role: 'Senior evaluator', desc: 'Hélène\'s right hand for ten years. Smells every trial and writes the reports. Has turned down two offers from Paris.', look: { skin: '#e8c4a0', hair: '#5a3a1a', hs: 0, coat: '#f0f0f0', acc: 'glasses' } },
      { id: 'sophie', name: 'Sophie Delorme', age: 27, role: 'Junior perfumer', desc: 'The house\'s brightest apprentice. Works late at the bench most evenings.', look: { skin: '#f0d0b0', hair: '#c09050', hs: 1, coat: '#f0f0f0', acc: 'earrings' } },
      { id: 'nadia', name: 'Nadia Benali', age: 33, role: 'Lab technician', desc: 'Weighs out every trial on the precision scale. A single mother; her daughter Lina is nine.', look: { skin: '#c99a72', hair: '#1a1210', hs: 1, coat: '#f0f0f0', acc: '' } },
      { id: 'marc', name: 'Marc Ferrand', age: 45, role: 'Commercial director', desc: 'Hélène\'s younger brother. Runs sales and the building from the offices across the courtyard. Spends his weekends in Monte Carlo.', look: { skin: '#e0b896', hair: '#3a2a1a', hs: 2, coat: '#2a2a4a', acc: 'tie' } }
    ],
    evidence: [
      { id: 'f1', type: 'doc', title: 'Letter from Hélène Ferrand', stamp: 'Confidential',
        head: ['Maison Ferrand, parfumeur depuis 1891', 'To: the investigator', 'Tuesday 23 June 1987'],
        body: 'Last winter a small formula of ours appeared in Paris before we had launched it. I said nothing, but I set a trap.\n\nOn Monday 1 June I gave the formula of "Nuit de Jasmin" to the four people who needed it: Lucien, Sophie, Nadia and my brother Marc. Each of them believes they have the true formula. In fact each copy has one small change, a few grams of a single ingredient, too small to change the scent much but enough for a chemist to see. Only I know which copy has which change. The list is in my safe.\n\nI have had Valmont\'s "Jasmin Noir" analysed. Find out which copy it was made from, and then find out who really took it.',
        sign: 'Hélène Ferrand' },
      { id: 'f2', type: 'table', title: 'Analysis of "Jasmin Noir"',
        caption: 'Laboratoire Roure, Grasse: gas chromatography of "Jasmin Noir" (Valmont, Paris), 22 June 1987',
        cols: ['Ingredient', 'Peak area, relative to Hedione = 100'],
        rows: [['Hedione', '100.0'], ['Jasmine absolute', '83.3'], ['Ambrette seed', '13.3'], ['Vanillin', '20.0'], ['Bergamot', '133.3']],
        note: 'Peak areas are in proportion to the amount of each ingredient. The perfume\'s other materials match "Nuit de Jasmin" and are left out here.' },
      { id: 'f3', type: 'scene', title: 'The formula room',
        bg: [
          ['r', 0, 0, 160, 58, '#e8e2d4'], ['r', 0, 58, 160, 32, '#b8a890'], ['l', 0, 58, 160, 58, '#8a7a62', 0.6],
          ['r', 6, 12, 44, 3, '#7a5a3a'], ['r', 6, 22, 44, 3, '#7a5a3a'], ['r', 6, 32, 44, 3, '#7a5a3a'], ['r', 4, 36, 48, 22, '#8a6a4a'],
          ['r', 8, 6, 2.4, 6, '#6a3a1a'], ['r', 12, 7, 2.4, 5, '#8a4a1a'], ['r', 16, 6, 2.4, 6, '#6a3a1a'], ['r', 20, 7, 2.4, 5, '#7a4a20'], ['r', 24, 6, 2.4, 6, '#6a3a1a'], ['r', 28, 7, 2.4, 5, '#8a4a1a'], ['r', 32, 6, 2.4, 6, '#6a3a1a'], ['r', 36, 7, 2.4, 5, '#7a4a20'], ['r', 40, 6, 2.4, 6, '#6a3a1a'], ['r', 44, 7, 2.4, 5, '#8a4a1a'],
          ['r', 8, 16, 2.4, 6, '#7a4a20'], ['r', 12, 17, 2.4, 5, '#6a3a1a'], ['r', 16, 16, 2.4, 6, '#8a4a1a'], ['r', 20, 17, 2.4, 5, '#6a3a1a'], ['r', 24, 16, 2.4, 6, '#7a4a20'], ['r', 28, 17, 2.4, 5, '#6a3a1a'], ['r', 32, 16, 2.4, 6, '#8a4a1a'], ['r', 36, 17, 2.4, 5, '#6a3a1a'], ['r', 40, 16, 2.4, 6, '#7a4a20'], ['r', 44, 17, 2.4, 5, '#6a3a1a'],
          ['r', 8, 26, 2.4, 6, '#6a3a1a'], ['r', 12, 27, 2.4, 5, '#7a4a20'], ['r', 16, 26, 2.4, 6, '#6a3a1a'], ['r', 20, 27, 2.4, 5, '#8a4a1a'], ['r', 24, 26, 2.4, 6, '#6a3a1a'], ['r', 28, 27, 2.4, 5, '#7a4a20'], ['r', 32, 26, 2.4, 6, '#6a3a1a'], ['r', 36, 27, 2.4, 5, '#8a4a1a'], ['r', 40, 26, 2.4, 6, '#6a3a1a'], ['r', 44, 27, 2.4, 5, '#7a4a20'],
          ['r', 58, 30, 22, 28, '#4a4a4a'], ['r', 60, 32, 18, 6, '#3a3a3a'], ['c', 62, 47, 4, '#6a6a6a'], ['c', 62, 47, 1.5, '#8a8a8a'], ['l', 62, 47, 64.5, 45, '#bbb', 0.4],
          ['r', 88, 34, 26, 18, '#d8d4cc'], ['r', 86, 30, 30, 4, '#bfbab0'], ['r', 92, 36, 10, 2, '#2a2a2a'], ['t', 92.6, 37.6, '18406', 1.8, '#7af07a'], ['r', 86, 52, 30, 6, '#a8a49c'],
          ['r', 120, 10, 8.5, 48, '#8a9aa8'], ['r', 129, 10, 8.5, 48, '#8a9aa8'], ['r', 138, 10, 8.5, 48, '#8a9aa8'], ['r', 147, 10, 8.5, 48, '#8a9aa8'], ['c', 127, 34, 0.6, '#333'], ['c', 136, 34, 0.6, '#333'], ['c', 145, 34, 0.6, '#333'], ['c', 154, 34, 0.6, '#333'],
          ['t', 122.6, 18, 'A', 3, '#3a4a58'], ['t', 131.6, 18, 'B', 3, '#3a4a58'], ['t', 140.6, 18, 'C', 3, '#3a4a58'], ['t', 149.6, 18, 'D', 3, '#3a4a58'],
          ['r', 64, 66, 40, 4, '#6a4a2a'], ['r', 66, 70, 3, 16, '#5a3a1a'], ['r', 99, 70, 3, 16, '#5a3a1a'], ['r', 70, 60, 12, 6, '#2a2a2a'], ['r', 72, 61, 4, 2, '#888'], ['c', 79, 63, 0.8, '#d03030'],
          ['p', '112,74 120,74 119,86 113,86', '#7a7a7a'], ['p', '114,72 118,71 119,74 113,74', '#f4f0e6']
        ],
        spots: [
          [27, 4, 'The perfumer\'s organ', 'Hélène\'s "organ": tiers of small brown bottles, one for each raw material. Nothing is missing.'],
          [69, 28, 'The safe', 'Hélène\'s safe. Not forced, and only she knows the combination.'],
          [97, 34, 'Photocopier', 'The counter reads 18,406. The repair man read 18,400 when he serviced it on Thursday 4 June at 11:00. Each copy needs a department account code.'],
          [116, 70, 'Wastepaper bin', 'A torn cover sheet: "NUIT DE JASMIN. CONFIDENTIAL. Copy …". The letter has been torn away. The formula is six pages long.'],
          [138, 8, 'Staff lockers', 'The four staff lockers, each with a copy\'s letter. None forced. The spare keys hang in a cabinet in the commercial director\'s office.'],
          [76, 58, 'Answering machine', 'The lab\'s answering machine. The red light is blinking: messages since Thursday 4 June.']
        ],
        note: 'Photographed on Tuesday 23 June. Tap a numbered marker.' },
      { id: 'f4', type: 'audio', title: 'The lab answering machine',
        label: 'Answering machine tape, formula room', meta: 'Messages from Thursday 4 June 1987 onwards',
        dur: 60,
        lines: [
          [0, 'Machine', 'Thursday, 4 June. 7:42 p.m.'],
          [4, 'Man', 'It\'s Girard. You told me you\'d be alone there at this hour. I\'ll call back in a quarter of an hour; have the pages ready to send. All six.'],
          [18, '', '[Beep.]'],
          [20, 'Machine', 'Thursday, 4 June. 7:58 p.m.'],
          [24, 'Man', 'Girard again. Pick up… Fine. Fax them tonight to the usual number. Madame will never know.'],
          [38, '', '[Beep.]'],
          [40, 'Machine', 'Friday, 5 June. 8:15 a.m.'],
          [44, 'Woman', 'Nadia, it\'s Maman. Lina was wonderful last night! You looked so proud in the front row. Call me.'],
          [56, '', '[Beep. End of messages.]']
        ],
        note: 'Jean-Pierre Girard is the managing director of Valmont, Paris.' },
      { id: 'f5', type: 'table', title: 'Hélène\'s list of marked copies', by: 'p1',
        caption: 'From Hélène\'s safe: the four copies of "Nuit de Jasmin", grams per kilo of concentrate',
        cols: ['Copy', 'Given to', 'Jasmine absolute', 'Hedione', 'Ambrette seed', 'Vanillin', 'Bergamot'],
        rows: [['True formula', 'nobody', '120', '150', '20', '30', '200'], ['A', 'Lucien Arnaud', '120', '150', '20', '30', '210'], ['B', 'Sophie Delorme', '120', '150', '24', '30', '200'], ['C', 'Nadia Benali', '125', '150', '20', '30', '200'], ['D', 'Marc Ferrand', '120', '150', '20', '33', '200']],
        note: 'Hedione is 150 g in every copy. I left it alone on purpose. H. F.' },
      { id: 'f6', type: 'doc', style: 'memo', title: 'Statements', by: 'p2',
        head: ['Interviews at Maison Ferrand, Tuesday 23 June 1987'],
        body: 'LUCIEN ARNAUD: "My copy has never left my flat. On Thursday 4 June I was at the Jasmine Festival committee until ten; there were twelve of us."\n\nSOPHIE DELORME: "Mine stays in my locker. That Thursday I worked at the bench until about seven, then went home."\n\nNADIA BENALI: "My copy is in my locker, I checked this morning. That Thursday evening I was at my daughter\'s school concert, from seven until nine."\n\nMARC FERRAND: "I haven\'t set foot in the formula room since May; my office is across the courtyard. That Thursday I left at six for Cannes. I\'ve never had anything to do with Valmont."' },
      { id: 'f7', type: 'table', title: 'Door badges and copier accounts', by: 'p3',
        caption: 'Formula room: badge reader and photocopier account log, Thursday 4 June 1987 (after 18:00)',
        cols: ['Time', 'Event', 'Badge or account'],
        rows: [['18:55', 'Door: out', 'Sophie Delorme'], ['19:35', 'Door: in', 'Marc Ferrand'], ['19:51', 'Photocopier: 6 copies', 'Account 04: Commercial direction'], ['20:04', 'Door: out', 'Marc Ferrand'], ['', 'No other entries until Friday 07:30', '']],
        note: 'Account codes: 01 Perfumery, 02 Laboratory, 03 Accounts, 04 Commercial direction.' },
      { id: 'f8', type: 'news', title: 'Local paper, 6 June 1987', by: 'na1',
        paper: 'Nice-Matin, Grasse edition', date: 'Saturday 6 June 1987',
        headline: 'Little voices fill the Jean-Moulin school hall',
        sub: 'Thursday\'s end-of-year concert was a sell-out',
        body: 'Some two hundred parents packed the hall of the Jean-Moulin primary school on Thursday evening for the end-of-year concert, which ran from seven until a little after nine.\n\nOur photograph shows the front row applauding the CM1 class\'s song, with nine-year-old soloist Lina Benali taking her bow. Her mother, a technician at a Grasse perfume house, did not leave her seat all evening: "I wouldn\'t miss it for the world."',
        side: { headline: 'Jasmine harvest to start early', body: 'Warm weather means the first jasmine flowers could be picked as soon as mid-July, growers say.' } },
      { id: 'f9', type: 'receipt', title: 'Monaco bank notice', by: 'p4',
        head: ['BANQUE DU ROCHER, MONACO', 'Credit advice'], meta: ['Account 7710-442 · M. FERRAND', 'Value date: 5 June 1987'],
        items: [['Transfer from Valmont Distribution SA, Paris', '200,000.00 F'], ['Reference: "Consulting, phase 1"', '']], total: 'Credited: 200,000.00 F', foot: 'Seized under warrant, 24 June 1987.' },
      { id: 'f10', type: 'doc', title: 'Letter from the casino', by: 'ma1',
        head: ['Société des Bains de Mer, Monte Carlo', 'Credit department', 'To: M. Marc Ferrand', '12 May 1987'],
        body: 'Monsieur,\n\nWe note that your marker of 180,000 francs, signed on 14 March, remains unpaid. We must ask you to settle it in full by 15 June, failing which we shall be obliged to contact your family and to take the matter further.\n\nPlease accept, Monsieur, our distinguished greetings.' }
    ],
    puzzles: [
      { id: 'p1', title: 'Was it copied here?', need: ['f3', 'f1'], kind: 'multi', opts: ['The perfumer\'s organ', 'The safe', 'The photocopier counter', 'The torn cover sheet', 'The answering machine'], a: [2, 3],
        prompt: 'Which details in the formula room show that a copy of the formula was copied right here? Pick all that apply.', msg: 'Hélène opens her safe and gives you the list of marked copies.',
        hints: ['Look for something that counts, and something that was thrown away.', 'The formula is six pages long.', 'The copier counter went up by exactly six since Thursday morning, and the bin holds a torn cover sheet from one of the copies.'] },
      { id: 'p2', title: 'Read the chemistry', need: ['f2', 'f5'], kind: 'code', len: 3, ans: ['125'],
        prompt: 'How many grams of jasmine absolute per kilo of concentrate are in "Jasmin Noir"?', msg: 'You interview the four people who had a copy.',
        hints: ['Peak areas are in proportion to amounts, and Hedione is 150 g in every copy.', 'Jasmine\'s peak is 83.3 when Hedione\'s is 100: so jasmine is 0.833 times as much as Hedione.', '150 × 0.833 = 125 g. Only copy C, Nadia\'s, has 125 g of jasmine. Check the others: they all match the true formula.'] },
      { id: 'p3', title: 'When were the pages copied?', need: ['f4', 'f6'], kind: 'choice', opts: ['Monday 1 June, when the copies were handed out', 'Thursday 4 June, between 19:42 and 19:58', 'Friday 5 June, in the morning', 'During the weekend'], a: 1,
        prompt: 'Using the answering machine, when were the six pages copied and sent?', msg: 'The building manager prints the door badge and photocopier logs.',
        hints: ['The copier was at 18,400 on Thursday at 11:00.', 'Girard calls at 19:42 asking for "the pages ready to send", and again at 19:58 saying "fax them tonight".', 'Thursday evening, between the two calls. And Nadia was at a concert then.'] },
      { id: 'p4', title: 'Catch the lie', need: ['f7', 'f6'], kind: 'spot',
        text: 'MARC: "I {haven\'t set foot in the formula room since May}; my office is across the courtyard. That Thursday I {left at six for Cannes}. I\'ve {never had anything to do with Valmont}."', a: 0,
        prompt: 'Which part of Marc\'s statement does the badge log prove false?', msg: 'A judge orders Marc\'s bank in Monaco to open its books.',
        hints: ['Look at whose badge opened the formula room on Thursday.', 'And whose account paid for the six copies.', 'Marc\'s badge opened the door at 19:35, so "I haven\'t set foot in the formula room since May" is false.'] },
      { id: 'p5', title: 'Put the theft in order', need: ['f9', 'f7', 'f4'], kind: 'order',
        items: ['Hélène hands out four marked copies', 'Sophie leaves the formula room', 'Marc\'s badge opens the formula room', 'Girard leaves his first message', 'Six pages are copied on the commercial account', 'Girard leaves his second message', '200,000 francs arrive in Monaco'],
        prompt: 'Put the theft in the order it happened.',
        hints: ['The copies were handed out on Monday 1 June; the money arrived on Friday 5 June.', 'Thursday evening: 18:55, 19:35, 19:42, 19:51, 19:58.', 'Sophie leaves before Marc arrives, and the copying falls between Girard\'s two calls.'] }
    ],
    questions: {
      lucien: [
        { id: 'lu1', q: 'Did anyone know the copies were marked?', a: 'Nobody. I didn\'t. Each of us thought we held the formula. That is very Hélène.' },
        { id: 'lu2', q: 'What do you know about Valmont?', a: 'Girard has tried to hire half of Grasse. He telephones people at night, at the lab, because he knows the switchboard is closed.' }
      ],
      sophie: [
        { id: 'so1', q: 'Did you see anyone that Thursday evening?', a: 'When I left, just before seven, Monsieur Marc\'s car was still in the courtyard. Odd. He always leaves at six on the dot.' },
        { id: 'so2', q: 'Is anyone short of money?', a: 'I shouldn\'t say. Monsieur Marc sold two of the paintings from the boardroom this spring. Hélène was furious.' }
      ],
      nadia: [
        { id: 'na1', q: 'The formula in "Jasmin Noir" came from your copy.', need: ['p2'], a: 'From mine? It\'s impossible, it\'s locked in my locker! And that Thursday I was at Lina\'s concert, the newspaper even took our picture. Look.' },
        { id: 'na2', q: 'Who else can open your locker?', a: 'Nobody. Only me. Well, there are spare keys in the cabinet in Monsieur Marc\'s office. He looks after the building.' }
      ],
      marc: [
        { id: 'ma1', q: 'Your badge opened the formula room at 19:35 that Thursday.', need: ['p4'], a: 'I… forgot a file. Look, I\'ve had a difficult spring. You\'ll find out anyway, so here.' },
        { id: 'ma2', q: 'Valmont paid 200,000 francs into your Monaco account the next day.', need: ['p4'], a: 'The casino was going to write to Hélène. I took Nadia\'s copy because nobody would ever suspect Nadia, and I put it back the same night. I never imagined my sister had marked them. Of course she had. She always smells everything.' }
      ]
    },
    solution: {
      culprit: 'marc', motive: 'm1', method: 'w1', evidence: ['f2', 'f5', 'f7', 'f9'],
      motives: [{ id: 'm1', t: 'Gambling debts: Valmont paid him for the formula' }, { id: 'm2', t: 'Jealousy of his sister\'s fame' }, { id: 'm3', t: 'To force a sale of the house to Valmont' }, { id: 'm4', t: 'Revenge for being kept out of the perfumery' }],
      methods: [{ id: 'w1', t: 'Took Nadia\'s copy from her locker with the spare key, copied it in the formula room on Thursday evening, and put it back' }, { id: 'w2', t: 'Opened Hélène\'s safe and copied the true formula' }, { id: 'w3', t: 'Rebuilt the formula by smelling the trials' }, { id: 'w4', t: 'Paid Nadia to hand over her copy' }],
      story: 'Marc Ferrand owed the Monte Carlo casino 180,000 francs, and the casino had threatened to tell his sister. Valmont\'s Jean-Pierre Girard offered him a way out.\n\nMarc knew his own copy could be traced to him, so on Thursday 4 June, after Sophie left, he let himself into the formula room, opened Nadia\'s locker with the spare key from his own office, and copied her six pages on the only account code he knew by heart: his own. He tore up the cover sheet, faxed the pages to Paris after Girard\'s second call, and put the copy back. The next morning 200,000 francs reached his account in Monaco.\n\nHe never knew that each copy was marked. Valmont\'s perfume carried 125 grams of jasmine, Nadia\'s number, but Nadia was in the front row of her daughter\'s concert while her copy went through the machine.'
    }
  });
})();
