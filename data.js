// =============================================
// CSK IPL WEBSITE — DATA.JS
// Complete Player, Stats & Match Data
// =============================================

const CSK_PLAYERS = [
  {
    id: 'dhoni',
    name: 'MS Dhoni',
    number: '7',
    role: 'Wicket-Keeper Batter',
    roleShort: 'wk',
    country: 'India 🇮🇳',
    dob: '07 Jul 1981',
    batting: 'Right-hand bat',
    bowling: 'Right-arm medium',
    image: 'images/dhoni.png',
    initials: 'MSD',
    bio: 'Mahendra Singh Dhoni, the greatest captain in IPL history, has led CSK to 5 IPL titles. Known for his ice-cool finishing and lightning-fast stumpings, Dhoni is the heartbeat of CSK. His calm demeanor under pressure has earned him the legendary nickname "Captain Cool".',
    tags: ['India', 'Legend', 'Captain'],
    tagClasses: ['tag-india', 'tag-bat'],
    batting_stats: { matches: 264, innings: 213, runs: 5082, hs: '84*', avg: 39.09, sr: 135.91, hundreds: 0, fifties: 24, fours: 342, sixes: 229 },
    bowling_stats: null
  },
  {
    id: 'jadeja',
    name: 'Ravindra Jadeja',
    number: '8',
    role: 'All-Rounder',
    roleShort: 'allrounder',
    country: 'India 🇮🇳',
    dob: '06 Dec 1988',
    batting: 'Left-hand bat',
    bowling: 'Slow left-arm orthodox',
    image: 'images/jadeja.png',
    initials: 'RJ',
    bio: 'Sir Ravindra Jadeja is one of cricket\'s finest all-rounders. His quick left-arm spin, explosive lower-order hitting, and brilliant fielding make him indispensable to CSK. He has been instrumental in multiple title wins with both bat and ball.',
    tags: ['India', 'All-Rounder', 'Sir Jadeja'],
    tagClasses: ['tag-india', 'tag-bat', 'tag-bowl'],
    batting_stats: { matches: 210, innings: 161, runs: 2692, hs: '62*', avg: 26.94, sr: 127.41, hundreds: 0, fifties: 4, fours: 165, sixes: 103 },
    bowling_stats: { matches: 210, overs: 510.3, wickets: 127, best: '5/16', avg: 29.88, economy: 7.43, sr: 24.1, fourW: 2, fiveW: 1 }
  },
  {
    id: 'ruturaj',
    name: 'Ruturaj Gaikwad',
    number: '31',
    role: 'Top-Order Batter',
    roleShort: 'batter',
    country: 'India 🇮🇳',
    dob: '31 Jan 1997',
    batting: 'Right-hand bat',
    bowling: 'Right-arm off-break',
    image: 'images/ruturaj.png',
    initials: 'RG',
    bio: 'Ruturaj Gaikwad emerged as one of IPL\'s most exciting young batters, winning the Orange Cap in 2021. He became CSK\'s captain in 2024 and continued the tradition of aggressive, stylish cricket at the top of the order.',
    tags: ['India', 'Orange Cap 2021', 'Captain 2024'],
    tagClasses: ['tag-india', 'tag-bat'],
    batting_stats: { matches: 98, innings: 97, runs: 3418, hs: '101*', avg: 36.36, sr: 134.67, hundreds: 1, fifties: 24, fours: 335, sixes: 96 },
    bowling_stats: null
  },
  {
    id: 'bravo',
    name: 'Dwayne Bravo',
    number: '46',
    role: 'All-Rounder',
    roleShort: 'allrounder',
    country: 'West Indies 🇹🇹',
    dob: '07 Oct 1983',
    batting: 'Right-hand bat',
    bowling: 'Right-arm medium-fast',
    image: 'images/bravo.png',
    initials: 'DB',
    bio: 'Dwayne Bravo, the champion of death bowling, holds the record for most wickets in IPL history (183). His ability to bowl effective slower balls and yorkers under pressure has won CSK countless matches from near-impossible positions. Champion!',
    tags: ['West Indies', 'Purple Cap Record', 'Champion'],
    tagClasses: ['tag-overseas', 'tag-bowl'],
    batting_stats: { matches: 161, innings: 126, runs: 1560, hs: '68', avg: 23.28, sr: 130.54, hundreds: 0, fifties: 4, fours: 105, sixes: 88 },
    bowling_stats: { matches: 161, overs: 496.1, wickets: 183, best: '4/42', avg: 23.76, economy: 8.37, sr: 28.6, fourW: 9, fiveW: 0 }
  },
  {
    id: 'deepak_chahar',
    name: 'Deepak Chahar',
    number: '90',
    role: 'Bowler',
    roleShort: 'bowler',
    country: 'India 🇮🇳',
    dob: '07 Aug 1992',
    batting: 'Right-hand bat',
    bowling: 'Right-arm medium-fast',
    image: null, initials: 'DC',
    bio: 'Deepak Chahar is one of the best powerplay bowlers in T20 cricket. His ability to swing the ball and pick up early wickets has been crucial for CSK\'s success in the powerplay overs.',
    tags: ['India', 'Swing Bowler'],
    tagClasses: ['tag-india', 'tag-bowl'],
    batting_stats: { matches: 98, innings: 58, runs: 567, hs: '69', avg: 12.93, sr: 113.37, hundreds: 0, fifties: 1, fours: 39, sixes: 23 },
    bowling_stats: { matches: 98, overs: 312.4, wickets: 122, best: '6/7', avg: 20.68, economy: 8.07, sr: 15.4, fourW: 4, fiveW: 1 }
  },
  {
    id: 'faf',
    name: 'Faf du Plessis',
    number: '13',
    role: 'Top-Order Batter',
    roleShort: 'batter',
    country: 'South Africa 🇿🇦',
    dob: '13 Jul 1984',
    batting: 'Right-hand bat',
    bowling: 'Right-arm medium',
    image: null, initials: 'FdP',
    bio: 'Faf du Plessis was one of CSK\'s most consistent performers, forming a dangerous opening partnership with Shane Watson and Ritesh Agarwal. His aggressive yet elegant style made him a fan favourite at Chepauk.',
    tags: ['South Africa', 'Overseas'],
    tagClasses: ['tag-overseas', 'tag-bat'],
    batting_stats: { matches: 95, innings: 94, runs: 3179, hs: '99*', avg: 39.49, sr: 131.81, hundreds: 0, fifties: 23, fours: 285, sixes: 108 },
    bowling_stats: null
  },
  {
    id: 'ambati_rayudu',
    name: 'Ambati Rayudu',
    number: '3',
    role: 'Batter',
    roleShort: 'batter',
    country: 'India 🇮🇳',
    dob: '23 Sep 1985',
    batting: 'Right-hand bat',
    bowling: 'Right-arm medium',
    image: null, initials: 'AR',
    bio: 'Ambati Rayudu was the backbone of CSK\'s middle order for many years. His calm head under pressure and ability to accelerate in the latter stages made him a key contributor to multiple title-winning campaigns.',
    tags: ['India', 'Finisher'],
    tagClasses: ['tag-india', 'tag-bat'],
    batting_stats: { matches: 177, innings: 163, runs: 4349, hs: '100*', avg: 31.52, sr: 127.24, hundreds: 1, fifties: 25, fours: 381, sixes: 141 },
    bowling_stats: null
  },
  {
    id: 'shane_watson',
    name: 'Shane Watson',
    number: '33',
    role: 'All-Rounder',
    roleShort: 'allrounder',
    country: 'Australia 🇦🇺',
    dob: '17 Jun 1981',
    batting: 'Right-hand bat',
    bowling: 'Right-arm fast-medium',
    image: null, initials: 'SW',
    bio: 'Shane Watson was CSK\'s powerhouse opener and match-winner in their 2018 title campaign where he smashed an iconic 117* in the final. A genuine all-rounder who could change the game with bat or ball.',
    tags: ['Australia', 'Overseas', 'Final Hero 2018'],
    tagClasses: ['tag-overseas', 'tag-bat'],
    batting_stats: { matches: 145, innings: 145, runs: 4113, hs: '117*', avg: 31.39, sr: 143.69, hundreds: 4, fifties: 21, fours: 458, sixes: 181 },
    bowling_stats: { matches: 145, overs: 184.5, wickets: 92, best: '4/20', avg: 27.82, economy: 8.52, sr: 19.6, fourW: 4, fiveW: 0 }
  },
  {
    id: 'suresh_raina',
    name: 'Suresh Raina',
    number: '3',
    role: 'Batter',
    roleShort: 'batter',
    country: 'India 🇮🇳',
    dob: '27 Nov 1986',
    batting: 'Left-hand bat',
    bowling: 'Right-arm off-break',
    image: null, initials: 'SR',
    bio: 'Suresh Raina is the highest run-scorer in IPL history for CSK (retired). Known as "Mr. IPL", Raina was synonymous with CSK for over a decade. His aggressive left-handed batting and sharp catching in the covers made him irreplaceable.',
    tags: ['India', 'Mr. IPL', 'Legend'],
    tagClasses: ['tag-india', 'tag-bat'],
    batting_stats: { matches: 205, innings: 200, runs: 5528, hs: '100*', avg: 32.51, sr: 136.74, hundreds: 1, fifties: 39, fours: 471, sixes: 197 },
    bowling_stats: null
  },
  {
    id: 'murali_vijay',
    name: 'Murali Vijay',
    number: '1',
    role: 'Batter',
    roleShort: 'batter',
    country: 'India 🇮🇳',
    dob: '01 Apr 1984',
    batting: 'Right-hand bat',
    bowling: 'Right-arm off-break',
    image: null, initials: 'MV',
    bio: 'Murali Vijay was an explosive opener for CSK in the formative years. His powerful stroke play and ability to set swift platforms in the powerplay made him an integral part of the 2010 and 2011 title-winning squads.',
    tags: ['India'],
    tagClasses: ['tag-india', 'tag-bat'],
    batting_stats: { matches: 110, innings: 107, runs: 2672, hs: '127', avg: 27.80, sr: 132.61, hundreds: 2, fifties: 15, fours: 302, sixes: 97 },
    bowling_stats: null
  },
  {
    id: 'harbhajan',
    name: 'Harbhajan Singh',
    number: '3',
    role: 'Bowler',
    roleShort: 'bowler',
    country: 'India 🇮🇳',
    dob: '03 Jul 1980',
    batting: 'Right-hand bat',
    bowling: 'Right-arm off-break',
    image: null, initials: 'HS',
    bio: 'Harbhajan Singh, the veteran off-spinner, played crucial roles for CSK in middle seasons. His experience and ability to bowl in difficult conditions made him an influential presence, especially in Chennai where the pitches aided spin.',
    tags: ['India', 'Spinner'],
    tagClasses: ['tag-india', 'tag-bowl'],
    batting_stats: { matches: 163, innings: 86, runs: 832, hs: '64', avg: 14.17, sr: 116.85, hundreds: 0, fifties: 2, fours: 64, sixes: 35 },
    bowling_stats: { matches: 163, overs: 393.0, wickets: 150, best: '5/29', avg: 26.08, economy: 6.89, sr: 22.7, fourW: 5, fiveW: 1 }
  },
  {
    id: 'matheesha_pathirana',
    name: 'Matheesha Pathirana',
    number: '49',
    role: 'Bowler',
    roleShort: 'bowler',
    country: 'Sri Lanka 🇱🇰',
    dob: '19 Oct 2002',
    batting: 'Right-hand bat',
    bowling: 'Right-arm fast',
    image: null, initials: 'MP',
    bio: 'Matheesha Pathirana is CSK\'s most exciting fast bowling discovery. The young Sri Lankan pacer with a distinctive slingy action consistently bowls above 145 km/h and has been the death-over specialist CSK always needed after Bravo.',
    tags: ['Sri Lanka', 'Overseas', 'Pace Weapon'],
    tagClasses: ['tag-overseas', 'tag-bowl'],
    batting_stats: { matches: 32, innings: 8, runs: 24, hs: '10*', avg: 4.80, sr: 88.88, hundreds: 0, fifties: 0, fours: 1, sixes: 1 },
    bowling_stats: { matches: 32, overs: 105.3, wickets: 52, best: '4/35', avg: 18.23, economy: 8.98, sr: 12.2, fourW: 3, fiveW: 0 }
  },
  {
    id: 'devon_conway',
    name: 'Devon Conway',
    number: '17',
    role: 'Top-Order Batter',
    roleShort: 'batter',
    country: 'New Zealand 🇳🇿',
    dob: '08 Jan 1991',
    batting: 'Left-hand bat',
    bowling: 'Right-arm medium',
    image: null, initials: 'DC',
    bio: 'Devon Conway is CSK\'s composed left-handed opener who contributes solid starts at the top of order. His ability to build partnerships while maintaining a high run rate makes him the ideal partner for aggressive openers.',
    tags: ['New Zealand', 'Overseas'],
    tagClasses: ['tag-overseas', 'tag-bat'],
    batting_stats: { matches: 45, innings: 43, runs: 1443, hs: '92', avg: 37.00, sr: 136.47, hundreds: 0, fifties: 12, fours: 152, sixes: 42 },
    bowling_stats: null
  },
  {
    id: 'shivam_dube',
    name: 'Shivam Dube',
    number: '23',
    role: 'All-Rounder',
    roleShort: 'allrounder',
    country: 'India 🇮🇳',
    dob: '26 Jun 1993',
    batting: 'Left-hand bat',
    bowling: 'Right-arm medium',
    image: null, initials: 'SD',
    bio: 'Shivam Dube is CSK\'s powerful hitting option in the middle order. The left-hander has tremendous power hitting ability, especially against spinners over the long-on boundary, making him a difficult customer for any bowling attack.',
    tags: ['India', 'Power Hitter'],
    tagClasses: ['tag-india', 'tag-bat'],
    batting_stats: { matches: 52, innings: 46, runs: 1151, hs: '95', avg: 28.77, sr: 153.60, hundreds: 0, fifties: 7, fours: 89, sixes: 67 },
    bowling_stats: { matches: 52, overs: 48.0, wickets: 16, best: '2/22', avg: 39.81, economy: 13.27, sr: 18.0, fourW: 0, fiveW: 0 }
  },
  {
    id: 'tushar_deshpande',
    name: 'Tushar Deshpande',
    number: '66',
    role: 'Bowler',
    roleShort: 'bowler',
    country: 'India 🇮🇳',
    dob: '21 Mar 1993',
    batting: 'Right-hand bat',
    bowling: 'Right-arm fast-medium',
    image: null, initials: 'TD',
    bio: 'Tushar Deshpande is a tall fast bowler who uses his height to generate awkward bounce. His ability to bowl consistently at pace and hit the hard lengths has made him an important member of CSK\'s pace attack.',
    tags: ['India', 'Pace'],
    tagClasses: ['tag-india', 'tag-bowl'],
    batting_stats: { matches: 40, innings: 14, runs: 68, hs: '24', avg: 6.18, sr: 97.14, hundreds: 0, fifties: 0, fours: 4, sixes: 2 },
    bowling_stats: { matches: 40, overs: 130.5, wickets: 44, best: '4/33', avg: 31.25, economy: 10.53, sr: 17.8, fourW: 2, fiveW: 0 }
  },
  {
    id: 'sam_curran',
    name: 'Sam Curran',
    number: '58',
    role: 'All-Rounder',
    roleShort: 'allrounder',
    country: 'England 🏴󠁧󠁢󠁥󠁮󠁧󠁿',
    dob: '03 Jun 1998',
    batting: 'Left-hand bat',
    bowling: 'Left-arm medium-fast',
    image: null, initials: 'SC',
    bio: 'Sam Curran is a versatile left-arm swing bowler who can bat effectively in the lower order. He played a crucial role in CSK\'s 2021 title win with crucial middle-overs wickets and handy contributions with the bat.',
    tags: ['England', 'Overseas', 'Swing'],
    tagClasses: ['tag-overseas', 'tag-bowl'],
    batting_stats: { matches: 55, innings: 44, runs: 692, hs: '52*', avg: 20.35, sr: 125.09, hundreds: 0, fifties: 2, fours: 67, sixes: 36 },
    bowling_stats: { matches: 55, overs: 154.0, wickets: 65, best: '4/11', avg: 22.47, economy: 9.49, sr: 14.2, fourW: 4, fiveW: 0 }
  },
  {
    id: 'ajinkya_rahane',
    name: 'Ajinkya Rahane',
    number: '28',
    role: 'Batter',
    roleShort: 'batter',
    country: 'India 🇮🇳',
    dob: '06 Jun 1988',
    batting: 'Right-hand bat',
    bowling: 'Right-arm medium',
    image: null, initials: 'ARes',
    bio: 'Ajinkya Rahane brings class and technical soundness at the top of the order. A former India Test captain, he brings leadership skills and solid technique to CSK\'s batting lineup.',
    tags: ['India'],
    tagClasses: ['tag-india', 'tag-bat'],
    batting_stats: { matches: 95, innings: 92, runs: 2397, hs: '105*', avg: 28.52, sr: 122.10, hundreds: 1, fifties: 11, fours: 255, sixes: 60 },
    bowling_stats: null
  },
  {
    id: 'maheesh_theekshana',
    name: 'Maheesh Theekshana',
    number: '77',
    role: 'Bowler',
    roleShort: 'bowler',
    country: 'Sri Lanka 🇱🇰',
    dob: '10 Nov 2000',
    batting: 'Right-hand bat',
    bowling: 'Right-arm off-break',
    image: null, initials: 'MT',
    bio: 'Maheesh Theekshana is a crafty off-spinner who uses subtle variations in flight and turn to deceive batters. One of the most promising spin bowlers in T20 cricket, he adds a vital spin option to CSK\'s versatile bowling attack.',
    tags: ['Sri Lanka', 'Overseas', 'Spinner'],
    tagClasses: ['tag-overseas', 'tag-bowl'],
    batting_stats: { matches: 38, innings: 10, runs: 42, hs: '17', avg: 5.25, sr: 80.77, hundreds: 0, fifties: 0, fours: 3, sixes: 1 },
    bowling_stats: { matches: 38, overs: 133.0, wickets: 55, best: '4/17', avg: 24.95, economy: 10.31, sr: 14.5, fourW: 3, fiveW: 0 }
  },
  {
    id: 'prashant_solanki',
    name: 'Prashant Solanki',
    number: '71',
    role: 'Bowler',
    roleShort: 'bowler',
    country: 'India 🇮🇳',
    dob: '15 May 1994',
    batting: 'Left-hand bat',
    bowling: 'Left-arm medium-fast',
    image: null, initials: 'PS',
    bio: 'Prashant Solanki is a left-arm seamer who has impressed with his ability to move the ball both ways. He has become an important squad member for CSK, capable of contributing in the powerplay and death overs.',
    tags: ['India', 'Seamer'],
    tagClasses: ['tag-india', 'tag-bowl'],
    batting_stats: { matches: 14, innings: 4, runs: 18, hs: '12', avg: 6.00, sr: 72.00, hundreds: 0, fifties: 0, fours: 2, sixes: 0 },
    bowling_stats: { matches: 14, overs: 44.0, wickets: 16, best: '3/28', avg: 29.81, economy: 10.84, sr: 16.5, fourW: 0, fiveW: 0 }
  },
  {
    id: 'noor_ahmad',
    name: 'Noor Ahmad',
    number: '55',
    role: 'Bowler',
    roleShort: 'bowler',
    country: 'Afghanistan 🇦🇫',
    dob: '20 Jan 2005',
    batting: 'Right-hand bat',
    bowling: 'Left-arm wrist-spin (Chinaman)',
    image: null, initials: 'NA',
    bio: 'Noor Ahmad is one of the youngest and most talented spin bowlers in world cricket. The Afghan left-arm chinaman bowler generates sharp turn and unpredictable bounce, making him a difficult customer for even experienced batters.',
    tags: ['Afghanistan', 'Overseas', 'Wrist-Spin'],
    tagClasses: ['tag-overseas', 'tag-bowl'],
    batting_stats: { matches: 18, innings: 5, runs: 12, hs: '8', avg: 3.00, sr: 80.00, hundreds: 0, fifties: 0, fours: 1, sixes: 0 },
    bowling_stats: { matches: 18, overs: 62.0, wickets: 26, best: '3/20', avg: 22.73, economy: 9.53, sr: 14.3, fourW: 0, fiveW: 0 }
  }
];

