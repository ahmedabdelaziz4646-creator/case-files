/* Case Files case: The Oasis Falcon. Read the sand, the wind and the map. */
(function () {
  window.CF.add({
    id: 'oasis',
    title: 'The Oasis Falcon',
    diff: 'Easy', level: 1,
    era: 'Siwa, 2024', setting: 'Desert eco-lodge',
    minutes: '25–35',
    blurb: 'A prize falcon disappears from her mews on a moonlit desert night. The wind wiped the sand clean, then dropped. Whatever happened next is still written on the ground.',
    brief: 'Saturday 16 November 2024, the Palm Shadow eco-lodge, Siwa Oasis. At 05:30 the lodge manager found the mews empty. Zahra, a saker falcon worth more than the lodge earns in a year, was gone. The door latch had been lifted, not broken.\n\nA sandstorm blew most of the night, then died. Read the weather, the tracks in the sand and the map of the oasis. Find out who took Zahra, why, and where she is now.',
    suspects: [
      { id: 'omar', name: 'Omar Sennousi', age: 44, role: 'Rival falconer', desc: 'Runs a falconry camp 2 km away. Lost a bid to buy Zahra last spring. Wears heavy army boots, size 45.', look: { skin: '#a8724a', hair: '#1a1210', hs: 0, coat: '#c9b48a', acc: 'mustache' } },
      { id: 'lucy', name: 'Lucy Grant', age: 29, role: 'Wildlife blogger', desc: 'Writes "Wild & Free", a blog against keeping wild birds. Staying in Tent 4. Walks everywhere in leather sandals.', look: { skin: '#f0d2b8', hair: '#c9a24a', hs: 1, coat: '#6a8a5a', acc: 'glasses' } },
      { id: 'youssef', name: 'Youssef Aweis', age: 33, role: 'Lodge guide', desc: 'Feeds Zahra and drives the guests. Wears sandals too. Owes money in the village.', look: { skin: '#8d5a3a', hair: '#1a1210', hs: 0, coat: '#eee', acc: '' } },
      { id: 'mabrouka', name: 'Hagga Mabrouka', age: 61, role: 'Lodge cook', desc: 'Runs the kitchen and keeps quails and pigeons in the kitchen yard. Small and quick.', look: { skin: '#9a6a44', hair: '#222', hs: 2, coat: '#2a2a5a', acc: '' } }
    ],
    evidence: [
      { id: 'o1', type: 'doc', title: 'The manager\'s report', stamp: 'Missing',
        head: ['Palm Shadow eco-lodge, Siwa', 'Report by the manager, Saturday 16 November 2024, 06:10'],
        body: 'Youssef fed Zahra at 22:00 and closed the mews. At 05:30 I found the door open and the perch empty. The latch was lifted from outside. It cannot be opened from inside.\n\nThe storm that started at sunset blew sand over everything. Any tracks made while it blew are gone. Whatever is on the ground now was made after it stopped.\n\nI have left the mews exactly as I found it and photographed it. The lodge jeep is parked as usual.',
        sign: 'Adel Hassouna, manager' },
      { id: 'o2', type: 'table', title: 'Weather station log',
        caption: 'Palm Shadow roof weather station: night of 15–16 November 2024',
        cols: ['Time', 'Wind (km/h)', 'Notes'],
        rows: [['22:00', '41', 'Blowing sand'], ['23:00', '44', 'Blowing sand'], ['00:00', '37', 'Blowing sand'], ['00:30', '22', 'Light sand'], ['01:00', '3', 'Calm, clear, full moon'], ['02:00', '2', 'Calm'], ['04:00', '4', 'Calm'], ['05:00', '5', 'Calm']],
        note: 'Sand only moves on the ground when the wind is above about 15 km/h.' },
      { id: 'o3', type: 'scene', title: 'The mews at dawn',
        bg: [
          ['r', 0, 0, 160, 48, '#f1c98a'], ['r', 0, 0, 160, 18, '#f6dcae'], ['c', 136, 12, 5, '#fff7e0'],
          ['r', 0, 48, 160, 42, '#e2b878'], ['e', 30, 70, 40, 6, '#d6a964'], ['e', 120, 82, 50, 6, '#d6a964'],
          ['r', 20, 20, 46, 32, '#b9875a'], ['p', '16,22 43,10 70,22', '#8a5a34'], ['r', 36, 30, 14, 22, '#3a2412'], ['r', 50, 30, 1.6, 22, '#7a5a3a'],
          ['r', 48, 34, 4, 2, '#999'], ['r', 51, 33, 2, 1, '#bbb'],
          ['r', 26, 26, 6, 6, '#3a2412'], ['r', 56, 26, 6, 6, '#3a2412'],
          ['l', 40, 44, 46, 44, '#4a3a2a', 0.8],
          ['e', 72, 58, 1.6, 0.8, '#b48a54'], ['e', 80, 61, 1.6, 0.8, '#b48a54'], ['e', 88, 63, 1.6, 0.8, '#b48a54'], ['e', 96, 66, 1.6, 0.8, '#b48a54'], ['e', 104, 68, 1.6, 0.8, '#b48a54'], ['e', 112, 71, 1.6, 0.8, '#b48a54'], ['e', 120, 73, 1.6, 0.8, '#b48a54'], ['e', 128, 76, 1.6, 0.8, '#b48a54'],
          ['l', 73.2, 58, 74.6, 58.4, '#9a7444', 0.25], ['l', 89.2, 63, 90.6, 63.4, '#9a7444', 0.25], ['l', 105.2, 68, 106.6, 68.4, '#9a7444', 0.25], ['l', 121.2, 73, 122.6, 73.4, '#9a7444', 0.25],
          ['c', 64, 56, 0.6, '#7a5a4a'], ['c', 65, 55.4, 0.5, '#9a7a6a'], ['c', 63.4, 55, 0.4, '#7a5a4a'], ['l', 62, 57, 66, 54.5, '#d8d0c0', 0.3],
          ['r', 10, 74, 6, 4, '#8a4a2a'], ['r', 11, 72, 4, 2, '#6a3a1a'],
          ['l', 150, 78, 160, 75, '#9a8a6a', 0.4], ['l', 148, 82, 160, 79, '#9a8a6a', 0.4]
        ],
        spots: [
          [50, 31, 'Door latch', 'Lifted from outside and left hanging. No scratches, no force.'],
          [96, 62, 'Sandal prints', 'One line of sandal prints, about size 42, coming from the mews and heading east towards the lodge car park. The right sandal drags a broken strap: a thin line beside every right print.'],
          [64, 52, 'Quail feathers', 'Fresh quail feathers and a scrap of string. Falconers tie a quail to a string as a lure to call a falcon down.'],
          [13, 70, 'Leather hood', 'Zahra\'s spare hood, dropped on the sand. Covered by no sand at all.'],
          [154, 74, 'Tyre marks', 'Tyre marks from the car park, made after the wind stopped. They lead out of the lodge gate.']
        ],
        note: 'Photographed by the manager at 05:40, before anyone walked near the mews. Tap a numbered marker.' },
      { id: 'o4', type: 'map', title: 'Map of the oasis',
        water: ['M6 44 Q16 38 30 42 T44 50 Q40 58 26 58 T8 54 Q2 50 6 44Z'],
        roads: [[57, 31, 58, 6, 'Road to Bir Wahed (45 km)', 'main'], [50, 34, 12, 20, 'Track to the camps'], [50, 34, 62, 56, 'Path to Shali']],
        places: [[50, 34, 'Palm Shadow lodge', 1], [46, 30, 'Mews'], [54, 38, 'Kitchen yard'], [57, 31, 'Car park'], [12, 20, 'Omar\'s camp (2 km)'], [62, 56, 'Shali village (3 km)'], [58, 6, 'Bir Wahed rescue station (45 km)', 1], [20, 50, 'Salt lake']],
        scale: 'Distances by road or track are shown in brackets. The lodge jeep does about 45 km/h on the desert road.',
        note: 'Omar\'s camp is reached on foot or by camel along the track west. The rescue station takes injured wild birds, no questions asked.' },
      { id: 'o5', type: 'table', title: 'Lodge gate and jeep log', by: 'p1',
        caption: 'Night guard\'s book, 15–16 November 2024 (only movements after midnight)',
        cols: ['Time', 'Movement', 'Who', 'Jeep odometer'],
        rows: [['00:20', 'Walked out to the village', 'Youssef', ''], ['01:40', 'Jeep 2 out', 'Guest from Tent 4 ("sunrise photos")', '23,410 km'], ['03:20', 'Jeep 2 back', 'Guest from Tent 4', '23,500 km'], ['04:50', 'Walked back in', 'Youssef', '']],
        note: 'The guard dozed between about 01:00 and 01:35. Only one vehicle left the lodge all night.' },
      { id: 'o6', type: 'receipt', title: 'Kitchen yard chit', by: 'ma1',
        head: ['PALM SHADOW KITCHEN', 'Live birds for guests'], meta: ['Fri 15/11/2024 18:45', 'Room/tent: 4'],
        items: [['Live quail x1', '150'], ['Ball of string', '10']], total: 'EGP 160 (charged to Tent 4)', foot: 'Signed: L. Grant. "For a photo shoot."' },
      { id: 'o7', type: 'doc', style: 'memo', title: 'Rescue station intake record', by: 'p3',
        head: ['Bir Wahed Bird Rescue Station', 'Intake no. 2024/311'],
        body: 'Arrived: Saturday 16 November 2024, 02:30.\nBird: female saker falcon, adult, wearing a leather anklet with the letters "PS". Healthy and well fed. No injury found.\nBrought by: a foreign woman, about 30, fair hair, glasses. Gave no name. Said she "found it hurt by the road" and asked us to release it in the wild. Left a donation of EGP 2,000 in cash.\n\nThe bird is in our flight cage and has not been released.' },
      { id: 'o8', type: 'doc', style: 'post', title: 'Draft post found on Lucy\'s laptop', by: 'p4',
        head: ['Wild & Free (unpublished draft)', 'Saved Saturday 16 November 2024, 04:12'],
        body: 'Tonight I did something I have written about for years. Under a full moon I opened a cage and gave a falcon back to the sky, or at least to people who will.\n\nShe came down to the lure as if she had been waiting for me. I didn\'t sleep. I don\'t regret it.\n\n(Don\'t post until I\'m home. Delete the location.)' }
    ],
    puzzles: [
      { id: 'p1', title: 'When could the tracks be made?', need: ['o1', 'o2'], kind: 'code', len: 4, ans: ['0100'],
        prompt: 'Everything on the ground was made after the sand stopped blowing. From what time could the tracks have been made? Answer as HHMM.', msg: 'The night guard hands over his book.',
        hints: ['Sand moves when the wind is above about 15 km/h.', 'Find the first reading below 15 km/h.', 'At 01:00 the wind fell to 3 km/h.'] },
      { id: 'p2', title: 'Whose sandals?', need: ['o3'], kind: 'multi', opts: ['Omar', 'Lucy', 'Youssef', 'Hagga Mabrouka'], a: [1, 2],
        prompt: 'The prints by the mews were made by size 42 sandals. Who could have made them? Pick everyone who fits.',
        hints: ['Read each suspect\'s description.', 'Omar wears boots. Mabrouka is small.', 'Lucy and Youssef both wear sandals.'] },
      { id: 'p3', title: 'Where did the jeep go?', need: ['o4', 'o5'], kind: 'choice', opts: ['Omar\'s falconry camp', 'Shali village', 'Bir Wahed bird rescue station', 'The salt lake'], a: 2,
        prompt: 'Jeep 2 was out between 01:40 and 03:20. Use the odometer and the map: where did it go?', msg: 'The rescue station sends its intake record.',
        hints: ['How many kilometres did the jeep drive?', '23,500 − 23,410 = 90 km, there and back.', '45 km each way: the Bir Wahed rescue station.'] },
      { id: 'p4', title: 'Put the night in order', need: ['o5', 'o7'], kind: 'order',
        items: ['The wind drops and the sand settles', 'Someone in sandals calls Zahra down to a quail lure', 'Jeep 2 leaves the lodge', 'A falcon arrives at the rescue station', 'Jeep 2 comes back', 'The manager finds the mews empty'],
        prompt: 'Put what happened in the right order, from first to last.', msg: 'With the timeline in hand, the manager opens Tent 4\'s laptop.',
        hints: ['The tracks were made after the wind dropped.', 'The jeep left at 01:40 and was back at 03:20.', 'Wind drops (01:00), lure, jeep out (01:40), rescue (02:30), jeep back (03:20), empty mews (05:30).'] }
    ],
    questions: {
      omar: [
        { id: 'om1', q: 'Where were you last night?', a: 'In my camp with six German tourists, telling falcon stories round the fire until two. Ask any of them. And I don\'t steal birds, I win them.' },
        { id: 'om2', q: 'You wanted to buy Zahra.', a: 'Everyone wanted Zahra. I offered a fair price and lost. That\'s falconry.' }
      ],
      lucy: [
        { id: 'lu1', q: 'Did you leave the lodge last night?', a: 'I took the jeep out for sunrise photos. The light on the dunes is incredible.' },
        { id: 'lu2', q: 'Sunrise is at 06:20. You were back at 03:20.', need: ['p3'], a: 'Fine. Yes. I took her to Bir Wahed. A wild falcon is not a lodge ornament. She\'s safe, and she\'ll fly free. Arrest me if you want.' },
        { id: 'lu3', q: 'What happened to your sandals?', a: 'The strap broke on the dunes yesterday. Why?' }
      ],
      youssef: [
        { id: 'yo1', q: 'Where were you after midnight?', a: 'In Shali at my cousin\'s wedding. I walked there at twenty past twelve and back before five. The whole village saw me dance.' },
        { id: 'yo2', q: 'You owe money in the village.', a: 'Yes. And if I sold Zahra I could pay it ten times. But I\'ve fed her every day for four years. I would sooner sell my own arm.' }
      ],
      mabrouka: [
        { id: 'ma1', q: 'Does anyone buy live birds from your yard?', a: 'Guests, for photos sometimes. Last night the English girl from Tent 4 bought a quail and some string. I wrote her a chit.' },
        { id: 'ma2', q: 'Did you see anything in the night?', a: 'At half past one I got up for the dawn bread. The jeep\'s lights went out of the gate soon after.' }
      ]
    },
    solution: {
      culprit: 'lucy', motive: 'm1', method: 'w1', evidence: ['o3', 'o5', 'o6', 'o7', 'o8'],
      motives: [{ id: 'm1', t: 'She believes wild falcons should be free and wanted to save Zahra' }, { id: 'm2', t: 'To sell Zahra to a Gulf buyer' }, { id: 'm3', t: 'To ruin the lodge\'s reputation' }, { id: 'm4', t: 'To win Zahra for a rival camp' }],
      methods: [{ id: 'w1', t: 'Called Zahra down with a quail lure after the storm and drove her to the rescue station in the lodge jeep' }, { id: 'w2', t: 'Walked her to a camp on foot during the storm' }, { id: 'w3', t: 'Let her fly away from the mews' }, { id: 'w4', t: 'Hid her in the kitchen yard' }],
      story: 'Lucy Grant had written for years that wild falcons should not be kept. At the Palm Shadow lodge she decided to act.\n\nAt 18:45 she bought a live quail and string from the kitchen yard. When the storm died at 01:00 she walked to the mews in her broken sandal, lifted the latch, called Zahra down to the quail and hooded her. At 01:40 she drove out in Jeep 2, saying she was going to photograph the sunrise. At 02:30 she handed Zahra to the Bir Wahed rescue station as an "injured bird" and was back at 03:20 with 90 km on the clock.\n\nThe settled sand, the odometer, the chit and her own draft post tell the story. Zahra is safe in the rescue station\'s flight cage.' }
  });
})();
