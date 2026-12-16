/* Case Files case: The Last Bid. Listen to the sale, map the seats, weigh the poison. */
(function () {
  window.CF.add({
    id: 'auction',
    title: 'The Last Bid',
    diff: 'Medium', level: 2,
    era: 'Beirut, 1999', setting: 'Charity auction',
    minutes: '40–50',
    blurb: 'A collector wins the night\'s finest lot, raises his glass to toast it, and falls dead. The auction house records every sale, including thirty seconds of darkness.',
    brief: 'Friday 12 November 1999, Villa Haddad, Beirut. At the annual charity auction, the collector Ghassan Aoun won lot 14, a Phoenician gold necklace, for 400,000 dollars. He raised his champagne to toast it, drank, and died within a minute.\n\nThe glass held cyanide. The house records every sale on tape, the seats were numbered, and everyone near him had a reason to be there. Find out when the poison went in, who could reach the glass, and why.',
    suspects: [
      { id: 'nadine', name: 'Nadine Aoun', age: 34, role: 'Ghassan\'s niece', desc: 'His only family and, until now, his heir. Has cared for him for six years. Wears a stack of turquoise bangles on her right wrist.', look: { skin: '#e0b896', hair: '#2a1a10', hs: 1, coat: '#2a2a2a', acc: 'earrings' } },
      { id: 'rana', name: 'Rana Kassab', age: 51, role: 'Rival collector', desc: 'Bid against Ghassan for twenty years. Sat in seat 8. Never wears jewellery to auctions: "it distracts the auctioneer".', look: { skin: '#d9a57a', hair: '#888', hs: 2, coat: '#5a2a3a', acc: 'glasses' } },
      { id: 'joseph', name: 'Joseph Moukarzel', age: 45, role: 'Head waiter', desc: 'Has served at Villa Haddad for fifteen years. Served Ghassan all evening.', look: { skin: '#c99a72', hair: '#1a1210', hs: 0, coat: '#eeeeee', acc: 'mustache' } },
      { id: 'fadi', name: 'Fadi Karam', age: 48, role: 'Art dealer', desc: 'Sold the necklace into the auction and earns a cut of its price. Sat at the back.', look: { skin: '#c9a07a', hair: '#3a2a1a', hs: 2, coat: '#2a3a5a', acc: 'tie' } }
    ],
    evidence: [
      { id: 'a1', type: 'doc', title: 'Note from Inspector Khoury', stamp: 'Homicide',
        head: ['Internal Security Forces, Beirut', 'To: the investigator', 'Saturday 13 November 1999, 01:30'],
        body: 'Ghassan Aoun, 72, died at 21:11 last night at Villa Haddad, seconds after drinking from his champagne glass. The glass held potassium cyanide.\n\nThis poison works within a minute. Whoever drank it would feel it at once.\n\nThe head waiter refilled Mr. Aoun\'s glass from a fresh bottle at 21:05 and filled five other glasses from the same bottle. Nobody else was harmed. So the poison went into his glass after it was poured.\n\nThe auction house records every sale. I have the tape.',
        sign: 'Inspector Georges Khoury' },
      { id: 'a2', type: 'audio', title: 'The auction tape',
        label: 'Villa Haddad charity sale, tape 2', meta: 'Recording from 21:04:00, Friday 12 November 1999 · front-row microphone', dur: 480,
        lines: [
          [0, 'Auctioneer', 'Lot 13 is sold, paddle 22. Thank you, madame.'],
          [65, 'Joseph', 'More champagne, Mr. Aoun?'],
          [68, 'Ghassan', 'Fill it, Joseph. It\'s a lucky night.'],
          [70, '', '[Champagne poured. A glass set down on wood, very close to the microphone.]'],
          [190, '', '[A glass lifted. A small sip.]'],
          [193, 'Ghassan', 'Ah. Perfect.'],
          [310, 'Auctioneer', 'Lot 14, the Byblos necklace. Lights down for the slides, please.'],
          [311, '', '[The lights click off. The slide projector hums.]'],
          [322, '', '[In the dark, very close to the microphone: a faint clink of glass, and a soft jingle, like several bracelets knocking together.]'],
          [340, '', '[The lights click back on.]'],
          [342, 'Auctioneer', 'We open at two hundred thousand dollars. Paddle 7, thank you.'],
          [355, 'Auctioneer', 'Two hundred and fifty on the telephone… two-eighty, paddle 8… three hundred, paddle 7.'],
          [380, 'Auctioneer', 'Three-fifty on the telephone… four hundred, paddle 7! Any more? Fair warning…'],
          [415, 'Auctioneer', 'Sold! Four hundred thousand dollars, to paddle 7, Mr. Aoun.'],
          [420, '', '[Applause.]'],
          [426, 'Ghassan', 'To Byblos!'],
          [428, '', '[A long swallow. A cough. A gasp.]'],
          [436, '', '[Glass shatters. Chairs scrape. A woman screams.]'],
          [438, 'Nadine', 'Uncle! Uncle! Somebody help him!']
        ],
        note: 'Tape time 0:00 is 21:04:00. The room microphone stands at the front, by seats 6 and 7.' },
      { id: 'a3', type: 'table', title: 'Paddle register',
        caption: 'Villa Haddad charity sale: registered bidders, 12 November 1999',
        cols: ['Paddle', 'Bidder', 'Seat'],
        rows: [['6', 'Nadine Aoun (not bidding)', 'Front row, 6'], ['7', 'Ghassan Aoun', 'Front row, 7'], ['8', 'Rana Kassab', 'Front row, 8'], ['22', 'Mme. Leila Tueni', 'Row 2, 12'], ['Telephone 3', 'A client of Galerie Karam', 'by phone']],
        note: 'Fadi Karam had no paddle. He sat in row 3, seat 19.' },
      { id: 'a4', type: 'scene', title: 'The front row after the death',
        bg: [
          ['r', 0, 0, 160, 50, '#5a3a2a'], ['r', 0, 0, 160, 8, '#3a2418'], ['r', 40, 6, 80, 28, '#e8e0cc'], ['t', 62, 22, 'LOT 14 · BYBLOS', 4, '#6a5a3a'],
          ['r', 0, 50, 160, 40, '#7a2a2a'],
          ['r', 14, 52, 16, 14, '#c9a24a'], ['r', 14, 46, 16, 7, '#d8b860'], ['t', 20, 51, '6', 3, '#3a2a1a'],
          ['r', 60, 52, 16, 14, '#c9a24a'], ['r', 60, 46, 16, 7, '#d8b860'], ['t', 66, 51, '7', 3, '#3a2a1a'],
          ['r', 106, 52, 16, 14, '#c9a24a'], ['r', 106, 46, 16, 7, '#d8b860'], ['t', 112, 51, '8', 3, '#3a2a1a'],
          ['r', 38, 56, 14, 2, '#3a2412'], ['r', 44, 58, 2, 10, '#3a2412'], ['c', 45, 55, 1.4, '#d8e8f0'],
          ['r', 50, 24, 1.2, 32, '#333'], ['c', 50.6, 24, 1.6, '#555'],
          ['l', 62, 74, 66, 72, '#e8f0f8', 0.5], ['l', 64, 76, 69, 77, '#e8f0f8', 0.5], ['l', 70, 73, 72, 70, '#e8f0f8', 0.5], ['c', 66, 75, 0.6, '#e8f0f8'],
          ['c', 28, 70, 0.9, '#3ab0b0'],
          ['r', 80, 72, 6, 9, '#f2ecd8'], ['t', 81.6, 78.4, '7', 4, '#222'],
          ['r', 124, 57, 1.6, 4, '#d8e8f0'], ['c', 124.8, 56.6, 0.8, '#c0304a']
        ],
        spots: [
          [45, 50, 'Side table', 'The small table between seats 6 and 7, where Ghassan\'s glass stood. A wet ring of champagne. It is on Ghassan\'s left, Nadine\'s right.'],
          [50, 20, 'Room microphone', 'The house microphone, on a stand right beside the side table.'],
          [67, 70, 'Broken glass', 'Ghassan\'s champagne glass, dropped and shattered. The pieces smell faintly of bitter almonds.'],
          [28, 66, 'Turquoise bead', 'A small turquoise bead under seat 6, the kind strung on bangles. Its thread is snapped.'],
          [124, 52, 'Rana\'s glass', 'Untouched, with a red lipstick mark. On the far side of seat 8, a metre and a half from the side table.']
        ],
        note: 'Photographed by the police at 21:40. Tap a numbered marker.' },
      { id: 'a5', type: 'plan', title: 'Seating plan', by: 'p1',
        rooms: [[2, 2, 96, 12, 'Stage and slide screen'], [2, 16, 96, 12, 'Front row (seats 4 to 9)'], [2, 30, 96, 12, 'Row 2 (seats 10 to 15)'], [2, 44, 96, 12, 'Row 3 (seats 16 to 21)'], [2, 58, 96, 5, 'Projector and waiters\' station']],
        items: [[10, 22.8, 'Seat 6: Nadine', 0], [29, 22.8, 'Table and glass', 1], [53, 22.8, 'Seat 7: Ghassan', 0], [76, 22.8, 'Seat 8: Rana', 0], [20, 25.9, 'Joseph (tray), behind 6 and 7', 0], [60, 36, 'Seat 12: Mme. Tueni', 0], [80, 50, 'Seat 19: Fadi', 0], [50, 60, 'Projector', 0]],
        note: 'During the slides the only light is the screen, which faces the audience. Anyone who stood up between the screen and the rows would cast a big shadow on it.' },
      { id: 'a6', type: 'doc', style: 'memo', title: 'Written statements', by: 'p1',
        head: ['Statements taken at Villa Haddad, 22:00–23:30'],
        body: 'NADINE AOUN: "I sat beside Uncle all evening. When the lights went down I was watching the screen. I never touch his champagne, he\'s very fussy about it. And I gave up photography years ago, if that\'s what you\'re wondering."\n\nRANA KASSAB: "I bid to three hundred and stopped. I never left seat 8. His glass was on his far side, by his niece."\n\nJOSEPH MOUKARZEL: "I refilled Mr. Aoun at five past nine and stood at my station behind seats 6 and 7 with a full tray in both hands until the end of the lot."\n\nFADI KARAM: "I sat at the back, row 3. I didn\'t go near the front."' },
      { id: 'a7', type: 'doc', style: 'memo', title: 'Toxicology report', by: 'p2',
        head: ['Forensic laboratory, Beirut', 'Case 99/1187: champagne glass and stomach contents of Ghassan Aoun'],
        body: 'Potassium cyanide found in the glass fragments and in the deceased. Estimated dose: 250 milligrams, about four times a deadly amount.\n\nPotassium cyanide is hard to buy. It is used in metal plating and, by a few old-school photographers, for toning silver prints in the darkroom.' },
      { id: 'a8', type: 'doc', title: 'Letter from Ghassan\'s lawyer', by: 'p3',
        head: ['Maître Antoine Salameh, notary', 'To: Inspector Khoury', 'Saturday 13 November 1999'],
        body: 'Mr. Aoun had an appointment with me on Monday at 10:00 to sign a new will. His present will leaves everything to his niece, Nadine Aoun. The new will left his whole estate, including his collection, to the National Museum, with a small allowance for Mademoiselle Aoun.\n\nHe told me he had informed his niece of this on Wednesday evening, "so that there are no surprises".' },
      { id: 'a9', type: 'table', title: 'Nadine\'s darkroom: search record', by: 'p4',
        caption: 'Items logged in Nadine Aoun\'s darkroom, Achrafieh, 13 November 1999',
        cols: ['Date', 'Darkroom log entry (Nadine\'s hand)', 'KCN used'],
        rows: [['14 Aug 1999', 'New jar, potassium cyanide, sealed', '50.00 g in jar'], ['2 Sep 1999', 'Toned 20 prints for Galerie Karam', '12.50 g'], ['30 Sep 1999', 'Toned 30 prints, exhibition', '18.00 g'], ['21 Oct 1999', 'Toned 15 prints for F. Karam', '9.25 g'], ['13 Nov 1999', 'POLICE: jar weighed on seizure', '10.00 g left']],
        note: 'The darkroom shows recent use. Fresh prints are drying on a line.' }
    ],
    puzzles: [
      { id: 'p1', title: 'When did the poison go in?', need: ['a1', 'a2'], kind: 'choice', opts: ['Before Joseph poured at 21:05', 'Between the pour and Ghassan\'s sip at 21:07', 'In the thirty seconds of darkness for lot 14', 'After the hammer fell at 21:10:55'], a: 2,
        prompt: 'Ghassan drank twice from the refilled glass. When was the poison added?', msg: 'Inspector Khoury sends the seating plan and everyone\'s statements.',
        hints: ['Cyanide works within a minute. Ghassan sipped at 21:07:10 and said "Perfect".', 'So it went in after 21:07:10 and before he drank at 21:11:08.', 'Listen at 5:22: a clink in the dark while the lights were off.'] },
      { id: 'p2', title: 'Who could reach the glass?', need: ['a5', 'a4'], kind: 'multi', opts: ['Nadine', 'Rana', 'Joseph', 'Fadi', 'Mme. Tueni'], a: [0, 2],
        prompt: 'In the dark, who could reach the glass on the side table without crossing in front of the screen? Pick everyone.', msg: 'The forensic lab sends its report.',
        hints: ['The glass stood on the small table between seats 6 and 7.', 'Anyone crossing the room would throw a shadow on the screen. Rana\'s seat is on the other side of Ghassan.', 'Nadine (seat 6, right beside it) and Joseph (standing just behind it).'] },
      { id: 'p3', title: 'What did the microphone hear?', need: ['p2', 'a2'], kind: 'choice', opts: ['Paper rustling', 'Several bracelets jingling', 'A lighter clicking', 'A tray being put down'], a: 1,
        prompt: 'At 5:22, close to the microphone, something is heard along with the clink. What, and whose could it be?', msg: 'Ghassan\'s lawyer writes to the inspector.',
        hints: ['Listen to the line at 5:22.', 'Who wears several bracelets? Read the descriptions.', 'Bangles jingling: Nadine wears a stack of turquoise bangles. Joseph needed both hands for his tray.'] },
      { id: 'p4', title: 'Catch the lie', need: ['a6', 'fa2'], kind: 'spot',
        text: 'NADINE: "I {sat beside Uncle all evening}. When the lights went down I {was watching the screen}. I {never touch his champagne}, he\'s very fussy about it. And I {gave up photography years ago}."', a: 3,
        prompt: 'Which part of Nadine\'s statement can you already prove is false?', msg: 'A judge allows a search of Nadine\'s darkroom.',
        hints: ['The lab says who uses potassium cyanide.', 'Fadi told you about some prints he bought last month.', 'She says she gave up photography, but she toned prints for Fadi in October.'] },
      { id: 'p5', title: 'Weigh the jar', need: ['a9', 'a7'], kind: 'code', len: 3, ans: ['250'],
        prompt: 'How many milligrams of potassium cyanide are missing from Nadine\'s jar that her own log does not explain?',
        hints: ['Start with 50 g and take away every amount she logged.', '50 − 12.5 − 18 − 9.25 = 10.25 g should be left. The police weighed 10.00 g.', '0.25 g is missing: 250 milligrams, exactly the dose in the glass.'] }
    ],
    questions: {
      nadine: [
        { id: 'na1', q: 'Where were you while the lights were down?', a: 'In my seat, next to Uncle, watching the necklace come up on the screen. Where else?' },
        { id: 'na2', q: 'Bracelets jingled by his glass in the dark.', need: ['p3'], a: 'Half the women in that room wear bracelets. You can\'t hang me for my jewellery.' },
        { id: 'na3', q: '250 milligrams are missing from your jar: the dose in his glass.', need: ['p5'], a: 'Six years. I washed him, fed him, read to him. And on Wednesday he told me he was giving it all to a museum. A museum! He said I was "young, I\'d manage". I just wanted him to keep his promise.' }
      ],
      rana: [
        { id: 'ra1', q: 'You were bidding against him.', a: 'Up to three hundred. Then I stopped. Ghassan always paid too much, it was his only weakness. I\'d have bought it from his estate in ten years for half.' },
        { id: 'ra2', q: 'Could you have reached his glass?', a: 'Across Ghassan? His glass was on his left, by Nadine. I\'d have had to lean over his lap in the middle of a slide show.' }
      ],
      joseph: [
        { id: 'jo1', q: 'Tell me about the refill at 21:05.', a: 'A fresh bottle of Krug. I poured Mr. Aoun\'s, then five more glasses for the second row. Everyone else is alive.' },
        { id: 'jo2', q: 'What did you see in the dark?', a: 'Not much. I had a full tray in both hands. But I felt Mademoiselle Nadine lean towards the little table, I thought to pick up her programme.' }
      ],
      fadi: [
        { id: 'fa1', q: 'Who was the telephone bidder?', a: 'A client of my gallery… all right. My assistant, on my instructions. I was pushing up the price of my own necklace. That\'s bad manners, not murder.' },
        { id: 'fa2', q: 'Do you know Nadine Aoun?', a: 'I buy her photographs. Lovely silver prints. She toned fifteen for me last month in her own darkroom; they still smelled of chemicals when she brought them.' }
      ]
    },
    solution: {
      culprit: 'nadine', motive: 'm1', method: 'w1', evidence: ['a2', 'a4', 'a7', 'a8', 'a9'],
      motives: [{ id: 'm1', t: 'He was about to leave his fortune to a museum instead of her' }, { id: 'm2', t: 'To stop him buying the necklace' }, { id: 'm3', t: 'A twenty-year rivalry between collectors' }, { id: 'm4', t: 'To hide that the necklace was a fake' }],
      methods: [{ id: 'w1', t: 'Dropped darkroom cyanide into his glass during the thirty seconds of darkness for lot 14' }, { id: 'w2', t: 'Poisoned the bottle before it was opened' }, { id: 'w3', t: 'Swapped his glass when the hammer fell' }, { id: 'w4', t: 'Put the poison in his glass while pouring' }],
      story: 'On Wednesday Ghassan Aoun told his niece Nadine that on Monday he would sign a new will leaving everything to the National Museum.\n\nNadine still toned photographs with potassium cyanide in her darkroom. She took 250 milligrams from the jar and brought it to the auction. When the lights went down for lot 14, she reached to the side table on her right and tipped it into her uncle\'s glass. The room microphone, standing beside the table, caught the clink of glass and the jingle of her bangles, and one turquoise bead snapped off under her seat.\n\nAt 21:11 Ghassan raised his glass to toast the necklace, as he always did, and drank.' }
  });
})();
