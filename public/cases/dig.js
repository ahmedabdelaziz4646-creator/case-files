/* Case Files case: The Curse of Tomb 9. */
(function () {
  window.CF.add({
    id: 'dig',
    title: 'The Curse of Tomb 9',
    diff: 'Medium', level: 2,
    era: 'Luxor, 1924', setting: 'Archaeological dig',
    minutes: '40–55',
    blurb: 'A golden scarab vanishes from a locked storeroom, and a typed curse is left in its place. The workers are terrified. The thief is counting on it.',
    brief: 'Sunday 3 February 1924, the Whitmore Expedition camp on the west bank at Luxor. At 06:00 the foreman unlocked the storeroom tomb and found the gold scarab of Queen Neferu gone from its tray. In its place: a typed card promising death to anyone who touches it.\n\nHalf the workmen have gone home in fear, and the English are already blaming the villagers. Professor Whitmore, in bed with fever in Luxor, has asked you to find the truth. Match the curse to its typewriter, check the storeroom log, and find out who took the scarab, why, and where it is now.',
    suspects: [
      { id: 'crane', name: 'Dr. Arthur Crane', age: 46, role: 'Deputy director', desc: 'Runs the dig while the professor is ill. Keeps the object register and one of the two office keys. Says the curse is the work of "local thieves".', look: { skin: '#f0d2b8', hair: '#8a6a4a', hs: 3, coat: '#c9b48a', acc: 'mustache' } },
      { id: 'mahmoud', name: 'Mahmoud Gad', age: 51, role: 'Reis (foreman)', desc: 'Has led the expedition\'s workmen for fifteen seasons. Found the scarab missing at dawn.', look: { skin: '#8d5a3a', hair: '#ddd', hs: 0, coat: '#e8e0d0', acc: '' } },
      { id: 'evelyn', name: 'Evelyn Shaw', age: 29, role: 'Photographer', desc: 'Photographs every find. Works late in the darkroom. Owns a portable typewriter.', look: { skin: '#f0cdb0', hair: '#b06a3a', hs: 1, coat: '#5a6a5a', acc: 'earrings' } },
      { id: 'hassan', name: 'Hassan Fikry', age: 31, role: 'Antiquities Service inspector', desc: 'Watches the dig for the Egyptian government. Holds the spare storeroom key in a sealed envelope.', look: { skin: '#c9a07a', hair: '#1a1210', hs: 2, coat: '#2b2b3a', acc: 'tie glasses' } }
    ],
    evidence: [
      { id: 'd1', type: 'doc', title: 'Letter from Professor Whitmore', stamp: 'Stolen',
        head: ['Winter Palace Hotel, Luxor', 'From: Prof. J. Whitmore', 'Sunday 3 February 1924, 09:00'],
        body: 'My dear friend, I am flat on my back with fever and the doctor will not let me cross the river. You must be my eyes.\n\nThe scarab of Queen Neferu, gold with a lapis back, register No. 147, the finest thing we have ever found, has gone from the storeroom. The storeroom is Tomb 14, which we use as our magazine. It has an iron gate with one padlock, and a guard sits at it all night.\n\nA typed card was left in the scarab\'s tray. The men are frightened out of their wits. Dr. Crane wants to dismiss the whole village and call the police in to search their houses. Before he does, please find out what really happened.',
        sign: 'J. Whitmore' },
      { id: 'd2', type: 'doc', style: 'note', title: 'The curse card',
        head: ['Found in the empty tray of object No. 147, 06:00'],
        body: 'DEATH SHALL COME ON SWIFT WINGS TO WHOEVER TOUCHES THE SCARAB OF NEFERU. THE QUEEN HAS TAKEN BACK WHAT IS HERS. LEAVE THIS VALLEY BEFORE THE NILE RISES.\n\n(Typed in capital letters. Every letter E sits a little BELOW the line. Every letter T has NO cross-bar, so it looks like an I.)' },
      { id: 'd3', type: 'table', title: 'Typewriters in the camp',
        caption: 'Test sheets typed on every machine in the camp, 10:00 Sunday',
        cols: ['Machine', 'Kept in', 'Letter E', 'Letter T', 'Other'],
        rows: [['Remington No. 10', 'Dig house office', 'Sits below the line', 'No cross-bar', 'Faded ribbon'], ['Corona portable', 'Evelyn Shaw\'s room', 'Normal', 'No cross-bar', 'The A is filled with ink'], ['Olivetti M1 (French/Arabic)', 'Antiquities Service hut', 'Sits below the line', 'Normal', 'New ribbon']],
        note: 'There are no other typewriters on the west bank. Hotel machines in Luxor are across the river, and the ferry stops at sunset.' },
      { id: 'd4', type: 'plan', title: 'Plan of the expedition camp',
        rooms: [[2, 2, 14, 12, 'Office'], [16, 2, 13, 12, 'Darkroom'], [29, 2, 13, 12, 'Crane\'s room'], [2, 14, 20, 14, 'Dining room'], [22, 14, 20, 14, 'Evelyn\'s room'], [2, 32, 40, 14, 'Yard (plaster casts)'], [50, 2, 22, 20, 'Magazine (Tomb 14)'], [76, 2, 22, 20, 'Tomb 9'], [50, 30, 48, 16, 'Workmen\'s camp'], [2, 50, 96, 12, 'Path to the ferry']],
        items: [[61, 22, 'Iron gate', 1], [55, 14, 'Air shaft', 0], [56, 26, 'Guard', 0], [6, 9, 'Remington', 1], [20, 40, 'Cast crate', 1]],
        note: 'The magazine has only one way in: the iron gate. A small air shaft in the roof is covered by a fixed iron grille.' },
      { id: 'd5', type: 'table', title: 'Guard\'s log of the magazine gate',
        caption: 'Kept by the night guard, Sayed, Saturday 2 to Sunday 3 February 1924',
        cols: ['Time', 'Gate', 'Who', 'Reason'],
        rows: [['18:00', 'Locked', 'Reis Mahmoud', 'End of work'], ['20:30', 'Opened', 'Miss Shaw', 'New felt in the trays for photographs'], ['20:50', 'Locked', 'Miss Shaw', ''], ['21:40', 'Opened', 'Dr. Crane', 'To check the register'], ['21:50', 'Locked', 'Dr. Crane', ''], ['06:00', 'Opened', 'Reis Mahmoud', 'Start of work. Found tray 147 empty.']],
        note: 'Sayed sat at the gate all night by a lamp. The camp doctor confirms he had no fever and drank only tea.' },
      { id: 'd6', type: 'doc', style: 'memo', title: 'Page of the object register',
        head: ['Whitmore Expedition, object register, season 1923–24', 'Page 31'],
        body: '...\nNo. 146. Faience amulet, Bes. Tray 12.\nNo. 147. Scarab, gold and lapis, name of Queen Neferu. Tray 12.\nNo. 148. Alabaster jar lid. Tray 13.\n...\n\nEntry in Dr. Crane\'s hand, Saturday 2 Feb., 21:45:\n"Evening check. All 212 objects present and correct, incl. No. 147. A.C."' },
      { id: 'd7', type: 'doc', style: 'memo', title: 'Evelyn\'s dawn photograph of the air shaft',
        head: ['Glass plate No. 388, taken 06:20 Sunday', 'Description by E. Shaw'],
        body: 'The air shaft in the magazine roof, photographed from above at sunrise.\n\nThe iron grille is fixed into the rock with lead; none of it has been moved. The bars are 6 cm apart.\n\nThe night wind has left fine ripples in the sand all over the grille and around it. There is not one footprint, mark or scrape within ten metres. Nobody has been near the shaft since the wind dropped at about 20:00.' },
      { id: 'd8', type: 'table', title: 'Who holds which key', by: 'p1',
        caption: 'Expedition keys, list kept by Prof. Whitmore',
        cols: ['Key', 'Held by', 'Where the holder slept'],
        rows: [['Office (copy 1)', 'Prof. Whitmore', 'Winter Palace Hotel, Luxor (east bank) since Thursday'], ['Office (copy 2)', 'Dr. Crane', 'Dig house'], ['Magazine padlock', 'Hangs in the office', '—'], ['Magazine spare', 'Antiquities Service, sealed', 'H. Fikry'], ['Darkroom', 'Miss Shaw', 'Dig house']],
        note: 'The office is locked every evening at 19:00. Nobody else can go in to type, and the magazine key cannot be taken without going into the office.' },
      { id: 'd9', type: 'doc', title: 'Statement of the Antiquities inspector', stamp: 'Seal intact',
        head: ['Antiquities Service, Luxor west bank', 'Statement of H. Fikry', 'Sunday 3 February 1924, 08:30'],
        body: 'The spare key to the magazine padlock is kept in a sealed envelope in my hut. The envelope is closed with red wax and my personal seal.\n\nThis morning I opened my strongbox in front of Reis Mahmoud and Miss Shaw. The envelope was there and the wax was whole and unbroken. The key has not left it.\n\nI would add that under the new rules of the Service, every important find, including the scarab, must stay in Egypt. Dr. Crane told me on Friday that this "ruins the season".',
        sign: 'H. Fikry' },
      { id: 'd10', type: 'prints', title: 'Prints on the felt of tray 12', by: 'p2',
        found: { seed: 291, type: 'arch', rot: 7, label: 'Print in lapis dust on the new green felt of tray 12, in the hollow where the scarab lay' },
        refs: [{ name: 'Dr. Arthur Crane', seed: 291, type: 'arch' }, { name: 'Mahmoud Gad', seed: 615, type: 'loop' }, { name: 'Evelyn Shaw', seed: 77, type: 'whorl' }, { name: 'Hassan Fikry', seed: 438, type: 'arch' }, { name: 'Sayed (guard)', seed: 120, type: 'loop' }],
        note: 'The felt was laid fresh by Miss Shaw at 20:30 on Saturday, using gloves. Any print on it was made after 20:30.' },
      { id: 'd11', type: 'doc', style: 'note', title: 'Card in Dr. Crane\'s wallet', by: 'p3',
        head: ['Found in Dr. Crane\'s wallet when his room was searched'],
        body: 'Top line, in ink:\nCUMBERLAND\n1234567890\n\nUnderneath, in pencil:\nHaddad (Cairo): MEDD for 147. Paid on delivery of the box. Box goes with the casts on the 5th.\n\n(Dr. Crane served in the Cumberland Regiment during the war.)' },
      { id: 'd12', type: 'doc', title: 'Letter from a Cairo dealer', by: 'p4',
        head: ['E. HADDAD, Antiquities, Muski Street, Cairo', 'To: Dr. A. Crane, by hand', '28 January 1924'],
        body: 'Dear Doctor,\n\nI confirm our arrangement concerning the little queen\'s beetle. My man will meet the steamer at Cairo on the 7th and take charge of the case of plaster casts "for repacking". The sum agreed will be paid in gold on receipt.\n\nPlease make sure the item is well protected. Plaster, as you suggested, is ideal: nobody at customs breaks open a copy of a statue.\n\nYour servant,',
        sign: 'E. Haddad' },
      { id: 'd13', type: 'table', title: 'Shipping note', by: 'ev3',
        caption: 'Anglo-Egyptian Steamer Company, Luxor to Cairo, sailing 5 February 1924',
        cols: ['Case', 'Contents', 'Sender', 'Packed'],
        rows: [['W-21', 'Pottery for study', 'Prof. Whitmore', 'Fri 1 Feb, by Reis Mahmoud'], ['W-22', 'Photographic plates', 'Miss E. Shaw', 'Fri 1 Feb'], ['W-23', 'Plaster cast of the Neferu statue base, for the British Museum', 'Dr. A. Crane', 'Sun 3 Feb, 05:30, by Dr. Crane alone. Cast made Saturday night.']],
        note: 'Delivery address for case W-23, added in pencil: "c/o E. Haddad, Muski Street, for repacking."' }
    ],
    puzzles: [
      { id: 'p1', title: 'Which typewriter?', need: ['d2', 'd3'], kind: 'choice', opts: ['The Remington in the office', 'Evelyn\'s Corona portable', 'The inspector\'s Olivetti', 'A hotel machine in Luxor'], a: 0,
        prompt: 'The curse card has two faults in its letters. Which machine typed it?', msg: 'Professor Whitmore sends his list of who holds which key.',
        hints: ['Look at what the card says about the letters E and T.', 'Each machine has only one of the two faults, except one.', 'Only the Remington in the dig house office drops its E AND has a T with no cross-bar.'] },
      { id: 'p2', title: 'When did the scarab go?', need: ['d5', 'd7', 'd9'], kind: 'choice', opts: ['A workman reached it through the air shaft', 'The guard took it during the night', 'Someone used the inspector\'s spare key', 'It was taken between 21:40 and 21:50'], a: 3,
        prompt: 'The scarab was in tray 12 at 20:50. It was gone at 06:00. When was it taken?', msg: 'The police lab looks at the fresh felt of tray 12.',
        hints: ['Check every way into the magazine: the gate, the shaft and the spare key.', 'The shaft sand is untouched, the spare key\'s seal is whole, and the guard sat at the gate all night.', 'The only time the gate was open after Evelyn left was Dr. Crane\'s visit, 21:40 to 21:50. His "all present" entry is false.'] },
      { id: 'p3', title: 'Print in the lapis dust', need: ['d10'], kind: 'choice', opts: ['Dr. Arthur Crane', 'Mahmoud Gad', 'Evelyn Shaw', 'Hassan Fikry', 'Sayed (guard)'], a: 0,
        prompt: 'Whose print is in the hollow where the scarab lay?', msg: 'Dr. Crane\'s room is searched. A card in his wallet is written in some kind of code.',
        hints: ['The found print is an arch.', 'Crane and Hassan both have arches. Compare the ridges carefully.', 'It is Dr. Crane\'s print, made after 20:30.'] },
      { id: 'p4', title: 'The Cumberland code', need: ['d11'], kind: 'code', len: 4, ans: ['3500'],
        prompt: 'How many pounds was Haddad going to pay for No. 147?', msg: 'Hidden behind the card: a letter from the Cairo dealer Haddad.',
        hints: ['The top line of the card is a key: each letter of CUMBERLAND stands for the digit below it.', 'C=1, U=2, M=3, B=4, E=5, R=6, L=7, A=8, N=9, D=0.', 'MEDD = 3, 5, 0, 0 = 3,500 pounds.'] },
      { id: 'p5', title: 'Where is the scarab now?', need: ['d12', 'd13'], kind: 'choice', opts: ['Thrown into the Nile', 'Buried again in Tomb 9', 'Sealed inside the plaster cast in case W-23', 'Sewn into the lining of Crane\'s coat'], a: 2,
        prompt: 'The scarab is not on Dr. Crane or in his room. Where did he put it?',
        hints: ['Haddad\'s letter says what material protects the item.', 'Which case did Crane pack alone, at dawn, after making something on Saturday night?', 'Case W-23: the plaster cast, made on Saturday night with the scarab set inside it, addressed to Haddad.'] }
    ],
    questions: {
      crane: [
        { id: 'cr1', q: 'What did you do last night?', a: 'At twenty to ten I checked the magazine against the register, as I do every night. Everything was there, the scarab included; I wrote it down. Then I went to bed. Obviously somebody from the village got in afterwards.' },
        { id: 'cr2', q: 'The curse was typed on the office Remington.', need: ['p1'], a: 'Then one of the men must have got into the office. They can\'t read English, but they could copy something, I suppose.' },
        { id: 'cr3', q: 'Your print is in the lapis dust on the new felt.', need: ['p3'], a: 'I check every object with my own hands. Naturally I touched the tray.' },
        { id: 'cr4', q: 'Case W-23 is going to Haddad in Cairo, with a plaster cast inside it.', need: ['p5'], a: 'Twenty years of digging and what do I own? Whitmore gets the glory, the Service gets every object, and I get a pension that wouldn\'t keep a donkey. One small beetle. The villagers would have got over their fright.' }
      ],
      mahmoud: [
        { id: 'ma1', q: 'Tell me about this morning.', a: 'At six I opened the gate with Sayed. Tray 12 had a hole in it where the beetle should be, and that card. I cannot read English; Miss Shaw read it to me. Then I could not stop the men running home.' },
        { id: 'ma2', q: 'Could a workman have done this?', a: 'My men do not touch the magazine; they never hold the key. And the man who wrote that card wanted us to be afraid. A thief from the village would just take the gold and say nothing.' },
        { id: 'ma3', q: 'What about the air shaft?', need: ['d4'], a: 'A cat could not pass those bars. Miss Shaw and I went up at dawn. The sand was like the sea, not a mark on it.' }
      ],
      evelyn: [
        { id: 'ev1', q: 'Where were you last night?', a: 'In the darkroom developing the day\'s plates from nine until about eleven. I came out once, around a quarter past ten, to get water.' },
        { id: 'ev2', q: 'What did you do in the magazine at 20:30?', a: 'I laid fresh green felt in the trays so the objects photograph well. I wear cotton gloves for that. The scarab was in its place when I locked up at ten to nine.' },
        { id: 'ev3', q: 'Did you see anything when you went for water?', need: ['ev1'], a: 'Dr. Crane was in the yard by lamplight, pouring plaster into the mould for the Neferu statue base. He never works at night. At dawn I saw him nail it into a case himself. Here\'s the shipping note; I sent my plates with the same steamer.' }
      ],
      hassan: [
        { id: 'ha1', q: 'Could anyone have used your spare key?', a: 'No. The envelope is sealed with my own seal and was whole this morning. Reis Mahmoud and Miss Shaw saw me open the box.' },
        { id: 'ha2', q: 'How did Dr. Crane take the new rules?', a: 'Badly. Before, a foreign expedition could take half of what it found home. Now the important pieces stay in Egypt. He said to me, "Then why should anyone dig at all?"' },
        { id: 'ha3', q: 'You have a typewriter too.', a: 'An Olivetti, for my reports in French and Arabic. Its E is crooked, yes, but its T is perfect. Test it yourself.' }
      ]
    },
    solution: {
      culprit: 'crane', motive: 'm1', method: 'w1', evidence: ['d10', 'd5', 'd3', 'd11', 'd13'],
      motives: [{ id: 'm1', t: 'To sell it to the Cairo dealer Haddad for 3,500 pounds, since under the new rules it had to stay in Egypt' }, { id: 'm2', t: 'To frighten the workmen into leaving' }, { id: 'm3', t: 'To ruin Professor Whitmore\'s reputation' }, { id: 'm4', t: 'To give it to the British Museum' }],
      methods: [{ id: 'w1', t: 'Took it during his evening register check, wrote a false "all present" entry, typed a curse on the office Remington to blame the villagers, and sealed the scarab in a plaster cast bound for Cairo' }, { id: 'w2', t: 'Paid a workman to reach through the air shaft' }, { id: 'w3', t: 'Borrowed the inspector\'s spare key' }, { id: 'w4', t: 'Swapped it for a copy during the photographs' }],
      story: 'Dr. Arthur Crane had promised the scarab of Neferu to Ernest Haddad, a Cairo dealer, for 3,500 pounds. Under the Antiquities Service\'s new rules it would never leave Egypt any other way.\n\nOn Saturday night he opened the magazine at 21:40 "to check the register", took the scarab and wrote "all 212 objects present" in his own hand. He left a curse card typed on the office Remington, the only machine with both a dropped E and a T without a cross-bar, so that the theft would look like local superstition. Then he set the scarab in wet plaster for the "Neferu statue base" cast and nailed case W-23 shut at dawn, addressed to Haddad.\n\nThe untouched sand on the air shaft, the sealed spare key, the guard\'s log, his print in the lapis dust on the fresh felt and the coded card in his wallet leave only one answer.'
    }
  });
})();
