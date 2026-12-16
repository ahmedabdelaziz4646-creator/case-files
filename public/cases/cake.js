/* Case Files case: The Stolen Birthday Cake. A party case for big groups: a doorbell camera, a dog's alibi and a cake that says the wrong thing. */
(function () {
  const strip = window.CF.strip;
  // One paw print, always the same shape and the same way round.
  const paw = (x, y) => [['e', x, y, 2.2, 1.6, '#5a3218'], ['c', x - 2.2, y - 2.4, 0.8, '#5a3218'], ['c', x - 0.8, y - 3.1, 0.8, '#5a3218'], ['c', x + 0.8, y - 3.1, 0.8, '#5a3218'], ['c', x + 2.2, y - 2.4, 0.8, '#5a3218']];
  const paws = [];
  for (let i = 0; i < 8; i++) paws.push(...paw(122 - i * 12, 84 - (i % 2) * 3));
  // A person in Laila's photo: body and head, lit by the projector.
  const guest = (x, y, coat, skin, tall) => [['r', x - 4, y, 8, tall || 12, coat], ['c', x, y - 3, 3, skin]];

  window.CF.add({
    id: 'cake',
    title: 'The Stolen Birthday Cake',
    diff: 'Hard', level: 3,
    era: 'Cairo, 2025', setting: 'A 30th birthday party',
    minutes: '80–100',
    blurb: 'Ten minutes before the candles, a three-tier birthday cake vanishes and chocolate paw prints point at the dog. Made for birthday parties: there is a lot to read, so it plays best with 4 to 8 detectives who split up the clues.',
    brief: 'Friday 12 December 2025, 21:45. The Fahmy house in Heliopolis, Cairo. Yasmin Fahmy turns 30 tonight, and her family and friends have thrown her a party.\n\nThe cake came from Pâtisserie Délice at seven: three tiers of chocolate and pistachio in a big white box, put in the pantry fridge. At 21:30, ten minutes before the candles, Yasmin\'s mother Hoda went to fetch it. The fridge was empty, the pantry back door was open, and a trail of chocolate paw prints led outside.\n\nEveryone is blaming Biscuit the dog. Hoda is not so sure. Nobody leaves until the cake is found, and until you know who took it, why and how.',
    suspects: [
      { id: 'dina', name: 'Dina Saleh', age: 30, role: 'Best friend and party planner', desc: 'Yasmin\'s best friend since school. Organised the whole party, ordered the cake, and has said "I am NOT stressed" eleven times tonight.', look: { skin: '#d9a57a', hair: '#1a1210', hs: 1, coat: '#1a1a1a', acc: 'earrings' } },
      { id: 'karim', name: 'Karim Nabil', age: 32, role: 'Yasmin\'s boyfriend', desc: 'Tall, quiet and nervous all evening. Keeps patting his pockets.', look: { skin: '#c9a07a', hair: '#2a1a10', hs: 0, coat: '#7a7a7a', acc: 'beard' } },
      { id: 'omar', name: 'Omar Fahmy', age: 17, role: 'Yasmin\'s little brother', desc: 'Streams video games, loves a prank, and has been "upstairs" for most of the party.', look: { skin: '#c9a07a', hair: '#1a1210', hs: 2, coat: '#c9a24a', acc: 'cap' } },
      { id: 'mervat', name: 'Aunt Mervat', age: 58, role: 'Yasmin\'s aunt, home baker', desc: 'Baked every one of Yasmin\'s birthday cakes for 29 years. This year nobody asked her.', look: { skin: '#d9a57a', hair: '#3a2a20', hs: 1, coat: '#2a2a2a', acc: 'glasses scarf' } },
      { id: 'hany', name: 'Hany Adel', age: 35, role: 'DJ', desc: 'Hired for the night. His van is parked in the driveway, full of speakers.', look: { skin: '#a8714a', hair: '#1a1a1a', hs: 0, coat: '#1a1a1a', acc: 'cap' } },
      { id: 'laila', name: 'Laila Fahmy', age: 26, role: 'Cousin and photographer', desc: 'Made the slideshow "Thirty Years of Yasmin" and has photographed every face in the house.', look: { skin: '#e0b896', hair: '#5a3a20', hs: 1, coat: '#1a1a1a', acc: 'glasses' } }
    ],
    evidence: [
      { id: 'b1', type: 'doc', title: 'A note from Hoda Fahmy', stamp: 'Urgent',
        head: ['From: Hoda Fahmy, Yasmin\'s mother', 'To: the party detectives', 'Friday 12 December 2025, 21:45'],
        body: 'At half past nine I went to the pantry to bring out the cake for the candles. The fridge was empty. The back door was open and there were chocolate paw prints all over my floor.\n\nEveryone says Biscuit did it. Biscuit is a dog the size of a sofa cushion and the cake weighs six kilos. Omar swears the dog was with him all night, but Omar swears a lot of things.\n\nNobody has touched anything. The ice cream is in the freezer, the candles are waiting, and Yasmin thinks we are "having trouble with the lighter". Please find my daughter\'s cake.',
        sign: 'Hoda' },
      { id: 'b2', type: 'doc', style: 'post', title: 'The party invitation',
        head: ['You\'re invited!', 'Yasmin turns 30 today!'],
        body: 'Friday 12 December 2025, from 18:30\nThe Fahmy house, 14 Al-Merghany Street, Heliopolis\n\nThe programme:\n18:30  Welcome drinks on the terrace\n19:30  Dinner\n21:15  Slideshow: "Thirty Years of Yasmin" by cousin Laila (lights off, phones away!)\n21:40  Cake and candles\n22:00  DJ Hany until late\n\nDress code: black and gold.\nPhoto booth with a height wall in the hall: come and see how much you\'ve grown!\n\nRSVP to Dina, who is organising everything and is NOT stressed.' },
      { id: 'b3', type: 'plan', title: 'Plan of the Fahmy house',
        rooms: [[2, 2, 40, 30, 'Living room (slideshow)'], [44, 2, 22, 30, 'Hall, photo booth'], [68, 2, 30, 14, 'Kitchen'], [68, 18, 30, 14, 'Pantry'], [2, 34, 48, 28, 'Terrace and garden'], [52, 34, 46, 28, 'Driveway']],
        items: [[8, 10, 'Slideshow screen', 0], [46, 10, 'Height wall', 0], [46, 18, 'Stairs up', 0], [46, 27, 'Front door camera', 1], [88, 24, 'Fridge', 1], [70, 29, 'Back door', 1], [74, 50, 'DJ\'s van', 1]],
        note: 'The pantry back door opens onto a path along the side of the house, round to the driveway. The doorbell camera at the front door looks across the driveway, the DJ\'s van and the gate. The stairs go up to Omar\'s room, whose window looks down on the driveway.' },
      { id: 'b4', type: 'scene', title: 'The pantry',
        bg: [
          ['r', 0, 0, 160, 62, '#d9ccb0'], ['r', 0, 62, 160, 28, '#8f8068'], ['l', 0, 62, 160, 62, '#6a5c48', 0.6],
          ['r', 36, 10, 56, 2, '#8a6a42'], ['r', 36, 24, 56, 2, '#8a6a42'], ['r', 40, 4, 5, 6, '#c9a24a'], ['r', 48, 5, 6, 5, '#b84a2a'], ['r', 58, 3, 4, 7, '#e8e0c8'], ['r', 70, 17, 8, 7, '#6a8a4a'], ['r', 82, 18, 6, 6, '#d8b060'],
          ['r', 34, 46, 60, 4, '#6a4a2a'], ['r', 36, 50, 56, 18, '#8a6a42'],
          ['r', 52, 39, 6, 7, '#5a3218'], ['r', 51.5, 38, 7, 1.6, '#e8e0c8'], ['e', 64, 45.4, 3.6, 0.9, '#e8e0c8'],
          ['r', 6, 16, 24, 58, '#5a4632'], ['r', 8, 18, 20, 56, '#141c2a'], ['p', '8,18 16,22 16,70 8,74', '#7a5a3a'],
          ['r', 104, 10, 34, 64, '#e8ecec'], ['r', 106, 12, 30, 60, '#f8fbfb'], ['l', 106, 30, 136, 30, '#c8d0d0', 0.6], ['l', 106, 48, 136, 48, '#c8d0d0', 0.6],
          ['r', 110, 20, 3, 10, '#6aa0c8'], ['r', 116, 22, 8, 8, '#f0e0a0'], ['r', 126, 40, 6, 8, '#e8a0a0'], ['e', 121, 70, 11, 1.2, '#c8a88a'],
          ['p', '138,10 152,14 152,70 138,74', '#dfe4e4'], ['r', 140, 40, 11, 2, '#c8d0d0'], ['r', 141, 35, 6, 5, '#f2e08a'], ['r', 147.6, 36.6, 2.6, 3, '#2a3a8a'],
          ['r', 141, 18, 9, 10, '#fff6c8'], ['l', 142, 21, 149, 21, '#555', 0.3], ['l', 142, 23.5, 148, 23.5, '#555', 0.3], ['l', 142, 26, 147, 26, '#555', 0.3]
        ].concat(paws),
        spots: [
          [121, 58, 'Pantry fridge', 'The bottom shelf, where the cake box stood, is empty: just a ring of cocoa dust from the bottom of the box. In the door, tucked behind the butter, is a small blue velvet box.'],
          [80, 74, 'Paw prints', 'Brown paw prints run from the fridge to the back door, about 40 cm apart. Every one is exactly the same: the same paw, the same four toes, all pointing the same way. They smell of hazelnut, not of cake.'],
          [55, 34, 'Jar of chocolate spread', 'Open on the counter, with its lid beside it. Someone has scooped some out with their fingers.'],
          [18, 12, 'Back door', 'Wide open onto the path along the side of the house. It is 12°C outside. The path leads round to the driveway.'],
          [145, 14, 'Note on the fridge door', 'In Papa\'s writing: "The doorbell camera app is on the kitchen tablet. PIN: the year our birthday girl was born, then our house number. Don\'t tell Omar!"']
        ],
        note: 'Photographed by Hoda at 21:32, before anyone touched anything. Tap a numbered marker.' },
      { id: 'b5', type: 'table', title: 'The photo booth height wall',
        caption: 'The height wall in the hall: Laila wrote each guest\'s height beside their photo as they posed',
        cols: ['Guest', 'Height (cm)', 'Wearing'],
        rows: [['Yasmin Fahmy', '168', 'Gold sequin dress'], ['Dina Saleh', '160', 'Black jumpsuit, gold clutch bag'], ['Karim Nabil', '188', 'Black shirt; grey wool jacket on the hall hook'], ['Omar Fahmy', '181', 'Gold hoodie'], ['Aunt Mervat', '159', 'Black abaya with gold trim'], ['Laila Fahmy', '171', 'Black dress'], ['Hany Adel', '176', 'Black T-shirt, gold cap'], ['Hoda Fahmy', '167', 'Gold kaftan'], ['Sameh Fahmy', '175', 'Black suit']],
        note: 'Measured with shoes on, between 18:30 and 19:30. Almost everyone is in black.' },
      { id: 'b6', type: 'receipt', title: 'The bakery receipt',
        head: ['PÂTISSERIE DÉLICE', 'Korba, Heliopolis', 'Since 1987'],
        meta: ['Order DL-4471', 'Delivered Fri 12/12/2025 19:10', 'Signed for by: D. Saleh'],
        items: [['Three-tier cake, chocolate and pistachio', '2,400.00'], ['Custom message in gold piping', '150.00'], ['Delivery, Heliopolis', '60.00']],
        total: 'EGP 2,610.00', foot: 'Paid online by Dina Saleh. Keep refrigerated. We pipe your message exactly as written on your order.' },
      { id: 'b7', type: 'cctv', title: 'Doorbell camera', by: 'p1',
        scene: {
          cam: 'FRONT DOOR  14 AL-MERGHANY', date: 'FRI 12-12-2025', start: '21:00:00', dur: 2700,
          note: 'Saved footage from 21:00 to 21:45. The family painted height marks on the porch pillar when the children were small.',
          marks: [1015, 1100, 1860, 2280],
          bg: [
            ['r', 0, 0, 160, 80, '#1c2230'], ['r', 0, 0, 160, 30, '#141a26'], ['r', 0, 80, 160, 10, '#3a3a3a'],
            ['r', 0, 48, 8, 32, '#3a3f48'], ['l', 2, 48, 2, 80, '#20242a', 0.6], ['l', 5, 48, 5, 80, '#20242a', 0.6], ['t', 1, 46, 'GATE', 2.2, '#8a92a0'],
            ['r', 12, 64, 16, 16, '#24402a'], ['c', 20, 62, 6, '#2c4a32'],
            ['r', 124, 30, 10, 50, '#7a7264'], ['r', 136, 34, 20, 46, '#5a3a2a'], ['r', 138, 36, 16, 44, '#6a4632'], ['c', 151, 58, 0.8, '#c9a24a'], ['c', 146, 30, 1.6, '#f2e6b0'],
            ['r', 140, 76, 12, 4, '#4a3a30']
          ].concat(strip(129, 80)),
          actors: [
            { kind: 'van', c: '#2e2e34', text: 'DJ HANY', p: [[0, 50, 80], [2700, 50, 80]] },
            { c: '#8a8a8a', l: '#151515', sh: '#111', skin: '#d9a57a', hair: '#1a1210', h: 0.889, bag: '#f4f0e8', bagS: 2, p: [[1015, 165, 80], [1028, 119, 80], [1034, 119, 80], [1052, 72, 80]] },
            { c: '#8a8a8a', l: '#151515', sh: '#111', skin: '#d9a57a', hair: '#1a1210', h: 0.889, p: [[1052, 72, 80], [1088, 72, 80], [1104, 119, 80], [1110, 119, 80], [1124, 165, 80]] },
            { c: '#d8b040', dress: 1, l: '#d8b040', sh: '#111', skin: '#d9a57a', hair: '#3a2a20', h: 0.928, p: [[1860, 146, 80], [1868, 128, 80], [1892, 128, 80], [1900, 146, 80]] },
            { c: '#151515', l: '#151515', sh: '#111', skin: '#c9a07a', hair: '#2a1a10', h: 1.044, p: [[2280, 146, 80], [2310, 8, 80], [2330, 8, 80], [2366, 146, 80]] }
          ]
        } },
      { id: 'b8', type: 'doc', style: 'memo', title: 'Everyone\'s statements', by: 'p2',
        head: ['Taken by Hoda Fahmy in the kitchen, 21:50 to 22:00'],
        body: 'DINA: "I sat next to Yasmin on the sofa for the whole slideshow. I didn\'t move once. I haven\'t been in the pantry since the cake came at seven."\n\nKARIM: "I stood by the window during the slideshow. My jacket? On the hook in the hall, I took it off when I arrived. I haven\'t been in the pantry all night."\n\nOMAR: "I skipped the slideshow. I\'ve seen baby photos of Yasmin a million times. I was streaming upstairs with Biscuit, door locked."\n\nAUNT MERVAT: "Front row, of course. Laila put in the photo of me holding Yasmin at her christening. And for the record, I offered to bake."\n\nHANY: "At my desk the whole time, playing the slideshow music. My van? The back latch is broken. Anyone could open it."\n\nLAILA: "I was running the projector and taking reaction photos. I\'ve got the pictures if you want them."' },
      { id: 'b9', type: 'scene', title: 'Laila\'s photo of the slideshow', by: 'la1',
        bg: [
          ['r', 0, 0, 160, 90, '#161a26'], ['p', '4,4 54,4 120,90 0,90', '#1e2434'], ['r', 4, 4, 50, 30, '#9ab0d0'], ['r', 6, 6, 46, 26, '#c8d6e8'],
          ['c', 29, 22, 6, '#e8c4a0'], ['r', 21, 10, 16, 7, '#f0e8f0'], ['r', 23, 8, 12, 3, '#e0a0b0'], ['l', 29, 4, 29, 8, '#f2d36b', 0.6],
          ['r', 138, 8, 18, 34, '#26344e'], ['l', 147, 8, 147, 42, '#1a2234', 0.6],
          ['r', 4, 62, 18, 10, '#2a2a2a'], ['r', 6, 60, 6, 2, '#5a5a5a'],
          ['r', 58, 54, 60, 16, '#3a3040'], ['r', 56, 50, 64, 6, '#463a4e'], ['r', 124, 54, 14, 16, '#3a3040'],
          ['r', 84, 55, 7, 4, '#d8b040']
        ].concat(guest(12, 50, '#1a1a1a', '#a8714a'), guest(28, 64, '#1e1e1e', '#d9a57a'), [['r', 24, 66, 8, 1.2, '#c9a24a']], guest(68, 46, '#c9a24a', '#e0b896'), guest(104, 46, '#b89430', '#d9a57a'), guest(130, 46, '#1a1a1a', '#c9a07a'), guest(146, 30, '#1a1a1a', '#c9a07a', 26), [['t', 112, 86, '12.12.2025  21:18', 3, '#f0c040']]),
        spots: [
          [29, 38, 'The screen', 'Slide 23 of 140: Yasmin, aged two, with her birthday cake on her head.'],
          [12, 40, 'DJ desk', 'Hany, headphones on, fading in the music.'],
          [28, 56, 'Front row', 'Aunt Mervat on a floor cushion, laughing so hard she is crying, in her black abaya with gold trim.'],
          [68, 38, 'Yasmin', 'The birthday girl in gold sequins, hiding her face from a photo of herself aged two.'],
          [87, 50, 'The seat beside Yasmin', 'Empty. The cushion is still dented, and a small gold clutch bag lies on it.'],
          [117, 38, 'Hoda and Sameh', 'Yasmin\'s parents, on the end of the sofa and in the armchair.'],
          [146, 20, 'By the window', 'Karim, in a black shirt, watching Yasmin instead of the screen. No jacket.'],
          [130, 80, 'Camera clock', 'Laila set her camera clock to the minute this morning: 21:18.']
        ],
        note: 'One of Laila\'s reaction shots, lit only by the projector. Tap a numbered marker.' },
      { id: 'b10', type: 'audio', title: 'Omar\'s live stream', by: 'om1',
        label: 'Live stream "FAHMY_GAMING", saved recording', meta: 'Friday 12 December 2025, 21:05 to 21:35 · 30 minutes', dur: 1800,
        lines: [
          [0, 'Omar', 'Yo chat, we\'re live. I escaped the slideshow. Biscuit is on guard duty. Say hi, Biscuit.'],
          [6, '', '[A small dog barks twice, right next to the microphone.]'],
          [95, 'Omar', 'Door\'s locked. Mama shut him in here at a quarter to seven, he jumps on the aunties.'],
          [430, 'Omar', 'Chat keeps asking about the prank. Patience. At the candles. Gold confetti cannon. Legendary.'],
          [720, '', '[Biscuit starts growling, then barks at the window.]'],
          [728, 'Omar', 'Biscuit, what? … (a chair creaks) Someone\'s out by the DJ\'s van. Grey jacket. Can\'t see who, it\'s dark. Probably getting a cable.'],
          [745, '', '[Biscuit keeps barking at the window for half a minute.]'],
          [1110, 'Omar', 'He\'s asleep on my bed now. Best boy in the world.'],
          [1500, '', '[Muffled shouting downstairs: "The CAKE! Where is the cake?"]'],
          [1508, 'Omar', 'Wait. What happened to the cake? … Chat, I swear it wasn\'t me. Biscuit, stay.'],
          [1515, '', '[A door unlocks, opens and closes again. A key turns. Biscuit whines on the other side of it.]']
        ],
        note: '0:00 on the recording is 21:05 on the stream clock. Double-tap a line to jump to it.' },
      { id: 'b11', type: 'scene', title: 'Inside the DJ\'s van', by: 'p3',
        bg: [
          ['r', 0, 0, 160, 90, '#121418'], ['r', 10, 8, 140, 74, '#2a2c32'], ['r', 10, 74, 140, 8, '#3a3c42'],
          ['r', 16, 30, 26, 44, '#1a1a1a'], ['c', 29, 44, 8, '#333'], ['c', 29, 44, 4, '#111'], ['c', 29, 64, 5, '#333'],
          ['r', 118, 30, 26, 44, '#1a1a1a'], ['c', 131, 44, 8, '#333'], ['c', 131, 44, 4, '#111'], ['c', 131, 64, 5, '#333'],
          ['r', 52, 44, 56, 30, '#f4f0e8'], ['r', 52, 44, 56, 4, '#e8e2d4'], ['r', 78, 44, 4, 30, '#c9a24a'], ['t', 58, 62, 'DÉLICE', 4, '#b8944a'], ['e', 96, 46, 2, 1, '#5a3218'],
          ['r', 46, 76, 16, 6, '#4a4a2a'], ['l', 150, 40, 156, 40, '#8a8a8a', 1.4], ['l', 152, 39, 156, 44, '#9a9a9a', 0.3]
        ],
        spots: [
          [80, 40, 'Cake box', 'The big white Délice box, still sealed with the bakery\'s gold tape. Hoda will not let anyone open it until the detectives say so.'],
          [96, 52, 'Smudge on the lid', 'A brown fingertip smudge on the lid. It smells of hazelnut.'],
          [153, 34, 'Back latch', 'Broken, as Hany said. Caught on it: a long grey wool thread.'],
          [54, 70, 'Cable box', 'Hany\'s spare cables, under the speakers. Untouched.'],
          [29, 24, 'Speakers', 'Cold to the touch. The van has been parked outside since six: a very good fridge on a December night.']
        ],
        note: 'Hany found the box at 21:50 when he went out for a spare cable. Tap a numbered marker.' },
      { id: 'b12', type: 'prints', title: 'Print on the cookie cutter', by: 'p4',
        found: { seed: 523, type: 'loop', rot: 8, label: 'Chocolate fingerprint on a paw-shaped cookie cutter from Aunt Mervat\'s tin, found in the kitchen bin under paper napkins' },
        refs: [{ name: 'Karim Nabil', seed: 640, type: 'arch' }, { name: 'Dina Saleh', seed: 523, type: 'loop' }, { name: 'Aunt Mervat', seed: 311, type: 'loop' }, { name: 'Omar Fahmy', seed: 218, type: 'whorl' }, { name: 'Laila Fahmy', seed: 95, type: 'loop' }, { name: 'Hany Adel', seed: 402, type: 'arch' }],
        note: 'The print is in chocolate spread. Aunt Mervat\'s prints are all over the tin, but not on this cutter. Taken with sticky tape and a phone torch by Sameh Fahmy, retired police officer.' },
      { id: 'b13', type: 'phone', title: 'Dina\'s messages', by: 'p4',
        owner: 'Dina Saleh (handed over at 22:00, very slowly)', contact: 'Pâtisserie Délice',
        msgs: [['Fri 12 Dec 20:51', 'me', 'Hi, order DL-4471. I just looked in the box. PLEASE tell me you can fix this. She is turning THIRTY.'], ['Fri 12 Dec 20:53', 'them', 'Madame, we pipe exactly what is on the order form. We are sorry. We can bake a new top tier and pipe it again. At your gate by 22:10. Rush fee EGP 500.'], ['Fri 12 Dec 20:54', 'me', 'YES. Do it. And don\'t call the house. Call ME.'], ['Fri 12 Dec 21:24', 'me', 'Is it on the way? There\'s a whole family looking for a cake right now.'], ['Fri 12 Dec 21:26', 'them', 'The pistachio is cooling, madame. Patience.'], ['Fri 12 Dec 21:41', 'me', 'They\'re blaming the DOG. I feel terrible. How long??'], ['Fri 12 Dec 21:43', 'them', 'Driver leaves at 21:55.']] },
      { id: 'b14', type: 'doc', style: 'memo', title: 'The cake order', by: 'p3',
        head: ['From: Pâtisserie Délice, online orders', 'To: Dina Saleh', 'Wednesday 3 December 2025, 23:48', 'Your order DL-4471 is confirmed'],
        body: 'Thank you for ordering from Délice!\n\nCake: three tiers, chocolate sponge with pistachio cream\nDecoration: black icing, gold leaf, gold drip\nMessage in gold piping: "Happy 40th, Yasmin!"\nCandles: none (customer brings her own)\nDelivery: Friday 12 December, 19:00\nAddress: 14 Al-Merghany Street, Heliopolis\n\nPlease check your message carefully. We pipe it exactly as you typed it, and we cannot change it on the day.' },
      { id: 'b15', type: 'receipt', title: 'The second Délice receipt', by: 'p5',
        head: ['PÂTISSERIE DÉLICE', 'Korba, Heliopolis', 'Since 1987'],
        meta: ['Order DL-4502 (RUSH)', 'Ordered by phone Fri 12/12/2025 20:54', 'Delivered 22:08 to D. Saleh, at the gate'],
        items: [['New top tier, chocolate and pistachio', '900.00'], ['Gold piping: "Happy 30th, Yasmin!"', '150.00'], ['Rush fee', '500.00'], ['Delivery, Heliopolis', '60.00']],
        total: 'EGP 1,610.00', foot: 'Paid by phone by Dina Saleh. The driver was told: "Do NOT ring the bell."' }
    ],
    puzzles: [
      { id: 'p1', title: 'Unlock the doorbell camera', need: ['b4', 'b2'], kind: 'code', len: 6, ans: ['199514'],
        prompt: 'The kitchen tablet asks for the 6-digit PIN of the doorbell camera app. What is it?', msg: 'The tablet unlocks. The doorbell camera has saved the last 45 minutes.',
        hints: ['Papa\'s note on the fridge says how the PIN is made. The invitation has everything you need.', 'Yasmin turns 30 today, 12 December 2025. The house is number 14.', 'Born in 1995, house number 14: 199514.'] },
      { id: 'p2', title: 'Measure the box carrier', need: ['b7', 'b5'], kind: 'multi', opts: ['Yasmin', 'Dina', 'Karim', 'Omar', 'Aunt Mervat', 'Laila', 'Hany', 'Hoda'], a: [1, 4],
        prompt: 'At 21:17 someone in a grey jacket carries a big white box past the porch pillar. Which guests are the right height to be that person? Pick all that apply.', msg: 'Hoda takes everyone into the kitchen, one by one, for a statement.',
        hints: ['Pause the footage when the figure stops beside the painted marks on the pillar.', 'The top of the head is level with the 1.6 mark. Compare with the height wall.', 'Only Dina (160 cm) and Aunt Mervat (159 cm) are that height. The grey jacket is Karim\'s, but Karim is 188 cm.'] },
      { id: 'p3', title: 'The dog\'s alibi', need: ['b10', 'b4'], kind: 'choice', opts: ['In the pantry', 'Out in the garden', 'Locked in Omar\'s room upstairs', 'Hiding in the DJ\'s van'], a: 2,
        prompt: 'Where was Biscuit at 21:17, when the box went out to the van?', msg: 'Hany goes out to his van for a spare cable, and shouts for everyone. Hoda also finds Délice\'s order email in the family inbox.',
        hints: ['Listen to Omar\'s stream around 12 minutes in.', 'Biscuit barks at the window at the person by the van. He is shut in with Omar, and stays shut in after the shouting.', 'Locked in Omar\'s room. And real paws are not all the same paw: those prints were stamped.'] },
      { id: 'p4', title: 'Catch the lie', need: ['b8', 'b9'], kind: 'spot',
        text: 'DINA: "{I sat next to Yasmin on the sofa for the whole slideshow}." AUNT MERVAT: "{I was in the front row the whole time}." KARIM: "{I stood by the window during the slideshow}." HANY: "{I was at my desk the whole time}."', a: 0,
        prompt: 'Laila\'s photo at 21:18 proves one of these claims false. Which one?', msg: 'Sameh lifts a print from a cookie cutter in the kitchen bin, and Dina hands over her phone, very slowly.',
        hints: ['Find each speaker in Laila\'s photo.', 'Mervat, Karim and Hany are all where they said. Who is missing from the sofa?', 'The seat beside Yasmin is empty, with a gold clutch bag on it: Dina\'s.'] },
      { id: 'p5', title: 'What went wrong with the cake?', need: ['b14', 'b2'], kind: 'spot',
        text: 'Order DL-4471: {Three tiers, chocolate and pistachio}. {Message in gold piping: "Happy 40th, Yasmin!"} {Delivery: Friday 12 December, 19:00}. {Address: 14 Al-Merghany Street}.', a: 1,
        prompt: 'Something on Dina\'s order is wrong. What?', msg: 'Hoda opens the box from the van. In gold piping: "Happy 40th, Yasmin!" And at 22:08, a Délice scooter stops quietly at the gate.',
        hints: ['Compare the order with the invitation.', 'How old is Yasmin today?', 'She is turning 30, and the cake says 40th.'] },
      { id: 'p6', title: 'Whose print?', need: ['b12'], kind: 'choice', opts: ['Karim Nabil', 'Dina Saleh', 'Aunt Mervat', 'Omar Fahmy', 'Laila Fahmy', 'Hany Adel'], a: 1,
        prompt: 'Whose fingerprint is on the paw-shaped cookie cutter?', msg: 'Dina sits down on the stairs and puts her face in her hands.',
        hints: ['Look at the pattern first: loop, whorl or arch.', 'Three people have loops. Compare the ridges near the middle.', 'It is Dina Saleh\'s print.'] },
      { id: 'p7', title: 'Put the night in order', need: ['b13', 'b7', 'b15'], kind: 'order',
        items: ['Dina types the cake order late at night', 'Biscuit is shut in Omar\'s room', 'Délice delivers the cake and Dina signs for it', 'Dina asks Délice for a new top tier', 'The slideshow begins', 'Someone in a grey jacket carries a big box to the DJ\'s van', 'Hoda finds the pantry fridge empty', 'The new top tier reaches the gate'],
        prompt: 'Put the night in the order it happened.',
        hints: ['The order was placed on 3 December. Biscuit went upstairs at 18:45.', 'Then 19:10, 20:51, 21:15 and 21:17.', 'Hoda went to the pantry at 21:30, and the rush delivery came at 22:08.'] }
    ],
    questions: {
      dina: [
        { id: 'di1', q: 'Where were you during the slideshow?', a: 'On the sofa, next to Yasmin. Where else? I organised this whole party. I wasn\'t going to miss her baby photos.' },
        { id: 'di2', q: 'Did you look inside the cake box?', a: 'No! Why would I? It was taped shut. I put it straight in the fridge and didn\'t go near it again.' },
        { id: 'di3', q: 'The order says "Happy 40th".', need: ['p5'], a: 'I typed it at midnight while I was booking the DJ and the balloons and… I peeked in the box at ten to nine and there it was. FORTY. In gold. She has been dreading thirty for a whole year. Délice said they could fix it by ten, so I only had to hide it for one hour. Karim\'s jacket was on the hook and it was freezing. Hany\'s van was right there and cold as a fridge. And Mervat\'s cookie cutters were on the counter, and… I\'m so sorry, Biscuit.' }
      ],
      karim: [
        { id: 'ka1', q: 'Where was your grey jacket tonight?', a: 'On the hook in the hall. I took it off when I got here at half past six, I was too nervous to be cold. Why? … It was on the hook ten minutes ago. Was it?' },
        { id: 'ka2', q: 'Did you go into the pantry tonight?', a: 'No. Why would I go in the pantry?' },
        { id: 'ka3', q: 'There\'s a velvet box behind the butter in the fridge.', need: ['p2'], a: '(very quietly) Please. Keep your voice down. It\'s mine. A ring. I hid it there at nine o\'clock, and the cake was still in the fridge then, I promise. I was going to put the ring on her plate with the first slice. Now there isn\'t a first slice. Please don\'t tell her.' }
      ],
      omar: [
        { id: 'om1', q: 'Where were you during the slideshow?', a: 'Upstairs, streaming, with Biscuit. Door locked. Watch the recording if you don\'t believe me, two hundred people saw everything.' },
        { id: 'om2', q: 'What prank were you planning tonight?', a: 'A gold confetti cannon at the candles. It matches the dress code! Now there\'s nothing to aim at. This is the worst party ever. For my prank.' }
      ],
      mervat: [
        { id: 'me1', q: 'Are you upset Dina ordered a bakery cake?', a: 'Upset? Me? Twenty-nine years I baked that girl\'s birthday cakes. This year: "Délice". Fine. I brought basbousa anyway. And my cookie cutters, for the children.' },
        { id: 'me2', q: 'Where are your cookie cutters now?', a: 'In their tin on the kitchen counter. Stars, hearts, and a little dog paw for Biscuit. … The paw is missing? Don\'t look at me like that. I was in the front row. Ask Laila.' }
      ],
      hany: [
        { id: 'ha1', q: 'Is your van locked?', a: 'The back latch has been broken since October. Anyone can open it. There\'s nothing worth stealing, just speakers. Why?' },
        { id: 'ha2', q: 'How did a cake get into your van?', need: ['p3'], a: 'I have no idea! I went out at ten to ten for a spare cable and there it was, between my speakers. I didn\'t touch it. I don\'t even like pistachio.' }
      ],
      laila: [
        { id: 'la1', q: 'Did you take photos during the slideshow?', a: 'Of course, reaction shots! Here\'s the best one. 21:18, right when the photo of Yasmin with the cake on her head came up.' },
        { id: 'la2', q: 'Did anyone leave during the slideshow?', a: 'It was dark and I was watching the screen. Omar never came down. Someone slipped out towards the kitchen right at the start, I think. Small. In black. But everyone is in black tonight.' }
      ]
    },
    solution: {
      culprit: 'dina', motive: 'm1', method: 'w1', evidence: ['b7', 'b9', 'b12', 'b13', 'b14'],
      motives: [{ id: 'm1', t: 'She had ordered the cake saying "Happy 40th" by mistake, and hid it until a corrected one arrived' }, { id: 'm2', t: 'She was jealous of Yasmin\'s big party' }, { id: 'm3', t: 'She had a bet with Omar about who could pull the best prank' }, { id: 'm4', t: 'She wanted Délice to give her money back' }],
      methods: [{ id: 'w1', t: 'During the slideshow she wore Karim\'s jacket, carried the cake out of the pantry to the DJ\'s unlocked van, and stamped fake paw prints with a cookie cutter and chocolate spread' }, { id: 'w2', t: 'She gave the cake back to the Délice driver' }, { id: 'w3', t: 'She hid it in Omar\'s room and let the dog take the blame' }, { id: 'w4', t: 'She hid it in the garden behind the hedge' }],
      story: 'On 3 December, at midnight, in the middle of booking a DJ and two hundred balloons, Dina typed "Happy 40th, Yasmin!" into Délice\'s order form. Nobody noticed, and Délice piped it exactly as written.\n\nAt ten to nine on the night, Dina peeked into the box. Forty, in gold. Yasmin had been dreading thirty for a year. Dina phoned Délice: they could bake a new top tier and bring it by ten. She only had to make the cake disappear for one hour.\n\nWhen the lights went down for the slideshow, she slipped out, took Karim\'s grey jacket from the hall hook, carried the six-kilo box out of the pantry back door and put it in the DJ\'s van, which had a broken latch and was as cold as any fridge. Biscuit saw her from Omar\'s window and barked. Back in the pantry she dipped Aunt Mervat\'s paw-shaped cookie cutter in chocolate spread and stamped a trail to the open door, so it would look like the dog.\n\nThe plan nearly worked. But the paw prints were all the same paw, Biscuit had an alibi on a live stream, and the doorbell camera measured her against the marks the Fahmys painted for their children. At 22:08 the new top tier arrived. Yasmin blew out thirty candles, laughed until she cried at the "40th" tier, and said yes when Karim found a better moment for the ring.'
    }
  });
})();