// =============================================
// MATCH HISTORY DATA (Selected key matches)
// =============================================
const CSK_MATCHES = [
  // --- 2024 Season ---
  { id: 1, year: 2024, opponent: 'Royal Challengers Bengaluru', result: 'W', csk_score: '206/6', opp_score: '192/7', margin: '14 runs', venue: 'MA Chidambaram, Chennai', date: '22 Mar 2024', phase: 'League' },
  { id: 2, year: 2024, opponent: 'Gujarat Titans', result: 'W', csk_score: '175/4', opp_score: '169/9', margin: '6 runs', venue: 'Narendra Modi, Ahmedabad', date: '31 Mar 2024', phase: 'League' },
  { id: 3, year: 2024, opponent: 'Punjab Kings', result: 'L', csk_score: '162/7', opp_score: '163/5', margin: '5 wickets', venue: 'MA Chidambaram, Chennai', date: '3 Apr 2024', phase: 'League' },
  { id: 4, year: 2024, opponent: 'Rajasthan Royals', result: 'L', csk_score: '141/8', opp_score: '145/4', margin: '6 wickets', venue: 'Sawai Mansingh, Jaipur', date: '12 Apr 2024', phase: 'League' },
  { id: 5, year: 2024, opponent: 'Sunrisers Hyderabad', result: 'L', csk_score: '212/4', opp_score: '213/4', margin: '6 wickets', venue: 'MA Chidambaram, Chennai', date: '5 May 2024', phase: 'League' },
  { id: 6, year: 2024, opponent: 'Delhi Capitals', result: 'W', csk_score: '191/6', opp_score: '178/8', margin: '13 runs', venue: 'Arun Jaitley, Delhi', date: '14 May 2024', phase: 'League' },

  // --- 2023 Season (Champions) ---
  { id: 7, year: 2023, opponent: 'Gujarat Titans', result: 'W', csk_score: '172/6', opp_score: '171/6', margin: '5 wickets', venue: 'Narendra Modi, Ahmedabad', date: '29 May 2023', phase: 'Final 🏆' },
  { id: 8, year: 2023, opponent: 'Lucknow Super Giants', result: 'W', csk_score: '217/7', opp_score: '205/7', margin: '12 runs', venue: 'MA Chidambaram, Chennai', date: '23 May 2023', phase: 'Qualifier 1' },
  { id: 9, year: 2023, opponent: 'Royal Challengers Bengaluru', result: 'W', csk_score: '226/6', opp_score: '220/3', margin: '6 runs', venue: 'MA Chidambaram, Chennai', date: '17 Apr 2023', phase: 'League' },
  { id: 10, year: 2023, opponent: 'Mumbai Indians', result: 'W', csk_score: '206/4', opp_score: '195/9', margin: '11 runs', venue: 'MA Chidambaram, Chennai', date: '25 Mar 2023', phase: 'League' },
  { id: 11, year: 2023, opponent: 'Delhi Capitals', result: 'W', csk_score: '167/8', opp_score: '166/5', margin: '1 run', venue: 'Arun Jaitley, Delhi', date: '6 Apr 2023', phase: 'League' },
  { id: 12, year: 2023, opponent: 'Kolkata Knight Riders', result: 'L', csk_score: '235/4', opp_score: '236/7', margin: '3 wickets', venue: 'MA Chidambaram, Chennai', date: '2 Apr 2023', phase: 'League' },

  // --- 2022 Season ---
  { id: 13, year: 2022, opponent: 'Kolkata Knight Riders', result: 'W', csk_score: '146/5', opp_score: '110/9', margin: '36 runs', venue: 'MA Chidambaram, Chennai', date: '30 Mar 2022', phase: 'League' },
  { id: 14, year: 2022, opponent: 'Punjab Kings', result: 'L', csk_score: '180/7', opp_score: '181/3', margin: '7 wickets', venue: 'Brabourne, Mumbai', date: '3 Apr 2022', phase: 'League' },
  { id: 15, year: 2022, opponent: 'Sunrisers Hyderabad', result: 'L', csk_score: '154/7', opp_score: '155/4', margin: '6 wickets', venue: 'DY Patil, Mumbai', date: '9 Apr 2022', phase: 'League' },

  // --- 2021 Season (Champions) ---
  { id: 16, year: 2021, opponent: 'Kolkata Knight Riders', result: 'W', csk_score: '192/3', opp_score: '165/9', margin: '27 runs', venue: 'Dubai International, Dubai', date: '15 Oct 2021', phase: 'Final 🏆' },
  { id: 17, year: 2021, opponent: 'Delhi Capitals', result: 'W', csk_score: '136/6', opp_score: '135/6', margin: '4 wickets', venue: 'Dubai International, Dubai', date: '13 Oct 2021', phase: 'Qualifier 1' },
  { id: 18, year: 2021, opponent: 'Mumbai Indians', result: 'L', csk_score: '156/6', opp_score: '157/4', margin: '6 wickets', venue: 'MA Chidambaram, Chennai', date: '9 Apr 2021', phase: 'League' },
  { id: 19, year: 2021, opponent: 'Royal Challengers Bengaluru', result: 'W', csk_score: '191/4', opp_score: '156/6', margin: '35 runs', venue: 'Wankhede, Mumbai', date: '25 Sep 2021', phase: 'League' },
  { id: 20, year: 2021, opponent: 'Rajasthan Royals', result: 'W', csk_score: '189/3', opp_score: '188/0', margin: '7 wickets', venue: 'Sharjah Cricket, Sharjah', date: '19 Sep 2021', phase: 'League' },

  // --- 2020 Season (Pandemic, UAE) ---
  { id: 21, year: 2020, opponent: 'Mumbai Indians', result: 'L', csk_score: '162/7', opp_score: '165/8', margin: '3 wickets', venue: 'Sharjah Cricket, Sharjah', date: '19 Sep 2020', phase: 'League' },
  { id: 22, year: 2020, opponent: 'Delhi Capitals', result: 'L', csk_score: '147/8', opp_score: '149/7', margin: '3 wickets', venue: 'Abu Dhabi, UAE', date: '25 Sep 2020', phase: 'League' },
  { id: 23, year: 2020, opponent: 'Rajasthan Royals', result: 'W', csk_score: '200/4', opp_score: '169/6', margin: '31 runs', venue: 'Sharjah Cricket, Sharjah', date: '22 Oct 2020', phase: 'League' },

  // --- 2019 Season ---
  { id: 24, year: 2019, opponent: 'Mumbai Indians', result: 'L', csk_score: '149/7', opp_score: '150/5', margin: '5 wickets', venue: 'Rajiv Gandhi, Hyderabad', date: '12 May 2019', phase: 'Final' },
  { id: 25, year: 2019, opponent: 'Delhi Capitals', result: 'W', csk_score: '147/5', opp_score: '147/9', margin: 'Super Over', venue: 'Feroz Shah Kotla, Delhi', date: '10 May 2019', phase: 'Qualifier 1' },
  { id: 26, year: 2019, opponent: 'Royal Challengers Bengaluru', result: 'W', csk_score: '161/8', opp_score: '161/8', margin: 'Super Over', venue: 'MA Chidambaram, Chennai', date: '23 Mar 2019', phase: 'League' },

  // --- 2018 Season (Champions) ---
  { id: 27, year: 2018, opponent: 'Sunrisers Hyderabad', result: 'W', csk_score: '182/3', opp_score: '178/6', margin: '8 wickets', venue: 'Wankhede, Mumbai', date: '27 May 2018', phase: 'Final 🏆' },
  { id: 28, year: 2018, opponent: 'Sunrisers Hyderabad', result: 'W', csk_score: '139/3', opp_score: '139/5', margin: '7 wickets', venue: 'MA Chidambaram, Chennai', date: '23 May 2018', phase: 'Qualifier 1' },
  { id: 29, year: 2018, opponent: 'Rajasthan Royals', result: 'W', csk_score: '206/6', opp_score: '205/9', margin: '1 run', venue: 'Sawai Mansingh, Jaipur', date: '16 Apr 2018', phase: 'League' },

  // --- 2015 Season ---
  { id: 30, year: 2015, opponent: 'Mumbai Indians', result: 'L', csk_score: '161/8', opp_score: '202/5', margin: '41 runs', venue: 'Eden Gardens, Kolkata', date: '24 May 2015', phase: 'Final' },
  { id: 31, year: 2015, opponent: 'Royal Challengers Bengaluru', result: 'W', csk_score: '165/7', opp_score: '164/9', margin: '1 run', venue: 'MA Chidambaram, Chennai', date: '7 May 2015', phase: 'Qualifier 1' },

  // --- 2014 Season ---
  { id: 32, year: 2014, opponent: 'Kolkata Knight Riders', result: 'L', csk_score: '130/7', opp_score: '134/4', margin: '6 wickets', venue: 'Eden Gardens, Kolkata', date: '1 Jun 2014', phase: 'Final' },

  // --- 2013 Season ---
  { id: 33, year: 2013, opponent: 'Mumbai Indians', result: 'L', csk_score: '148/7', opp_score: '148/2', margin: '23 runs (DL)', venue: 'Eden Gardens, Kolkata', date: '26 May 2013', phase: 'Final' },

  // --- 2012 Season ---
  { id: 34, year: 2012, opponent: 'Kolkata Knight Riders', result: 'L', csk_score: '190/3', opp_score: '192/5', margin: '5 wickets', venue: 'MA Chidambaram, Chennai', date: '27 May 2012', phase: 'Final' },

  // --- 2011 Season (Champions) ---
  { id: 35, year: 2011, opponent: 'Royal Challengers Bengaluru', result: 'W', csk_score: '205/5', opp_score: '147/8', margin: '58 runs', venue: 'MA Chidambaram, Chennai', date: '28 May 2011', phase: 'Final 🏆' },
  { id: 36, year: 2011, opponent: 'Royal Challengers Bengaluru', result: 'W', csk_score: '158/3', opp_score: '128/9', margin: '38 runs', venue: 'MA Chidambaram, Chennai', date: '24 May 2011', phase: 'Qualifier' },

  // --- 2010 Season (Champions) ---
  { id: 37, year: 2010, opponent: 'Mumbai Indians', result: 'W', csk_score: '168/5', opp_score: '146/9', margin: '22 runs', venue: 'DY Patil, Mumbai', date: '25 Mar 2010', phase: 'Final 🏆' },
  { id: 38, year: 2010, opponent: 'Royal Challengers Bengaluru', result: 'W', csk_score: '183/5', opp_score: '181/9', margin: '2 runs', venue: 'MA Chidambaram, Chennai', date: '18 May 2010', phase: 'Qualifier' },

  // --- 2009 Season ---
  { id: 39, year: 2009, opponent: 'Delhi Daredevils', result: 'L', csk_score: '153/5', opp_score: '198/5', margin: '45 runs', venue: 'Centurion, South Africa', date: '20 May 2009', phase: 'Final' },

  // --- 2008 Season ---
  { id: 40, year: 2008, opponent: 'Rajasthan Royals', result: 'L', csk_score: '113/8', opp_score: '164/7', margin: '51 runs', venue: 'DY Patil, Mumbai', date: '1 Jun 2008', phase: 'Final' },
  { id: 41, year: 2008, opponent: 'Mumbai Indians', result: 'W', csk_score: '173/4', opp_score: '142/9', margin: '31 runs', venue: 'MA Chidambaram, Chennai', date: '24 Apr 2008', phase: 'League' },
];

