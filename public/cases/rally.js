/* Case Files case: Dead Reckoning. A rally tracker, a pace table, a dune crest and a satellite phone. */
(function () {
  window.CF.add({
    id: 'rally',
    title: 'Dead Reckoning',
    diff: 'Hard', level: 3,
    era: 'South Sinai, 2005', setting: 'Desert rally',
    minutes: '50–60',
    blurb: 'The rally leader dies when his car rolls off a dune. His navigator survived and says it was an accident. The car\'s tracker kept its own record of the afternoon.',
    brief: 'Sunday 6 March 2005, Sinai Sands Rally, stage 4. Car 7, leading the rally, was found on its roof at the foot of a great dune at kilometre 212. The Swedish driver Jonas Berg was dead in his seat. His navigator, Mehdi Saïdi, had only bruises.\n\nMehdi says Jonas came over the crest too fast at about 14:20. But every rally car carries a tracker that reports its position to the organisers, and the times do not fit. Use the map, the tracker and Jonas\'s own pace to find out what really happened on the piste.',
    suspects: [
      { id: 'mehdi', name: 'Mehdi Saïdi', age: 31, role: 'Navigator', desc: 'Jonas\'s navigator for three seasons. Reads the road book; rarely drives. Wears size 44 desert boots.', look: { skin: '#c99a72', hair: '#1a1210', hs: 0, coat: '#2a5aa0', acc: 'cap' } },
      { id: 'claire', name: 'Claire Duval', age: 46, role: 'Team manager', desc: 'Runs the team and its money. Jonas was talking about joining a bigger team next year.', look: { skin: '#f0d0b0', hair: '#7a5a3a', hs: 1, coat: '#2a5aa0', acc: 'glasses' } },
      { id: 'tomas', name: 'Tomas Ruiz', age: 37, role: 'Rival driver', desc: 'Second in the rally, eleven minutes behind Jonas before stage 4. Now he leads.', look: { skin: '#d9a57a', hair: '#2a1a10', hs: 0, coat: '#a02a2a', acc: 'beard' } },
      { id: 'youssef', name: 'Youssef Amin', age: 40, role: 'Team mechanic', desc: 'Prepared car 7 at the bivouac each night and packed its toolkit.', look: { skin: '#b9875f', hair: '#2a2a2a', hs: 0, coat: '#4a4a4a', acc: 'mustache' } }
    ],
    evidence: [
      { id: 'r1', type: 'doc', title: 'Note from Captain Saleh', stamp: 'Suspicious death',
        head: ['South Sinai police, El Tor', 'To: the investigator', 'Sunday 6 March 2005, 19:30'],
        body: 'Car 7 was found on its roof at the foot of the dune at km 212 by the rescue helicopter at 15:50. Jonas Berg, the driver, was dead, strapped into his seat with his helmet on. The navigator, Mehdi Saïdi, was sitting beside the car with bruises.\n\nMehdi says they went over the crest too fast at about 14:20 and rolled, and that he was knocked out for a while.\n\nThe organisers track every car. I have their log for car 7, their map of the stage and Jonas\'s times from earlier in the day. Something does not add up.',
        sign: 'Captain Hany Saleh' },
      { id: 'r2', type: 'map', title: 'Stage 4: CP3 to CP4',
        roads: [[8, 42, 30, 32, '', 'main'], [30, 32, 58, 24, '', 'main'], [58, 24, 90, 30, '', 'main'], [30, 32, 50, 52, 'Track to the bivouac', '']],
        places: [[8, 42, 'CP3 (km 172)', 0, 'b'], [30, 32, 'Bir Sahra well (km 192)', 1, 'b'], [58, 24, 'Dune crest (km 212)', 1, 'b'], [90, 30, 'CP4 (km 240)', 0, 'b'], [50, 52, 'Bivouac']],
        scale: 'Distances are in kilometres from the start of the stage.',
        note: 'From CP3 to CP4 the piste is fast gravel all the way, the same as earlier in the stage, except for one big dune crossing at km 212.' },
      { id: 'r3', type: 'table', title: 'Tracker log: car 7',
        caption: 'Organisers\' satellite tracker, car 7 (Berg / Saïdi), stage 4, Sunday 6 March 2005',
        cols: ['Time', 'Km', 'Speed (km/h)', 'Note'],
        rows: [['13:30', '172', '118', 'CP3 stamped'], ['13:40', '192', '121', ''], ['13:50', '192', '0', ''], ['14:00', '192', '0', ''], ['14:10', '192', '0', ''], ['14:20', '196', '38', ''], ['14:30', '205', '61', ''], ['14:40', '212', '44', ''], ['14:41', '212', '0', 'Impact alarm']],
        note: 'The tracker reports every ten minutes, and at once if its impact sensor is set off. After 14:41 car 7 did not move.' },
      { id: 'r4', type: 'scene', title: 'The crash at km 212',
        bg: [
          ['r', 0, 0, 160, 90, '#e8c890'], ['r', 0, 0, 160, 30, '#9cc4e4'],
          ['p', '0,30 40,24 70,20 100,30 160,34 160,90 0,90', '#e0b878'], ['p', '70,20 100,30 124,62 58,62', '#d4ac6c'],
          ['l', 72, 21, 98, 58, '#a88048', 0.7], ['l', 76, 21, 102, 58, '#a88048', 0.7],
          ['e', 66, 22.6, 0.9, 0.45, '#7a5a30'], ['e', 68.4, 23.2, 0.9, 0.45, '#7a5a30'], ['e', 72.2, 22, 0.9, 0.45, '#7a5a30'], ['e', 74.6, 22.6, 0.9, 0.45, '#7a5a30'],
          ['e', 82, 34, 0.9, 0.45, '#7a5a30'], ['e', 85, 39, 0.9, 0.45, '#7a5a30'], ['e', 88, 44, 0.9, 0.45, '#7a5a30'], ['e', 91, 49, 0.9, 0.45, '#7a5a30'], ['e', 94, 54, 0.9, 0.45, '#7a5a30'],
          ['r', 96, 62, 30, 9, '#2a5aa0'], ['p', '100,71 122,71 118,78 104,78', '#1d3f74'], ['c', 100, 61, 3.2, '#222'], ['c', 122, 61, 3.2, '#222'], ['c', 111, 66, 3, '#fff'], ['t', 109.8, 67.6, '7', 4, '#222'],
          ['p', '126,63 134,59 134,67 126,70', '#2a5aa0'], ['l', 106, 74, 110, 76, '#ddd', 0.5],
          ['r', 130, 74, 8, 5, '#555'], ['r', 131, 73, 6, 1, '#777']
        ],
        spots: [
          [111, 58, 'Car 7', 'On its roof at the foot of the dune. The roll cage held: the cabin is hardly crushed.'],
          [104, 76, 'Driver\'s seat', 'Jonas, strapped in, helmet on. The helmet\'s chin strap is not fastened. There is very little blood.'],
          [132, 57, 'Passenger door', 'Open. The passenger harness is unbuckled, not cut, and there is no blood on that seat.'],
          [70, 18, 'Prints on the crest', 'Boot prints, size 44, standing on the very top of the crest. The car\'s tyre tracks run over them: whoever stood here was there before the car went over.'],
          [90, 42, 'Footprints down the slope', 'The same boots walking down the slope to the car, on top of the tyre tracks.'],
          [134, 71, 'Toolkit', 'Thrown from the car. Jack, straps, tyre levers. The wheel brace is missing.']
        ],
        note: 'Photographed by the police at 17:10. Tap a numbered marker.' },
      { id: 'r5', type: 'table', title: 'Jonas\'s pace on stage 4',
        caption: 'Official section times, car 7, stage 4, before CP3',
        cols: ['Section', 'Surface', 'Distance', 'Time', 'Average speed'],
        rows: [['Start to CP1', 'Fast gravel', '58 km', '29 min', '120 km/h'], ['CP1 to CP2', 'Fast gravel', '64 km', '32 min', '120 km/h'], ['CP2 to CP3', 'Fast gravel', '50 km', '25 min', '120 km/h']],
        note: 'Jonas was the most consistent driver in the rally. "Like a metronome," the commentators said.' },
      { id: 'r6', type: 'doc', style: 'memo', title: 'Statements', by: 'p1',
        head: ['Statements taken at the bivouac, 6 March 2005, 20:00–22:30'],
        body: 'MEHDI SAÏDI: "From CP3 we were flat out. We didn\'t stop anywhere. At about 14:20 Jonas took the crest too fast and we went over. After the crash I was dizzy for a long time. My satellite phone was in the back, I had to dig for it. The first call I made was to the rally. Then I pressed the SOS."\n\nCLAIRE DUVAL: "I was at the bivouac all afternoon with the assistance truck. Car 7 was perfect this morning."\n\nTOMAS RUIZ: "I left CP3 eight minutes behind Jonas. I never saw his car on the stage until the helicopters."\n\nYOUSSEF AMIN: "I was with Claire at the bivouac, working on the spare engine."' },
      { id: 'r7', type: 'doc', style: 'memo', title: 'Autopsy report', by: 'p2',
        head: ['Forensic medicine, El Tor hospital', 'Jonas Berg, 34. Examined 7 March 2005'],
        body: 'Cause of death: a single blow to the back of the head with a heavy, narrow metal bar. Time of death: between about 13:45 and 14:15.\n\nThe helmet has no mark on it at all. He was not wearing it when he was struck.\n\nLivor mortis (the settling of the blood after death) is fixed in the back and shoulders, yet he was found sitting upright in his seat. He lay on his back on the ground for at least twenty minutes after he died.\n\nThe bruises and cuts from the rollover hardly bled: they were made after death. There is sand in his hair and inside his collar.' },
      { id: 'r8', type: 'table', title: 'Satellite phone and SOS log', by: 'p3',
        caption: 'Rally safety service: car 7 devices, Sunday 6 March 2005',
        cols: ['Time', 'Device', 'Event', 'Number or note'],
        rows: [['14:41', 'Tracker', 'Impact alarm', 'Impact sensor'], ['14:56', 'Satellite phone', 'Outgoing call, 4 min', '+20 12 •••• 7781 (Cairo mobile)'], ['15:18', 'Satellite phone', 'Outgoing call, 2 min', 'Rally HQ, El Tor'], ['15:22', 'SOS button', 'Pressed', 'Helicopter sent 15:25']],
        note: 'The rally HQ number is printed inside the cover of every crew\'s road book.' },
      { id: 'r9', type: 'phone', title: 'Mehdi\'s text messages', by: 'p4',
        owner: 'Mehdi Saïdi (opened under warrant)', contact: 'Sami (+20 12 •••• 7781)',
        msgs: [['Sat 5 Mar 21:10', 'them', 'Tomorrow car 7 loses half an hour on stage 4. As agreed.'], ['Sat 5 Mar 21:40', 'me', 'He suspects. He saw the envelope.'], ['Sat 5 Mar 21:42', 'them', 'Then sort it out. If he wins, we all lose.'], ['Sun 6 Mar 14:58', 'me', 'Sorted. It looks like the dune.'], ['Sun 6 Mar 15:01', 'them', 'Delete everything.']] },
      { id: 'r10', type: 'doc', title: 'Jonas\'s unsent email', by: 'cl2',
        head: ['Team laptop, drafts folder', 'To: Clerk of the Course, Sinai Sands Rally', 'Saturday 5 March 2005, 23:12'],
        body: 'Dear Clerk of the Course,\n\nI believe my navigator, Mehdi Saïdi, is being paid by a betting syndicate in Cairo to make our car lose time. Twice this week he has read me the wrong notes on easy sections. Tonight I found an envelope of dollars in his bag.\n\nI will drive stage 4 tomorrow and come to see you at the bivouac in the evening with what I have. Please keep this between us until then.\n\nJonas Berg, car 7' },
      { id: 'r11', type: 'doc', style: 'memo', title: 'Search at the Bir Sahra well', by: 'to1',
        head: ['South Sinai police, El Tor', 'Search of the Bir Sahra well, km 192, 7 March 2005'],
        body: 'Beside the well we found a patch of sand soaked with blood, and marks where something heavy was dragged towards a set of tyre tracks.\n\nBuried 30 cm deep in the sand nearby: a wheel brace with car 7\'s team sticker. Blood of Jonas Berg\'s group on the end. A clear palm print on the handle, matched to Mehdi Saïdi.' }
    ],
    puzzles: [
      { id: 'p1', title: 'Where did car 7 stop?', need: ['r2', 'r3'], kind: 'choice', opts: ['At CP3', 'At the Bir Sahra well', 'On the dune crest', 'At CP4'], a: 1,
        prompt: 'Mehdi says they never stopped after CP3. Where did car 7 stand still for half an hour?', msg: 'The police take everyone\'s statements at the bivouac.',
        hints: ['Look for rows in the tracker log where the speed is 0.', 'The car sat at km 192 from before 13:50 until after 14:10.', 'Km 192 on the map is the Bir Sahra well.'] },
      { id: 'p2', title: 'Where was car 7 meant to be?', need: ['r5', 'r3'], kind: 'code', len: 4, ans: ['1350'],
        prompt: 'At Jonas\'s usual pace on this piste, at what time would car 7 have reached the dune crest at km 212? Enter four digits, hours then minutes.', msg: 'The autopsy report arrives from El Tor.',
        hints: ['Jonas drove fast gravel at 120 km/h all day, and the piste after CP3 is the same.', 'From CP3 (km 172, 13:30) to the crest (km 212) is 40 km. At 120 km/h that takes 20 minutes.', '13:30 + 20 minutes = 13:50. The car actually got there at 14:41.'] },
      { id: 'p3', title: 'Dead before the roll', need: ['r7', 'r4'], kind: 'multi', opts: ['A skull fracture under an unmarked helmet', 'Blood settled in his back, though he was found sitting', 'Rollover cuts that hardly bled', 'Sunburn on his arms', 'A watch stopped at 14:41'],
        a: [0, 1, 2],
        prompt: 'Which findings show that Jonas was already dead when the car went over the crest? Pick all that apply.', msg: 'The rally safety service sends car 7\'s phone and SOS log.',
        hints: ['A rollover kills through the helmet. Look at what the helmet shows.', 'Blood settles to the lowest part of a body after death. Where did his settle?', 'Unmarked helmet, blood settled in his back, and cuts that did not bleed. A stopped watch only shows when the car crashed.'] },
      { id: 'p4', title: 'Catch the lie', need: ['r8', 'r6'], kind: 'spot',
        text: 'MEHDI: "After the crash {I was dizzy for a long time}. {My satellite phone was in the back}, I had to dig for it. {The first call I made was to the rally}. {Then I pressed the SOS}."', a: 2,
        prompt: 'Which part of what Mehdi says about after the crash does the phone log prove false?', msg: 'A judge orders Mehdi\'s mobile phone opened.',
        hints: ['Read the phone log from 14:41 onwards.', 'His first call, at 14:56, was not to Rally HQ.', 'He called a Cairo mobile for four minutes before he ever called the rally: "The first call I made was to the rally" is false.'] },
      { id: 'p5', title: 'Put the afternoon in order', need: ['r9', 'r3', 'r7'], kind: 'order',
        items: ['Car 7 is stamped at CP3', 'Car 7 stops at the Bir Sahra well', 'Jonas is struck with the wheel brace', 'Car 7 moves off again, with Mehdi driving', 'Car 7 goes over the dune crest', 'Mehdi calls a Cairo mobile', 'Mehdi presses the SOS button'],
        prompt: 'Put the afternoon of 6 March in the order it really happened.',
        hints: ['Times you know: 13:30, about 13:45, 14:41, 14:56, 15:22.', 'The car is still at the well at 14:10 and moving at 14:20.', 'Jonas dies at the well, before the car moves off; the crest comes before both phone events.'] }
    ],
    questions: {
      mehdi: [
        { id: 'me1', q: 'Did you stop anywhere after CP3?', a: 'No. Flat out, like always. Jonas never stops in a race.' },
        { id: 'me2', q: 'Who did you call at 14:56?', need: ['p4'], a: 'My cousin. I was confused, I didn\'t know what I was doing. I pressed the wrong name.' },
        { id: 'me3', q: '"Sorted. It looks like the dune."', need: ['p5'], a: 'He was going to the Clerk that night. I\'d have been finished: banned, and the people in Cairo don\'t forgive. I said we had a puncture at the well. He bent down to look and I… Then I had to make it look like the dune. I\'m not even a good driver.' }
      ],
      claire: [
        { id: 'cl1', q: 'Was Jonas worried about anything?', a: 'On Saturday night he said someone in the team was "selling us". He wouldn\'t say who. I thought he meant me, because of the contract talks.' },
        { id: 'cl2', q: 'Did Jonas write anything down?', need: ['p3'], a: 'He used the team laptop late on Saturday. Let me look… there\'s a draft he never sent. Oh God.' }
      ],
      tomas: [
        { id: 'to1', q: 'You were eight minutes behind him. Are you sure you never saw car 7?', a: 'All right. At about ten to two, at the Bir Sahra well, car 7 was parked off the piste. One man was bending over another lying on the sand. I thought: puncture, they\'re fine. In a race you don\'t stop. I said nothing because it looks bad for me.' },
        { id: 'to2', q: 'Now you lead the rally.', a: 'I lead. I would rather have beaten him.' }
      ],
      youssef: [
        { id: 'yo1', q: 'Could car 7 have had a fault?', a: 'No. Brakes and steering were perfect. I checked everything at the bivouac last night.' },
        { id: 'yo2', q: 'What was in the toolkit this morning?', a: 'Everything. Jack, straps, tyre levers and the wheel brace. I pack it myself and put our sticker on every tool.' }
      ]
    },
    solution: {
      culprit: 'mehdi', motive: 'm1', method: 'w1', evidence: ['r3', 'r5', 'r7', 'r8', 'r11'],
      motives: [{ id: 'm1', t: 'Jonas had found out he was paid by a betting ring to slow the car, and was going to report him' }, { id: 'm2', t: 'Jealousy of Jonas\'s fame' }, { id: 'm3', t: 'Tomas paid him to stop the rally leader' }, { id: 'm4', t: 'A quarrel over the team\'s prize money' }],
      methods: [{ id: 'w1', t: 'Stopped at the well with a fake puncture, killed Jonas with the wheel brace, then drove on and sent the car over the dune with Jonas strapped in' }, { id: 'w2', t: 'Cut the brake lines before the stage' }, { id: 'w3', t: 'Grabbed the steering wheel on the crest to cause a crash' }, { id: 'w4', t: 'Drugged Jonas\'s water so he passed out at the wheel' }],
      story: 'A Cairo betting syndicate was paying Mehdi Saïdi to make car 7 lose time. On Saturday night Jonas found the envelope of dollars and wrote to the Clerk of the Course, meaning to see him after stage 4.\n\nAt about 13:42 Mehdi said they had a puncture and Jonas stopped at the Bir Sahra well. When he bent to look, Mehdi struck him with the wheel brace. Jonas lay dead on his back in the sand while Mehdi buried the brace and dragged him to the car. At 14:15 Mehdi strapped him into the driver\'s seat, put on his helmet without fastening it, and drove on slowly to the crest. He got out on the top, sent the car over, and walked down after it.\n\nHe texted Cairo before he ever called for help. But the tracker had seen the car stand still for half an hour at a well, and Jonas, the metronome, should have reached the crest fifty minutes earlier.'
    }
  });
})();
