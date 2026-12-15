/* Case Files case: Death at the Blue Lantern. */
(function () {
  const { L, strip, sway } = window.CF;
  window.CF.add({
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
    });
})();