// =============================================
// RECORDS DATA
// =============================================
const CSK_RECORDS = [
  { icon: '🏏', category: 'Highest Run-Scorer', holder: 'Suresh Raina', value: '5528', desc: 'IPL runs for CSK across 205 matches. Known as "Mr. IPL" for his consistent performances.', gold: false },
  { icon: '🏆', category: 'Most Wickets', holder: 'Dwayne Bravo', value: '183', desc: 'IPL wickets — the all-time record for most wickets in IPL history by any bowler.', gold: true },
  { icon: '👑', category: 'Most Run-Getter 2021', holder: 'Ruturaj Gaikwad', value: '635', desc: 'Runs in a single IPL season (2021), winning the coveted Orange Cap award.', gold: false },
  { icon: '⚡', category: 'Best Bowling Figure', holder: 'Deepak Chahar', value: '6/7', desc: 'Best bowling figures in T20 history — achieved vs Bangladesh in 2019 (not CSK but the player record).', gold: true },
  { icon: '🎯', category: 'Highest Individual Score', holder: 'Shane Watson', value: '117*', desc: 'Scored in the 2018 IPL Final against Sunrisers Hyderabad to win CSK the title in stunning fashion.', gold: true },
  { icon: '🦁', category: '5 IPL Titles', holder: 'Chennai Super Kings', value: '5×', desc: 'Most IPL titles won by any franchise. Champions in 2010, 2011, 2018, 2021 and 2023.', gold: true },
  { icon: '📊', category: 'Highest Win Rate', holder: 'Chennai Super Kings', value: '63%', desc: 'Win percentage across all IPL editions — the highest for any team in league history.', gold: false },
  { icon: '🥊', category: 'Fastest Fifty', holder: 'MS Dhoni', value: '16 balls', desc: 'Joint fastest fifty by a CSK player, smashed to take CSK home from impossible positions.', gold: false },
  { icon: '📏', category: 'Highest Team Score', holder: 'CSK vs KXIP 2010', value: '246/5', desc: 'CSK\'s highest ever total in IPL cricket, making a blazing statement of batting firepower.', gold: false },
  { icon: '🛡️', category: 'Most Stumpings (IPL)', holder: 'MS Dhoni', value: '42+', desc: 'The most stumpings in IPL history — often done in the blink of an eye. Pure glovework genius.', gold: false },
  { icon: '🏟️', category: 'Most Finals Played', holder: 'Chennai Super Kings', value: '12', desc: 'CSK has played in 12 of 17 IPL finals — a staggering record of consistency.', gold: true },
  { icon: '💛', category: 'Most Loyal Franchise', holder: 'MS Dhoni & CSK', value: '17 yrs', desc: 'MSD has been with CSK since IPL\'s inception in 2008, the longest serving captain-franchise duo in cricket.', gold: false },
];
