/* Case Files case: Snowbound at Kestrel Lodge. */
(function () {
  window.CF.add({
    id: 'kestrel',
    title: 'Snowbound at Kestrel Lodge',
    diff: 'Medium', level: 2,
    era: 'Swiss Alps, 1968', setting: 'Mountain lodge',
    minutes: '40–55',
    blurb: 'The night before he turns thirty, the heir to Kestrel Lodge is found dead in the ski shed. The road is buried. One set of boot prints leads straight to the guide.',
    brief: 'Sunday 3 March 1968, Kestrel Lodge, high above the village of Saint-Lys. Last night\'s storm buried the only road. At 07:30 the guide found Conrad Albrecht dead on the floor of the ski shed, struck on the back of the head. Today was his thirtieth birthday.\n\nThe gendarmes can\'t get up the mountain until Tuesday. You are a guest, and the manager has asked you to find out what happened before the killer can walk down the road. Read the snow, open the old man\'s desk, and talk to the four people who were in the lodge.',
    suspects: [
      { id: 'ingrid', name: 'Ingrid Albrecht', age: 33, role: 'Conrad\'s sister', desc: 'Lives in Geneva. Came up for her brother\'s birthday. Small, sharp and always cold.', look: { skin: '#f0d2b8', hair: '#c9a24a', hs: 2, coat: '#3a5a7a', acc: 'earrings' } },
      { id: 'henri', name: 'Henri Morel', age: 47, role: 'Mountain guide', desc: 'Has guided at Kestrel for twenty years. Very tall. Argued with Conrad about the new ski lift.', look: { skin: '#c99a72', hair: '#4a3a2a', hs: 3, coat: '#7a3a2a', acc: 'mustache' } },
      { id: 'felix', name: 'Felix Albrecht', age: 36, role: 'Cousin', desc: 'Played cards with Conrad until after midnight. Owes money to half the bars in Zurich.', look: { skin: '#e8c4a4', hair: '#2a2a2a', hs: 0, coat: '#4a4a3a', acc: 'tie' } },
      { id: 'greta', name: 'Greta Rossi', age: 58, role: 'Housekeeper', desc: 'Has kept the lodge since Conrad was a baby. Locks every door herself at night.', look: { skin: '#e0b896', hair: '#9a9a9a', hs: 1, coat: '#5a4a6a', acc: 'glasses' } }
    ],
    evidence: [
      { id: 'k1', type: 'doc', title: 'Letter from the manager', stamp: 'Road closed',
        head: ['Kestrel Lodge, Saint-Lys, Valais', 'From: Josef Brandt, manager', 'Sunday 3 March 1968, 08:15'],
        body: 'Sir, forgive me for asking a guest, but the telephone line is down and the radio tells me the gendarmes cannot come up before Tuesday.\n\nAt 07:30 Henri Morel found Mr. Conrad dead in the ski shed. He went to fetch his skis and saw the boot prints in the snow. I went out with him. I have touched nothing, and I have told everyone to stay inside.\n\nSix people slept in the lodge last night: Mr. Conrad, Miss Ingrid, Mr. Felix, Henri, Greta and myself. The doctor, Marchetti, is a guest too. Nobody can have come up from the valley: the road has been under two metres of snow since Saturday noon.\n\nI have put the lodge papers and the old master\'s study at your disposal.',
        sign: 'J. Brandt' },
      { id: 'k2', type: 'doc', style: 'memo', title: 'Dr. Marchetti\'s examination',
        head: ['Dr. P. Marchetti, guest in room 4', 'Examination of C. Albrecht, ski shed, 08:00'],
        body: 'One heavy blow to the back of the head with a hard, rounded object. Death was quick.\n\nThe body is stiff and cold. In this cold I put death between 01:00 and 03:00, and closer to the start of that than the end.\n\nThere is a light dusting of snow on the shoulders of his coat, but the ski shed has a roof and the floor around him is dry. He walked through falling snow to get there, then stayed inside.\n\nNo weapon was in the shed.',
        sign: 'P. Marchetti' },
      { id: 'k3', type: 'table', title: 'Weather log',
        caption: 'Lodge weather log kept by J. Brandt, night of 2–3 March 1968',
        cols: ['Time', 'Sky', 'New snow', 'Temperature'],
        rows: [['22:00', 'Heavy snow', '+4 cm', '−6 °C'], ['23:00', 'Heavy snow', '+4 cm', '−7 °C'], ['00:00', 'Steady snow', '+3 cm', '−8 °C'], ['01:00', 'Steady snow', '+3 cm', '−9 °C'], ['02:00', 'Light snow', '+2 cm', '−10 °C'], ['02:10', 'SNOW STOPS', '', ''], ['03:00', 'Clear, no wind', '0', '−14 °C'], ['06:00', 'Clear, no wind', '0', '−16 °C']],
        note: 'Readings from the station on the terrace. No wind all night, so nothing was blown about.' },
      { id: 'k4', type: 'plan', title: 'Plan of the lodge and sheds',
        rooms: [[2, 2, 30, 18, 'Study'], [34, 2, 22, 18, 'Kitchen + pantry'], [2, 22, 30, 40, 'Lounge'], [34, 22, 22, 16, 'Boot room'], [34, 40, 22, 22, 'Stairs to bedrooms'], [58, 3, 24, 7, 'Covered passage'], [82, 2, 16, 16, 'Woodshed'], [82, 20, 16, 24, 'Ski shed'], [58, 12, 22, 50, 'Open snow']],
        items: [[90, 32, 'Body', 1], [42, 28, 'Boot rack', 1], [12, 42, 'Fireplace', 0], [68, 36, 'Boot prints', 1], [38, 14, 'Pantry key hook', 0], [56, 35, 'Back door', 0]],
        note: 'The covered passage runs from the kitchen to the woodshed, so wood can be brought in dry. The woodshed and the ski shed share an inside door. The passage door in the kitchen is bolted at night.' },
      { id: 'k5', type: 'doc', style: 'note', title: 'Your notes on the boot prints',
        head: ['Notes made at 08:30, path from the back door to the ski shed'],
        body: 'Two sets of prints between the back door and the ski shed. Nothing else in the snow anywhere around the sheds.\n\nSET A: Conrad\'s ski boots, size 43. Going OUT only. The prints are soft and rounded, filled with about 5 cm of new snow.\n\nSET B: heavy boots, size 44, with nailed soles. OUT to the shed and BACK to the lodge. The edges are sharp and there is no new snow in them at all. The walker took short steps: 66 cm from heel to heel, very even, walking calmly.\n\nThe nailed size 44 sole is the pattern of a guide\'s boot.' },
      { id: 'k6', type: 'table', title: 'Boot room list',
        caption: 'Boot room, list kept by Greta Rossi',
        cols: ['Owner', 'Boots', 'Size', 'Sole'],
        rows: [['C. Albrecht', 'Ski boots', '43', 'Smooth leather'], ['H. Morel', 'Climbing boots (worn)', '44', 'Nailed'], ['H. Morel', 'Climbing boots (spare)', '44', 'Nailed'], ['F. Albrecht', 'Town boots', '44', 'Rubber'], ['I. Albrecht', 'Snow boots', '38', 'Rubber'], ['G. Rossi', 'Felt boots', '37', 'Felt']],
        note: 'Added at 07:45 in pencil: Henri\'s spare pair is back on the rack but WET inside, and there are two pairs of thick wool socks pushed down into the toes. Henri was wearing his other pair this morning.' },
      { id: 'k7', type: 'doc', style: 'note', title: 'Note found in Conrad\'s pocket',
        head: ['Folded card, inside pocket of Conrad\'s coat'],
        body: 'SKI SHED. ONE O\'CLOCK. COME ALONE. IT IS ABOUT THE LIFT.\n\n— H.\n\n(Written in pencil, in square capital letters.)' },
      { id: 'k8', type: 'news', title: 'Newspaper article on the lodge, 1966',
        paper: 'Le Courrier du Valais', date: 'Saturday, 13 August 1966',
        headline: 'Seventy-Five Years Under the Kestrelhorn',
        sub: 'The Albrecht family lodge marks its anniversary',
        body: 'When Otto Albrecht\'s grandfather raised Kestrel Lodge in 1891, the road from Saint-Lys was a mule track. Today the lodge welcomes skiers from Zurich, Milan and Paris, all under the 3,104-metre peak of the Kestrelhorn.\n\nOtto Albrecht, 71, still keeps the lodge\'s accounts in his study. "My son Conrad will take over," he says. "He wants a ski lift. I want peace and quiet. We will see who wins." His daughter Ingrid works for a bank in Geneva.\n\nThe guide Henri Morel, at the lodge since 1948, takes guests to the summit twice a week in summer.',
        side: { headline: 'Obituary, December 1967', body: 'Otto Albrecht of Kestrel Lodge died on 2 December, aged 72. He leaves a son, Conrad, and a daughter, Ingrid.' } },
      { id: 'k9', type: 'doc', style: 'note', title: 'Card taped under the study desk',
        head: ['Found taped under the top of Otto Albrecht\'s desk'],
        body: 'Desk lock: the height of our mountain, less the year this house was raised.\n\nO. A.' },
      { id: 'k10', type: 'doc', title: 'The will of Otto Albrecht', by: 'p1', stamp: 'Copy',
        head: ['Last will of Otto Albrecht', 'Signed at Sion, 4 May 1960', 'Witness: M. Favre, notary'],
        body: '1. Kestrel Lodge, its land and all my money shall pass to my son CONRAD on the day of his thirtieth birthday. Until that day everything is held in trust by M. Favre.\n\n2. If Conrad dies BEFORE his thirtieth birthday, everything shall pass instead to my daughter INGRID.\n\n3. Once Conrad turns thirty, Ingrid shall receive 20,000 francs and nothing more. She has had enough from me already.\n\n4. To Henri Morel, the summer hut on the Kestrelhorn, for life.\n\n5. To my nephew Felix, 5,000 francs, on condition he stays out of the casino.',
        sign: 'Otto Albrecht' },
      { id: 'k11', type: 'doc', style: 'memo', title: 'Page from the guide\'s handbook', by: 'p2',
        head: ['Swiss Alpine Club, Guide\'s Handbook, 1959', 'Chapter 12: Reading tracks in snow'],
        body: 'To guess the height of a missing climber from his tracks, measure his stride (heel to heel) where he walked calmly on the flat.\n\nA walking stride is about 0.41 of a person\'s height.\n\nSo: HEIGHT = STRIDE ÷ 0.41.\n\nExample: a stride of 74 cm means a climber of about 180 cm. Round to the nearest centimetre. Deep snow or a heavy pack makes the stride shorter; firm snow on the flat does not.' },
      { id: 'k12', type: 'table', title: 'Ski hire cards', by: 'p3',
        caption: 'Lodge ski hire cards, season 1967–68 (height is used to choose the length of the skis)',
        cols: ['Name', 'Height', 'Skis', 'Boots'],
        rows: [['C. Albrecht', '180 cm', '205 cm', 'own'], ['H. Morel', '192 cm', '215 cm', 'own'], ['F. Albrecht', '178 cm', '200 cm', 'own'], ['I. Albrecht', '162 cm', '180 cm', 'own'], ['G. Rossi', '157 cm', 'does not ski', '—'], ['J. Brandt', '174 cm', '195 cm', 'own'], ['P. Marchetti', '169 cm', '190 cm', 'hire']],
        note: 'Josef Brandt and Dr. Marchetti spent the night playing chess in the lounge with the night porter\'s radio on, and never left each other\'s sight.' },
      { id: 'k13', type: 'prints', title: 'Prints on the lounge poker', by: 'p4',
        found: { seed: 512, type: 'whorl', rot: -8, label: 'Partial print in soot on the brass knob of the poker missing from the lounge, found under the ski shed floorboards' },
        refs: [{ name: 'Henri Morel', seed: 133, type: 'arch' }, { name: 'Felix Albrecht', seed: 61, type: 'loop' }, { name: 'Ingrid Albrecht', seed: 512, type: 'whorl' }, { name: 'Greta Rossi', seed: 402, type: 'loop' }, { name: 'Conrad Albrecht', seed: 907, type: 'whorl' }],
        note: 'The handle was wiped, but the soot on the knob held one print. Dr. Marchetti says the knob fits the wound.' },
      { id: 'k14', type: 'doc', style: 'telegram', title: 'Telegram to Ingrid', by: 'fe2',
        head: ['PTT Suisse', 'Received Kestrel Lodge, Friday 1 March 1968, 11:05', 'To: Mlle I. Albrecht'],
        body: 'BANK HAS FOUND MISSING 60000 FRANCS IN CLIENT ACCOUNTS STOP RETURN SUM BY MONDAY 4 MARCH OR MATTER GOES TO POLICE STOP NO FURTHER DELAY STOP DIRECTOR BANQUE LEMAN' }
    ],
    puzzles: [
      { id: 'p1', title: 'Open the old man\'s desk', need: ['k8', 'k9'], kind: 'code', len: 4, ans: ['1213'],
        prompt: 'Otto Albrecht\'s desk has a 4-digit lock. What is the code?', msg: 'In the top drawer: a copy of Otto Albrecht\'s will.',
        hints: ['The card under the desk gives a subtraction.', 'The newspaper gives both numbers: the height of the Kestrelhorn and the year the lodge was raised.', '3,104 − 1891 = 1213.'] },
      { id: 'p2', title: 'When were the prints made?', need: ['k3', 'k5'], kind: 'choice', opts: ['Before 01:00, while it was snowing hard', 'Between 01:00 and 02:10, while it was still snowing', 'After 02:10, once the snow had stopped'], a: 2,
        prompt: 'Set B (the nailed boots, out and back) has sharp edges and no new snow inside. When was it made?', msg: 'Henri lends you his handbook to read the tracks properly.',
        hints: ['Set A filled with about 5 cm of new snow. Set B has none.', 'The weather log says when snow stopped falling.', 'Anyone walking before 02:10 would have left prints with snow in them. Set B was made after 02:10.'] },
      { id: 'p3', title: 'How tall was the walker?', need: ['k5', 'k11'], kind: 'code', len: 3, ans: ['161'],
        prompt: 'Use the handbook. How tall, in centimetres, was the person who made Set B?', msg: 'Greta brings the lodge\'s ski hire cards, which list everyone\'s height.',
        hints: ['Your notes give Set B\'s stride.', 'Height = stride ÷ 0.41.', '66 ÷ 0.41 = 160.97, so about 161 cm.'] },
      { id: 'p4', title: 'Who wore Henri\'s boots?', need: ['k12', 'k6'], kind: 'choice', opts: ['Henri Morel', 'Felix Albrecht', 'Ingrid Albrecht', 'Greta Rossi'], a: 2,
        prompt: 'The nailed boots are Henri\'s spare pair, but the walker was about 161 cm tall. Who made Set B?', msg: 'Under the ski shed floorboards you find the poker that went missing from the lounge.',
        hints: ['Henri is 192 cm. His stride would be about 79 cm.', 'Two people are close to 161 cm. Check the socks stuffed into the boots: they were far too big for the wearer.', 'Ingrid is 162 cm (a stride of about 66 cm). Greta, at 157 cm, would take about 64 cm steps.'] },
      { id: 'p5', title: 'The first trip', need: ['k4', 'gr2'], kind: 'choice', opts: ['She stepped in Conrad\'s own prints', 'She used the covered passage from the kitchen to the woodshed', 'She was hiding in the shed before the snow began', 'She climbed down from the balcony'], a: 1,
        prompt: 'Conrad died soon after 01:00, while it was still snowing, but no prints with snow in them lead back from the shed. How did the killer get there and back the first time?',
        hints: ['Look at the plan: is there a way to the ski shed that is under a roof?', 'Greta found something open in the morning that she had locked at 22:00.', 'The covered passage runs from the kitchen to the woodshed, and the woodshed opens into the ski shed. No snow, no prints.'] }
    ],
    questions: {
      ingrid: [
        { id: 'in1', q: 'Where were you last night?', a: 'In bed by eleven. I took a sleeping powder; the altitude gives me headaches. I heard nothing until Greta screamed.' },
        { id: 'in2', q: 'Your father\'s will makes you the heir if Conrad died before turning thirty.', need: ['k10'], a: 'Is that what it says? Father never discussed money with me. I came up here to give my brother a birthday present, nothing more.' },
        { id: 'in3', q: 'Your bank in Geneva wants 60,000 francs back by Monday.', need: ['k14'], a: 'That is a misunderstanding about some accounts. It will be cleared up. It has nothing to do with Conrad.' },
        { id: 'in4', q: 'The walker in Henri\'s boots was your height. And your print is on the poker.', need: ['k13'], a: 'One more day and it would all have been his, and I would have gone to prison. He only had to say yes to a loan. He laughed at me. Then he turned his back.' }
      ],
      henri: [
        { id: 'he1', q: 'The note in Conrad\'s pocket is signed "H.".', need: ['k7'], a: 'I never wrote that. I write like a farmer, all joined up and crooked. Look at my logbook. And if I want to talk to Conrad I knock on his door.' },
        { id: 'he2', q: 'The prints in the snow are your nailed boots.', need: ['k5'], a: 'My spare pair lives on the boot room rack. Anyone can take them. But look at the stride. I am nearly two metres tall; I don\'t walk like that.' },
        { id: 'he3', q: 'You argued with Conrad about the ski lift.', a: 'A lift would bring a thousand tourists and kill the mountain. Yes, I shouted. But the old man left me the summer hut whatever happens. I had nothing to gain.' }
      ],
      felix: [
        { id: 'fe1', q: 'You played cards with Conrad. When did he leave?', a: 'About half past twelve. He kept looking at his watch, then said he had to meet someone at one, "about the lift". He took his coat. I went to bed.' },
        { id: 'fe2', q: 'How are the family finances?', a: 'Mine are a joke, everyone knows that. Ingrid\'s are worse, she just hides it. A telegram came for her on Friday from her bank. She went white and burned it in the stove, but Greta kept the carbon from the post office.' },
        { id: 'fe3', q: 'Did Ingrid know about the will?', need: ['k10'], a: 'Know? She read it out to me last Christmas and laughed at the bit about "before his thirtieth birthday". She said, "Imagine, Felix, three more months and I\'d be rich."' }
      ],
      greta: [
        { id: 'gr1', q: 'Which doors do you lock at night?', a: 'All of them, at ten, as always. The front door, the back door, and the passage door in the kitchen. The passage key hangs on a hook in the pantry.' },
        { id: 'gr2', q: 'Was anything different this morning?', need: ['gr1'], a: 'The passage door was unbolted when I came down at six, and the key was back on its hook the wrong way round. And there was melted snow on the kitchen floor, near the back door.' },
        { id: 'gr3', q: 'Is anything missing from the lodge?', a: 'The poker from the lounge fireplace. It was there when I banked the fire at eleven. This morning it was gone.' }
      ]
    },
    solution: {
      culprit: 'ingrid', motive: 'm1', method: 'w1', evidence: ['k13', 'k12', 'k6', 'k10', 'k14'],
      motives: [{ id: 'm1', t: 'If Conrad died before his thirtieth birthday she inherited everything, and she needed money to cover a theft at her bank' }, { id: 'm2', t: 'Anger about the new ski lift' }, { id: 'm3', t: 'Gambling debts he refused to pay' }, { id: 'm4', t: 'Revenge for being fired from the lodge' }],
      methods: [{ id: 'w1', t: 'Lured him to the ski shed with a note signed "H.", went through the covered passage and struck him with the lounge poker, then walked out in Henri\'s spare boots after the snow stopped' }, { id: 'w2', t: 'Followed him across the snow and hit him with an ice axe' }, { id: 'w3', t: 'Pushed him from the balcony and moved the body' }, { id: 'w4', t: 'Waited in the shed before the snow began' }],
      story: 'Ingrid Albrecht had taken 60,000 francs from her bank\'s clients and had until Monday to pay it back. Her father\'s will gave her everything if Conrad died before his thirtieth birthday, on Sunday 3 March. She asked her brother for a loan; he laughed.\n\nShe slipped a note signed "H." into his things to send him to the ski shed at one o\'clock. Taking the poker from the lounge and the passage key from the pantry, she went through the covered passage to the woodshed and into the ski shed, struck him, hid the poker under the floorboards and went back the same way. No prints.\n\nShe expected the snow to cover Conrad\'s tracks. When it stopped at 02:10 she put on Henri\'s spare boots, stuffed with socks, and walked to the shed and back to point at the guide. But the boots were too big and her stride was her own: 66 cm, a person of 161 cm. Her print in the soot on the poker finishes it.'
    }
  });
})();
