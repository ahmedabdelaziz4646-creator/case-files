/* Case Files case: The Wreckers' Light. Do the lamp maths, read a ship's log and a chart. */
(function () {
  window.CF.add({
    id: 'lighthouse',
    title: 'The Wreckers\' Light',
    diff: 'Easy', level: 1,
    era: 'Abu Qir, 1938', setting: 'Lighthouse',
    minutes: '30–40',
    blurb: 'The lighthouse went dark, yet the ship\'s captain swears he saw its light right up to the moment he hit the reef.',
    brief: 'Thursday 3 February 1938, Abu Qir Point, near Alexandria. At 02:25 the cargo steamer Helena, loaded with cotton, ran onto Kom Reef. The crew were saved, the cargo was not.\n\nThe lighthouse was dark when the ship struck, and its keeper was found asleep at his table. But Captain Varga swears he was steering by a lighthouse flash until the very last minute. Work out when the lamp went out, where the light the captain saw really came from, and who lit it.',
    suspects: [
      { id: 'mahmoud', name: 'Am Mahmoud Shalaby', age: 64, role: 'Head keeper', desc: 'Has kept the Abu Qir light for thirty years and never missed a night. Found asleep at his table at dawn.', look: { skin: '#8d5a3a', hair: '#ddd', hs: 2, coat: '#2a3a5a', acc: 'mustache' } },
      { id: 'nikos', name: 'Nikos Kallas', age: 24, role: 'Assistant keeper', desc: 'Young, cheerful, always short of money. It was his night off.', look: { skin: '#e0b896', hair: '#1a1210', hs: 0, coat: '#3a4a6a', acc: '' } },
      { id: 'pembroke', name: 'Arthur Pembroke', age: 50, role: 'Shipping agent', desc: 'Agent in Alexandria for the Helena\'s owners. Visited the lighthouse that evening with a gift. Smokes Gold Flake cigarettes.', look: { skin: '#f0d2b8', hair: '#8a7a6a', hs: 2, coat: '#c9b48a', acc: 'mustache fedora' } },
      { id: 'saber', name: 'Saber el-Sayyad', age: 38, role: 'Fisherman', desc: 'Rows supplies and visitors out to the point. Fishes the reef at night.', look: { skin: '#9a6a44', hair: '#222', hs: 0, coat: '#4a6a7a', acc: '' } }
    ],
    evidence: [
      { id: 'h1', type: 'doc', title: 'Letter from the harbour master', stamp: 'Shipwreck',
        head: ['Port of Alexandria, office of the harbour master', 'To: the investigator', 'Thursday 3 February 1938'],
        body: 'At 02:25 this morning the SS Helena ran onto Kom Reef, 2 km south of the Abu Qir light. All twenty crew were taken off. Her cotton is ruined.\n\nThe Abu Qir light shows one white flash every ten seconds, turned by clockwork. Fishermen say it was dark from about two o\'clock. Yet Captain Varga swears he could see a flash ahead of him until he struck, and he steered towards it as he should.\n\nThe keeper, Mahmoud Shalaby, was found asleep at his table at 06:10. He has served thirty years without a fault.',
        sign: 'Captain R. Hartley, harbour master' },
      { id: 'h2', type: 'table', title: 'The lighthouse log',
        caption: 'Abu Qir lighthouse daily log, Wednesday 2 February 1938 (keeper\'s hand)',
        cols: ['Time', 'Entry'],
        rows: [['17:50', 'Clockwork wound. Lens turning, 10 seconds a flash.'], ['18:00', 'Lamp tank filled: 8 litres. Lamp lit.'], ['19:30', 'Visitor: Mr. A. Pembroke, shipping agent, brought by Saber. Shown the store and the lamp room.'], ['20:15', 'Visitor leaves with Saber\'s boat.'], ['20:30', 'Tea.'], ['06:10', '(shaky hand) Woke at the table. Lamp OUT, tank empty. The tank\'s drain cock is open a crack and a 4-litre store can is missing. God forgive me.']],
        note: 'Nothing is written between 20:30 and 06:10.' },
      { id: 'h3', type: 'doc', style: 'memo', title: 'Keeper\'s standing orders',
        head: ['Ports and Lights Administration', 'Standing orders for keepers, extract'],
        body: '4. The lamp tank holds 8 litres. The burner uses 0.5 litres of paraffin an hour.\n\n5. On nights longer than 12 hours the tank must be topped up at midnight.\n\n6. All lighthouse paraffin is dyed pink so that theft can be traced.\n\n9. The keeper shall not sleep while the light is burning.' },
      { id: 'h4', type: 'doc', style: 'memo', title: 'Pembroke\'s statement',
        head: ['Statement of Mr. Arthur Pembroke', 'Taken at the Cecil Hotel, 3 February 1938, 10:00'],
        body: '"I came out to see the famous lamp at half past seven. Engineering marvel, you know. I gave old Mahmoud a tin of good English tea for his trouble. I left on Saber\'s boat at 20:15 and slept at the Cecil Hotel. I heard about the Helena at breakfast. Dreadful business."' },
      { id: 'h5', type: 'doc', style: 'note', title: 'Saber\'s statement',
        head: ['Statement of Saber el-Sayyad, fisherman'],
        body: 'I rowed the English gentleman out at seven and he paid well. At quarter past eight I was ready to row him back, but he said he would stay and watch the lamp from the rocks and walk home along the shore. He had a bag with a lantern in it, for the path I thought. So I rowed back alone.\n\nAt about ten past two I was fishing off the reef. The big light was dark. But I saw a small light blinking on the old Ottoman fort to the south, where nobody has lived for fifty years.' },
      { id: 'h6', type: 'table', title: 'The Helena\'s bridge log', by: 'p1',
        caption: 'SS Helena, bridge log, night of 2–3 February 1938 (copy)',
        cols: ['Time', 'Entry'],
        rows: [['01:40', 'Abu Qir light in sight, fine on the starboard bow. Flash every 10 s.'], ['02:02', 'Light lost for about a minute. Squall?'], ['02:04', 'Light again, now dead ahead. Altered course to keep it ahead.'], ['02:10', 'Timed flashes: 9, 13, 8, 12, 10, 14 seconds. Clockwork tired?'], ['02:25', 'Struck. Reef.']],
        note: 'Captain Varga: "I thought the old clockwork was slipping. A light is a light."' },
      { id: 'h7', type: 'map', title: 'Chart of the approach', by: 'p1',
        water: ['M0 0 H62 Q58 20 66 32 Q60 48 70 64 H0Z'],
        roads: [[10, 8, 48, 30, 'Helena\'s course after 02:04', 'rail'], [10, 8, 34, 14, 'Course to clear the reef'], [66, 32, 72, 62, 'Coast road', 'main']],
        places: [[62, 6, 'Abu Qir lighthouse', 1], [66, 41, 'Old Ottoman fort', 1], [48, 30, 'Kom Reef (wreck)'], [74, 22, 'Fishing village'], [74, 60, 'To Alexandria (6 km)']],
        scale: 'One grid square = 500 m.',
        note: 'Ships coming from the north-west steer to keep the Abu Qir light fine on the bow and pass well north of Kom Reef.' },
      { id: 'h8', type: 'scene', title: 'The roof of the old fort', by: 'p3',
        bg: [
          ['r', 0, 0, 160, 40, '#8fb3c9'], ['r', 0, 32, 160, 10, '#3a6a8a'], ['r', 0, 40, 160, 50, '#c9b48a'],
          ['r', 0, 34, 14, 10, '#b09a70'], ['r', 20, 34, 14, 10, '#b09a70'], ['r', 40, 34, 14, 10, '#b09a70'], ['r', 60, 34, 14, 10, '#b09a70'], ['r', 80, 34, 14, 10, '#b09a70'], ['r', 100, 34, 14, 10, '#b09a70'], ['r', 120, 34, 14, 10, '#b09a70'], ['r', 140, 34, 14, 10, '#b09a70'],
          ['r', 0, 42, 160, 4, '#a08a60'],
          ['r', 66, 46, 10, 14, '#3a3a3a'], ['r', 64, 44, 14, 3, '#222'], ['r', 68, 50, 6, 6, '#e8c860'], ['r', 76, 50, 4, 6, '#222'], ['l', 71, 44, 71, 40, '#222', 0.6],
          ['e', 86, 64, 7, 2.5, '#e8a8b8'],
          ['e', 30, 72, 2.4, 1, '#8a7450'], ['e', 40, 69, 2.4, 1, '#8a7450'], ['e', 50, 67, 2.4, 1, '#8a7450'], ['e', 58, 64, 2.4, 1, '#8a7450'],
          ['r', 108, 66, 2.6, 0.8, '#f2ecd8'], ['r', 112, 68, 2.6, 0.8, '#f2ecd8'], ['r', 110, 70, 2.6, 0.8, '#f2ecd8'], ['r', 110.8, 66, 0.8, 0.8, '#c9a24a'], ['r', 114.8, 68, 0.8, 0.8, '#c9a24a'],
          ['r', 128, 60, 10, 8, '#7a7a7a'], ['r', 129, 58, 8, 2, '#5a5a5a'], ['t', 128.6, 65, '4 L', 2.2, '#eee']
        ],
        spots: [
          [71, 41, 'Shuttered lantern', 'A ship\'s lantern with a hand-worked shutter, the kind used to send signals. Still warm when the police climbed up at 08:00. Pointing north-west, out to sea.'],
          [86, 60, 'Pink stain', 'A spill of pink-dyed paraffin. Only lighthouses are issued pink paraffin.'],
          [44, 64, 'Shoe prints', 'Prints of leather-soled city shoes in the dust, coming up the stairs and going back down.'],
          [111, 64, 'Cigarette ends', 'Six Gold Flake cigarette ends. Someone waited here a long time.'],
          [133, 55, 'Paraffin can', 'A 4-litre can stamped "Ports and Lights, Abu Qir". About a litre left in it, pink.']
        ],
        note: 'Photographed by the police at 08:10. Tap a numbered marker.' },
      { id: 'h9', type: 'doc', style: 'memo', title: 'Night porter\'s note, Cecil Hotel', by: 'p2',
        head: ['Cecil Hotel, Alexandria', 'Night porter\'s book, 3 February 1938'],
        body: '03:40. Mr. Pembroke, room 214, came in on foot. Trousers wet to the knee and sandy, shoes soaked. Asked for a whisky and said nobody need know what time he came in. Tipped me a pound.' },
      { id: 'h10', type: 'doc', style: 'memo', title: 'Government chemist\'s report', by: 'ma1',
        head: ['Government Analyst\'s Laboratory, Alexandria', 'Item: tin of tea, "Finest English Breakfast", from the lighthouse'],
        body: 'The tea is mixed with a large amount of veronal, a sleeping powder. One pot would put a grown man to sleep for six to eight hours.\n\nThe tin was bought at Hannaux department store. The store\'s book shows it was sold, gift-wrapped, on 1 February to "Mr. Pembroke, account 77".' },
      { id: 'h11', type: 'doc', style: 'telegram', title: 'Telegram from the insurers', by: 'p4',
        head: ['Telegram, Lloyd\'s agent, Alexandria', 'To: the investigator'],
        body: 'HELENA COTTON INSURED LAST WEEK AT DOUBLE ITS MARKET VALUE STOP POLICY ARRANGED BY A PEMBROKE STOP HIS COMMISSION ON A TOTAL LOSS ABOUT FOUR THOUSAND POUNDS STOP OWNERS NEAR BANKRUPT STOP' }
    ],
    puzzles: [
      { id: 'p1', title: 'When did the lamp go out?', need: ['h2', 'h3'], kind: 'code', len: 4, ans: ['0200'],
        prompt: 'The tank was filled at 18:00, but someone drained a can from it. At what time did the lamp run dry? Answer as HHMM.', msg: 'The harbour master sends the Helena\'s bridge log and the chart.',
        hints: ['The tank started with 8 litres at 18:00.', 'A 4-litre can went missing and the tank\'s drain cock was open: someone drained 4 litres, leaving 4. The burner uses 0.5 litres an hour.', '4 ÷ 0.5 = 8 hours after 18:00: 02:00.'] },
      { id: 'p2', title: 'Catch the lie', need: ['h4', 'h5'], kind: 'spot',
        text: '"I {came out to see the famous lamp} at half past seven. I {gave old Mahmoud a tin of good English tea}. I {left on Saber\'s boat at 20:15} and slept at the Cecil Hotel. I {heard about the Helena at breakfast}."', a: 2,
        prompt: 'Which part of Pembroke\'s statement does someone else\'s statement show is false?', msg: 'The Cecil Hotel\'s night porter remembers Mr. Pembroke.',
        hints: ['Read Saber\'s statement.', 'Did Pembroke row back with Saber?', 'Saber rowed back alone: Pembroke never left on the boat.'] },
      { id: 'p3', title: 'Where was the false light?', need: ['h6', 'h7'], kind: 'choice', opts: ['The Abu Qir lighthouse', 'The old Ottoman fort', 'The fishing village', 'The Helena\'s own masthead light'], a: 1,
        prompt: 'From 02:04 the Helena steered for a "lighthouse" dead ahead, with ragged flashes. Where was that light really?', msg: 'The police climb the old fort at dawn.',
        hints: ['The real light flashes exactly every 10 seconds, and it was dark from 02:00.', 'Follow the Helena\'s course after 02:04 on the chart, past the reef.', 'It leads to the old fort, where Saber saw a light blinking.'] },
      { id: 'p4', title: 'Put the night in order', need: ['h8', 'h9', 'h10'], kind: 'order',
        items: ['Pembroke is shown the store and the lamp room', 'Saber rows back alone', 'The keeper drinks the gift tea and falls asleep', 'The drained lamp runs dry', 'A shuttered lantern flashes from the old fort', 'The Helena strikes Kom Reef', 'Pembroke walks into the Cecil Hotel, soaked'],
        prompt: 'Put the night\'s events in order, first to last.', msg: 'The insurers send a telegram.',
        hints: ['The visit was at 19:30. Saber left at 20:15. Tea was at 20:30.', 'The lamp died at 02:00, the ship struck at 02:25.', 'Visit, Saber leaves, tea, lamp dry, fort lantern, wreck, hotel at 03:40.'] }
    ],
    questions: {
      mahmoud: [
        { id: 'ma1', q: 'What happened last night?', a: 'The English gentleman brought me tea in a fine tin. I made a pot at half past eight. I remember the first cup. Then it was morning and my light was dead. Thirty years… Take the tin, have it tested. I beg you.' },
        { id: 'ma2', q: 'What did your visitor want to see?', a: 'Everything. The store, the paraffin, the lamp, the clockwork. He asked how long one tank lasts and how the flash is timed. I was proud to tell him.' }
      ],
      nikos: [
        { id: 'ni1', q: 'Where were you last night?', a: 'Café Athineos in Alexandria, playing cards until three. Ten men watched me lose a week\'s wages.' },
        { id: 'ni2', q: 'Could the clockwork make ragged flashes?', a: 'Never. If it slips, the lens stops and the light shows steady, no flash at all. A flash every ten seconds, exactly, or nothing. Ragged flashes mean a man\'s hand.' }
      ],
      pembroke: [
        { id: 'pe1', q: 'Why visit a lighthouse at night?', a: 'Curiosity, old boy. I\'ve always loved machinery. And it seemed polite to bring the old fellow something.' },
        { id: 'pe2', q: 'The night porter saw you come in at 03:40, soaked.', need: ['p2'], a: 'A long walk along the shore, a wave or two. Is that a crime now?' },
        { id: 'pe3', q: 'Gold Flake cigarettes were found on the fort roof.', need: ['h8'], a: 'Half the English in Alexandria smoke Gold Flake. I want my lawyer.' }
      ],
      saber: [
        { id: 'sa1', q: 'Did Mr. Pembroke leave with you?', a: 'No. He said he would walk back along the shore. Six kilometres in the dark! I thought the English are mad.' },
        { id: 'sa2', q: 'Tell me about the light on the fort.', a: 'Small, yellow, blinking. Not steady like a fisherman\'s lamp. On, off, on, as if someone was counting.' }
      ]
    },
    solution: {
      culprit: 'pembroke', motive: 'm1', method: 'w1', evidence: ['h8', 'h10', 'h6', 'h9', 'h11'],
      motives: [{ id: 'm1', t: 'A big commission if the over-insured cargo was a total loss' }, { id: 'm2', t: 'A grudge against the keeper' }, { id: 'm3', t: 'To steal the cotton' }, { id: 'm4', t: 'To win a bet' }],
      methods: [{ id: 'w1', t: 'Drugged the keeper, drained the lamp, then flashed a false light from the old fort to lure the ship onto the reef' }, { id: 'w2', t: 'Stopped the lighthouse clockwork' }, { id: 'w3', t: 'Bribed the captain to hit the reef' }, { id: 'w4', t: 'Cut the lighthouse\'s power line' }],
      story: 'Arthur Pembroke had insured the Helena\'s cotton at double its value. If it was a total loss, he would earn about four thousand pounds.\n\nOn 2 February he visited the lighthouse with a tin of tea laced with veronal. While being shown the store, he drained 4 litres from the lamp\'s tank into a store can, so the lamp would die at 02:00. He sent Saber away and hid on the old fort. Mahmoud drank the tea and slept.\n\nWhen the lamp went dark, Pembroke worked the shutter of his lantern on the fort, imitating the flash. Captain Varga steered for it, straight across Kom Reef. At 03:40 Pembroke walked into the Cecil Hotel, soaked to the knee.' }
  });
})();
