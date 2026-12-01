/* The Vol Index: researched details for volleyball, soccer, basketball, baseball and softball.
   Hand-curated (Claude, Oct. 12, 2026). Every block lists its sources. Automatic data (schedules,
   stats, box scores, polls, RPI) comes from the *-auto.js files and wins where both exist.
   ratings: rows for the Rankings & Ratings tab [source, value, note, link]
   advanced: team metrics, conference comparison and player ratings for the Advanced tab
   honors / draft / recruit: keyed by player name
   departures: [name, reason] (anyone else who played last season and isn't on the roster is listed automatically)
   playersToKnow: the overview's Players to know, exactly these names in this order (when set) */
window.EXTRAS = {
  football: {
    playersToKnow: ['Xavier Gilliam', 'DeSean Bishop', 'Mike Matthews', 'David Sanders Jr.', 'Arion Carter', 'Ty Redmond', 'Dejuan Lane', 'George MacIntyre'],
    // always listed in Tennessee's "Impact players" on every matchup preview (the starting QB comes from the depth chart)
    impactPins: ['Xavier Gilliam'],
    // decommitted: kept off the commit list even if a data source still shows them
    decommits: ['Christian Mays', 'Dylan Haley'],
  },
  mbb: {
    ratings: [
      ['SEC media preseason poll', 'No. 4', 'Predicted order, released Oct. 12, 2026. Florida 1st, Texas 2nd, Arkansas 3rd.', 'https://utsports.com/news/2026/10/12/mens-basketball-vols-voted-fourth-in-sec-by-media-harris-named-first-team-all-sec'],
      ['KenPom', 'No. 24', 'Nov. 17, after 4 games (4-0) · net rating +22.91 · offense No. 50 · defense No. 14 · tempo No. 284 (preseason: No. 18)', 'https://kenpom.com/'],
      ['Bart Torvik T-Rank', 'No. 21', 'Nov. 17, after 4 games (4-0) · Barthag .9129 · adj. offense 117.3 (No. 38) · adj. defense 95.6 (No. 12) · tempo 68.1 (No. 288). Early-season numbers lean on preseason projections.', 'https://barttorvik.com/team.php?team=Tennessee&year=2027'],
      ['EvanMiya', 'No. 22', 'Nov. 18, after 4 games (4-0) · rating +21.9 · offense No. 55 · defense No. 11 · preseason roster rank No. 31 (preseason: No. 18)', 'https://evanmiya.com/?team_ratings'],
      ['Blue Ribbon Yearbook preseason top 25', 'No. 6', 'Preseason magazine ranking', 'https://www.rockytopinsider.com/'],
      ['CBS Sports Preseason Top 25 And 1', 'No. 15', 'Gary Parrish', 'https://www.cbssports.com/college-basketball/'],
      ['Rotowire preseason', 'No. 6', 'Team preview', 'https://www.rotowire.com/cbasketball/article/college-basketball-team-preview-no-6-tennessee-volunteers-136006'],
      ['AP preseason poll', 'No. 8', 'Released Oct. 19, 2026: third-highest preseason AP ranking in program history, seventh straight year starting in the top 20', 'https://utsports.com/news/2026/10/19/mens-basketball-vols-begin-2026-27-at-8-9-in-national-polls'],
      ['USA Today Coaches preseason poll', 'No. 9', 'Ninth straight year in the preseason coaches poll', 'https://utsports.com/news/2026/10/19/mens-basketball-vols-begin-2026-27-at-8-9-in-national-polls'],
      ['ESPN BPI', 'Not out yet', 'ESPN publishes BPI once the season starts in November', 'https://www.espn.com/mens-college-basketball/bpi'],
      ['NCAA NET', 'Not out yet', 'The NCAA starts NET rankings in early December', 'https://www.ncaa.com/rankings/basketball-men/d1/ncaa-mens-basketball-net-rankings'],
    ],
    advanced: {
      intro: 'In-season computer ratings (as of Nov. 17, four games played) from the three most-used college basketball models. Early-season numbers still lean heavily on preseason projections. The player table below shows EvanMiya\'s in-season BPR next to Torvik\'s preseason projections.',
      teams: [
        { src: 'KenPom', url: 'https://kenpom.com/', rank: 24, rating: '+22.91', off: ['115.9', 50], def: ['93.0', 14], extra: 'Adj. tempo 68.1 (No. 284) · after 4 games (4-0); preseason was No. 18', date: 'Nov. 17' },
        { src: 'Bart Torvik (T-Rank)', url: 'https://barttorvik.com/team.php?team=Tennessee&year=2027', rank: 21, rating: '.9129 Barthag', off: ['117.3', 38], def: ['95.6', 12], extra: 'Adj. tempo 68.1 (No. 288) · after 4 games (4-0); still weighted toward preseason projections', date: 'Nov. 17' },
        { src: 'EvanMiya', url: 'https://evanmiya.com/?team_ratings', rank: 22, rating: '+21.9', off: ['+8.3', 55], def: ['+13.6', 11], extra: 'Preseason roster rank No. 31 · tempo 68.4 (No. 285) · after 4 games (4-0); preseason was No. 18', date: 'Nov. 18' },
      ],
      confTitle: 'SEC by KenPom rating (Nov. 17)',
      confCols: ['KenPom', 'Net', 'Off. (rk)', 'Def. (rk)'],
      conf: [
        ['Florida', 1, '+33.20', '126.1 (2)', '92.9 (12)'],
        ['Vanderbilt', 5, '+29.71', '122.6 (6)', '92.9 (13)'],
        ['Texas', 11, '+27.52', '122.5 (8)', '94.9 (25)'],
        ['Texas A&M', 17, '+25.07', '121.4 (11)', '96.3 (32)'],
        ['Alabama', 19, '+24.07', '123.5 (4)', '99.4 (50)'],
        ['Missouri', 22, '+23.24', '121.7 (10)', '98.4 (42)'],
        ['LSU', 23, '+22.96', '118.9 (27)', '95.9 (29)'],
        ['Tennessee', 24, '+22.91', '115.9 (50)', '93.0 (14)'],
        ['Ole Miss', 25, '+22.10', '114.8 (63)', '92.7 (10)'],
        ['Auburn', 33, '+20.35', '117.9 (33)', '97.6 (37)'],
        ['Arkansas', 39, '+19.35', '119.4 (24)', '100.0 (60)'],
        ['Georgia', 47, '+17.67', '118.4 (30)', '100.7 (69)'],
        ['Kentucky', 54, '+16.28', '119.9 (22)', '103.6 (106)'],
        ['Mississippi State', 68, '+14.21', '115.0 (61)', '100.8 (70)'],
        ['Oklahoma', 71, '+12.96', '114.5 (68)', '101.6 (80)'],
        ['South Carolina', 86, '+10.24', '112.7 (87)', '102.4 (90)'],
      ],
      playersTitle: 'Player ratings (EvanMiya BPR as of Nov. 18)',
      playerCols: ['EvanMiya BPR', 'OBPR', 'DBPR', 'BPR nat\'l rank', 'T-Rank proj. PPG', 'Proj. RPG', 'Proj. APG', 'Proj. min %'],
      players: [
        ['Juke Harris', 4.94, 2.51, 2.43, 160, 15.1, 5.0, 1.8, 80],
        ['Dai Dai Ames', 2.5, 1.42, 1.09, 615, 13.8, 2.8, 2.0, 76],
        ['Jalen Haralson', 4.37, 1.48, 2.89, 217, 10.8, 4.4, 2.5, 68],
        ['Tyler Lundblade', 1.96, 2.05, -0.09, 785, 8.4, 2.6, 1.2, 62],
        ['Terrence Hill Jr.', 3.56, 2.9, 0.66, 378, 7.5, 2.5, 1.8, 52],
        ['DeWayne Brown II', 4.73, 1.79, 2.94, 179, 5.1, 3.5, 1.0, 37],
        ['Miles Rubin', 4.67, 1.3, 3.37, 186, 3.8, 2.3, 1.1, 31],
        ['Braedan Lue', 1.86, -0.22, 2.08, 822, 2.8, 0.6, 0.3, 18],
        ['Troy Henderson', 1.09, 1.39, -0.3, 1138, null, null, null, null],
        ['Christian Fermin', null, null, null, null, 1.7, 2.0, 0.0, 11],
        ['Chris Washington Jr.', null, null, null, null, null, null, null, null]
      ],
      playersNote: 'Jalen Washington was cleared to play in December and is not listed yet. BPR (Bayesian Performance Rating) is EvanMiya\'s in-season estimate (blank for players below his minimum possessions) of a player\'s value per 100 possessions on offense (OBPR) and defense (DBPR). T-Rank projections are Bart Torvik\'s preseason per-game projections and have not been refreshed. EvanMiya also lists Tyler Lundblade among the nation\'s best 3-point shooters by projected accuracy.',
      glossary: [
        ['KenPom net rating', 'Points per 100 possessions better than an average D-I team, adjusted for opponent and venue.'],
        ['Adj. offense / defense', 'Points scored / allowed per 100 possessions against an average opponent. Lower defense numbers are better.'],
        ['Barthag', 'T-Rank\'s chance of beating an average D-I team on a neutral floor.'],
        ['BPR', 'EvanMiya\'s Bayesian Performance Rating: a player\'s total impact per 100 possessions, built from box score and on/off data.'],
        ['Tempo', 'Possessions per 40 minutes. Tennessee is projected to play slow, as usual under Rick Barnes.'],
      ],
    },
    honors: {
      'Juke Harris': ['Naismith Trophy preseason watch list (one of 50; Nov. 2)', 'NABC Player of the Year preseason watch list (top 20; Oct. 29)', 'Julius Erving Small Forward of the Year top-20 preseason watch list (Oct. 28)', 'Blue Ribbon Yearbook preseason Third Team All-American', 'Preseason First Team All-SEC (SEC media, Oct. 12, 2026), the only newcomer on the first team', 'Second Team All-ACC and ACC Most Improved Player, 2025-26 (Wake Forest)', 'Averaged 21.4 points and 6.5 rebounds at Wake Forest in 2025-26; 750 points ranked sixth nationally'],
    },
    draft: {
      'Juke Harris': { level: 'High', note: 'ESPN 2027 mock draft: No. 29 overall (first round), June 25, 2026', src: 'https://www.on3.com/teams/tennessee-volunteers/news/juke-harris-nba-mock-draft-first-round-espn-tennessee-vols-basketball/' },
    },
    recruit: {
      'Chris Washington Jr.': 'On3: 4-star, 94 rating, No. 51 nationally (2026)',
      'Ralph Scott': 'On3: 4-star, 91 rating, No. 88 nationally (2026)',
      'Manny Green': 'On3: 3-star, 88 rating, No. 55 at his position (2026)',
      'Marquis Clark': 'On3: 3-star, 87 rating, No. 49 at his position (2026)',
    },
    departures: [
      ['Nate Ament', '2026 NBA Draft: No. 13 overall (Bucks)'],
      ["Ja'Kobi Gillespie", 'Out of eligibility · 2026 NBA Draft: No. 42 (Spurs)'],
      ['Felix Okpara', 'Out of eligibility · 2026 NBA Draft: No. 46 (Wizards)'],
      ['Bishop Boswell', 'Transferred to Maryland'], ['J.P. Estrella', 'Transferred to Michigan'], ['Jaylen Carey', 'Transferred to Missouri'],
      ['Amari Evans', 'Transferred to Texas'], ['Cade Phillips', 'Transferred to Texas A&M'], ['Clarence Massamba', 'Transferred to UC Davis'],
    ],
    playersToKnow: ['Juke Harris', 'Terrence Hill Jr.', 'DeWayne Brown II', 'Jalen Haralson', 'Dai Dai Ames', 'Miles Rubin', 'Tyler Lundblade', 'Braedan Lue'],
    sources: [
      ['SEC media poll and preseason All-SEC', 'utsports.com', 'https://utsports.com/news/2026/10/12/mens-basketball-vols-voted-fourth-in-sec-by-media-harris-named-first-team-all-sec'],
      ['Team ratings', 'KenPom', 'https://kenpom.com/'], ['Team ratings and player projections', 'Bart Torvik (T-Rank)', 'https://barttorvik.com/team.php?team=Tennessee&year=2027'],
      ['Team and player ratings (BPR)', 'EvanMiya', 'https://evanmiya.com/'], ['Freshman ratings', 'On3 industry comparison', 'https://www.on3.com/college/tennessee-volunteers/basketball/2026/industry-comparison-commits/'],
      ['Outgoing transfers', 'Rocky Top Insider', 'https://www.rockytopinsider.com/2026/05/02/where-all-of-tennessee-basketballs-outgoing-transfer-portal-players-landed/'],
      ['2027 NBA mock draft', 'ESPN via On3', 'https://www.on3.com/teams/tennessee-volunteers/news/juke-harris-nba-mock-draft-first-round-espn-tennessee-vols-basketball/'],
    ],
  },
  wbb: {
    playersToKnow: ['Rylie Theuerkauf', 'Kaylene Smikle', 'Kennedy Fauntleroy', 'Fatmata Janneh', 'Aaliyah Moore', 'Naomi White', 'Harissoum Coulibaly', 'Avery Mills'],
    ratings: [
      ['SEC media preseason poll', 'No. 8', 'Predicted order, released Oct. 12, 2026. South Carolina 1st.', 'https://www.on3.com/news/sec-womens-basketball-preseason-poll-predicted-order-of-finish-released-2026-27-season'],
      ['Massey Ratings', 'No. 13', 'Nov. 17, after 5 games (5-0) · power No. 14 · offense No. 7 · defense No. 44 · expected 17.0-9.0 (preseason: No. 14)', 'https://masseyratings.com/cbw/ncaa-d1/ratings'],
      ['USA Today post-portal top 25', 'No. 25', 'Offseason ranking after the transfer portal', 'https://www.usatoday.com/sports/ncaaw/'],
      ['USA Today transfer class', 'No. 9', 'Transfer portal class ranking', 'https://www.usatoday.com/sports/ncaaw/'],
      ['The Athletic post-portal', 'NR', 'Offseason top 25', 'https://www.nytimes.com/athletic/college-basketball/'],
      ['AP preseason poll', 'RV', 'Unranked; 32nd in total votes (Oct. 2026)', 'https://www.rockytopinsider.com/2026/10/20/how-ap-poll-coaches-poll-voters-placed-lady-vols-basketball-in-preseason-rankings/'],
      ['USA Today Coaches preseason poll', 'RV', 'Unranked; 29th in total votes', 'https://www.rockytopinsider.com/2026/10/20/how-ap-poll-coaches-poll-voters-placed-lady-vols-basketball-in-preseason-rankings/'],
      ['NCAA NET', 'Not out yet', 'Starts in December', 'https://www.ncaa.com/rankings/basketball-women/d1/ncaa-womens-basketball-net-rankings'],
    ],
    advanced: {
      intro: 'Kenneth Massey\'s computer ratings are the standard free advanced model for women\'s basketball. Updated through games of Nov. 17 (five games played); they update after every game.',
      teams: [
        { src: 'Massey Ratings', url: 'https://masseyratings.com/cbw/ncaa-d1/ratings', rank: 13, rating: '8.36', off: ['107.15', 7], def: ['29.64', 44], extra: 'Power rank No. 14 · expected record 17.0-9.0 · after 5 games (5-0); preseason was No. 14', date: 'Nov. 17' },
      ],
      confTitle: 'SEC by Massey rating (Nov. 17)',
      confCols: ['Massey', 'Offense rk', 'Defense rk'],
      conf: [['South Carolina', 1, 2, 4], ['Texas', 2, 5, 3], ['LSU', 3, 1, 8], ['Oklahoma', 8, 3, 41], ['Kentucky', 12, 22, 10], ['Tennessee', 13, 7, 44], ['Ole Miss', 22, 27, 12], ['Vanderbilt', 23, 10, 36], ['Mississippi State', 31, 31, 42], ['Georgia', 38, 48, 26], ['Alabama', 42, 30, 23], ['Missouri', 57, 38, 115], ['Auburn', 58, 89, 29], ['Florida', 63, 40, 68], ['Texas A&M', 67, 79, 55], ['Arkansas', 68, 37, 195]],
      glossary: [['Massey rating', 'Margin-based computer rating; higher is better.'], ['Power', 'Massey\'s blend of rating and schedule strength.'], ['Offense / defense rank', 'Where Tennessee\'s projected scoring and scoring prevention rank nationally.']],
    },
    honors: {
      'Kaylene Smikle': ['TSWA Women\'s Basketball Player of the Week (Nov. 10): 24.5 points per game in wins over Duquesne (31 points) and Coppin State (18)', 'Cheryl Miller Award preseason watch list (Oct. 28)'],
      'Fatmata Janneh': ['Katrina McClain Award preseason top-20 watch list (Oct. 29)'],
    },
    recruit: { 'Gabby Minus': 'On3: 4-star, 95 rating, No. 36 nationally (2026)' },
    departures: [
      ['Talaysia Cooper', 'Transferred to Ole Miss · preseason Second Team All-SEC there'], ['Jaida Civil', 'Transferred to Ole Miss'], ['Mia Pauldo', 'Transferred to Rutgers'],
      ['Mya Pauldo', 'Transferred to Rutgers'], ['Deniya Prawl', 'Transferred to Louisville'], ['Alyssa Latham', 'Transferred to Virginia Tech'],
      ['Lauren Hurst', 'Transferred to Virginia Tech'], ['Kaniya Boyd', 'Transferred to Texas A&M'],
    ],
    sources: [
      ['SEC media poll', 'On3', 'https://www.on3.com/news/sec-womens-basketball-preseason-poll-predicted-order-of-finish-released-2026-27-season'],
      ['Team ratings', 'Massey Ratings', 'https://masseyratings.com/cbw/ncaa-d1/ratings'],
      ['Outgoing transfers', 'Rocky Top Insider', 'https://www.rockytopinsider.com/2026/04/16/where-all-eight-outgoing-lady-vols-basketball-transfers-committed-in-the-portal/'],
    ],
  },
  volleyball: {
    ratings: [
      ['AVCA Coaches Poll', 'No. 9', 'Through games of Oct. 18 (also No. 9 the week before)', 'https://www.ncaa.com/rankings/volleyball-women/d1/avca-coaches'],
      ['NCAA RPI', 'No. 18', 'Through games of Oct. 18 · record 14-3', 'https://www.ncaa.com/rankings/volleyball-women/d1/ncaa-womens-volleyball-rpi'],
      ['Massey Ratings', 'No. 13', 'Power No. 14 · strength of schedule No. 25 · through Oct. 11', 'https://masseyratings.com/cvol/ncaa-d1/ratings'],
      ['SEC coaches preseason poll', '5th', 'Picked fifth in the SEC (July 2026)', 'https://utsports.com/news/2026/7/29/volleyball-caroline-kerr-earns-preseason-all-sec-honors'],
      ['AVCA preseason poll', 'No. 22', 'Start of the season', 'https://www.avca.org/polls-awards/polls/'],
    ],
    advanced: {
      intro: 'The NCAA RPI drives NCAA Tournament seeding; Massey adds a margin-based computer rating.',
      teams: [
        { src: 'NCAA RPI', url: 'https://www.ncaa.com/rankings/volleyball-women/d1/ncaa-womens-volleyball-rpi', rank: 18, rating: '14-3', extra: 'Unchanged from the week before', date: 'Through Oct. 18' },
        { src: 'Massey Ratings', url: 'https://masseyratings.com/cvol/ncaa-d1/ratings', rank: 13, rating: '8.49', extra: 'Power No. 14 · schedule strength No. 25 · expected finish 7.8-2.2 the rest of the way', date: 'Through Oct. 11' },
      ],
      glossary: [['RPI', 'Rating Percentage Index: 25% your winning percentage, 50% your opponents\', 25% your opponents\' opponents\'. The selection committee uses it for NCAA Tournament bids.'], ['Massey', 'Computer rating that accounts for set and point margins and schedule.'], ['Hitting percentage', '(Kills − errors) ÷ attempts. Above .300 is excellent.']],
    },
    honors: {
      'Caroline Kerr': ['AVCA Player of the Year watch list (Oct. 8)', '2026 Preseason All-SEC', 'Three-time All-American', '2025 First Team All-SEC', 'SEC Co-Setter of the Week (Sept. 7, 2026), her ninth career Setter of the Week'],
      'Kennedi Rogers': ['AVCA Player of the Year watch list (Oct. 8)', 'SEC Co-Offensive Player of the Week (Sept. 7, 2026)'],
      'Jalyn Stout': ['AVCA Player of the Year watch list (Oct. 8)'],
      'Chelsea Sutton': ['SEC Co-Offensive Player of the Week (Oct. 26): .419 hitting, 21 kills and 7 blocks in wins over Kentucky and Vanderbilt'],
      'Jolene Oddo': ['SEC Freshman of the Week, third time this season (latest Nov. 9; first on Sept. 7)'],
    },
    recruit: {
      'Emma Frietch': 'Prep Dig: No. 43 overall, No. 5 in Ohio (2026)',
      'Jolene Oddo': 'PrepVolleyball: No. 111 nationally (2026)',
      'Morgan Williams': 'Prep Dig: No. 82 overall, No. 4 in Virginia (2026)',
      'Anni Tang': 'International signee from Sydney, Australia (ProVolley Academy)',
    },
    departures: [
      ['Paityn Chapman', 'Transferred to Illinois'], ['Zoe Humphrey', 'Transferred to Georgia Tech'], ['Izzy Mogridge', 'Transferred to Utah'],
      ['Camdyn Stucky', 'Transferred to Kansas State'], ['Keondreya Granberry', 'Transferred to Indiana (final year)'], ['Starr Williams', 'Entered the transfer portal'], ['Cate Schnell', 'Entered the transfer portal'],
    ],
    playersToKnow: ['Kennedi Rogers', 'Caroline Kerr', 'Jalyn Stout', 'Maggie Dostic', 'Chelsea Sutton', 'Raegan Burns', 'Jolene Oddo', 'Anni Tang'],
    sources: [
      ['AVCA poll and NCAA RPI', 'NCAA.com', 'https://www.ncaa.com/rankings/volleyball-women/d1/avca-coaches'], ['Computer ratings', 'Massey Ratings', 'https://masseyratings.com/cvol/ncaa-d1/ratings'],
      ['Honors', 'utsports.com', 'https://utsports.com/news/2026/9/7/volleyball-trio-of-lady-vols-earn-sec-weekly-honors'],
      ['2026 signees', 'utsports.com', 'https://utsports.com/news/2025/11/17/volleyball-rackham-watt-announces-six-signings-in-2026-recruiting-class'],
      ['Outgoing transfers', 'UT Daily Beacon', 'https://utdailybeacon.com/206209/sports/tennessee-volleyball-2025-transfer-portal-tracker-whos-coming-in-whos-leaving-in-the-portal/'],
      ['Starting lineup (Oct. 11 vs. LSU)', '@Vol_VBall', 'https://x.com/Vol_VBall'],
    ],
  },
  soccer: {
    ratings: [
      ['United Soccer Coaches poll', 'NR', 'Poll 9 (Oct. 13). Was No. 13 on Sept. 29 and as high as No. 8.', 'https://unitedsoccercoaches.org/rankings/college-rankings/ncaa-di-women/'],
      ['NCAA RPI', 'No. 47', 'Through games of Oct. 18 (was No. 43) · record 6-4-4', 'https://www.ncaa.com/rankings/soccer-women/d1/ncaa-womens-soccer-rpi'],
      ['Massey Ratings', 'No. 27', 'Power No. 22 · offense No. 38 · defense No. 17 · schedule strength No. 16', 'https://masseyratings.com/csocw/ncaa-d1/ratings'],
      ['United Soccer Coaches preseason', 'No. 24', 'August 4, 2026', 'https://unitedsoccercoaches.org/rankings/college-rankings/ncaa-di-women/'],
      ['TopDrawerSoccer newcomer class', 'No. 5', 'Incoming class ranking', 'https://www.topdrawersoccer.com/college-soccer/college-soccer-details/women/tennessee/clgid-282'],
    ],
    advanced: {
      intro: 'RPI decides NCAA Tournament at-large bids; Massey adds a goal-margin computer rating split into offense and defense.',
      teams: [
        { src: 'NCAA RPI', url: 'https://www.ncaa.com/rankings/soccer-women/d1/ncaa-womens-soccer-rpi', rank: 47, rating: '6-4-4', extra: 'Down from No. 43 the week before', date: 'Through Oct. 18' },
        { src: 'Massey Ratings', url: 'https://masseyratings.com/csocw/ncaa-d1/ratings', rank: 27, rating: '8.38', off: ['5.12', 38], def: ['3.96', 17], extra: 'Power No. 22 · schedule strength No. 16', date: 'Through Oct. 11' },
      ],
      glossary: [['RPI', '25% your winning percentage, 50% opponents\', 25% opponents\' opponents\'. Ties count as half a win.'], ['Massey offense / defense', 'Projected goals scored / prevented against an average opponent.']],
    },
    honors: {
      'Cayden Norris': ['TopDrawerSoccer Preseason Top 100: No. 74', '2026 SEC Preseason Watchlist', 'Tied the program record with 13 clean sheets in 2025'],
      'Kylee Simmons': ['2026 SEC Preseason Watchlist', '2023 First Team All-SEC (at Missouri)'],
      'Ines Derrien': ['2026 SEC Preseason Watchlist'], 'Dakota Brown': ['2026 SEC Preseason Watchlist'], "Shae O'Rourke": ['2026 SEC Preseason Watchlist'],
      'Ayva Jordan': ['TopDrawerSoccer Preseason Freshman Best XI'],
    },
    recruit: { 'Ayva Jordan': 'TopDrawerSoccer: No. 6 in the 2026 freshman class' },
    playersToKnow: ['Kylee Simmons', 'Ines Derrien', 'Cayden Norris', "Shae O'Rourke", 'Taylor Cheatham', 'Devin Davis', 'Milee Zych', 'Nyla Blue'],
    sources: [
      ['Poll', 'United Soccer Coaches', 'https://unitedsoccercoaches.org/rankings/college-rankings/ncaa-di-women/'], ['NCAA RPI', 'NCAA.com', 'https://www.ncaa.com/rankings/soccer-women/d1/ncaa-womens-soccer-rpi'],
      ['Computer ratings', 'Massey Ratings', 'https://masseyratings.com/csocw/ncaa-d1/ratings'],
      ['Preseason honors', 'utsports.com', 'https://utsports.com/news/2026/8/10/five-lady-vols-named-to-2026-sec-soccer-preseason-watchlist'],
      ['TopDrawerSoccer preseason recognition', 'utsports.com', 'https://utsports.com/news/2026/8/12/two-lady-vols-earn-preseason-recognition-from-topdrawersoccer'],
      ['Starting XI (Oct. 9 at South Carolina)', '@Vol_Soccer', 'https://x.com/Vol_Soccer'],
    ],
  },
  baseball: {
    playersToKnow: ['Trent Grindlinger', 'Cam Appenzeller', 'Landon Mack', 'Levi Clark', 'Blaine Brown', 'Chris Ramirez', 'Wyatt Hanoian', 'Blake Grimmer'],
    ratings: [
      ['PEAR team strength (TSR)', 'No. 10', 'TSR 5.18 (8th in SEC) · projected 38-18, 15-15 SEC · expected 36.9 wins (range 27-47)', 'https://pearatings.com/cbase/d1/team-profile?team=Tennessee&season=2027'],
      ['PEAR projected PCR', 'No. 15', 'Projected end-of-season résumé rank', 'https://pearatings.com/cbase/d1/team-profile?team=Tennessee&season=2027'],
      ['Baseball America way-too-early Omaha eight', 'In', 'Projected College World Series team', 'https://www.baseballamerica.com/'],
      ['D1Baseball preseason top 25', 'Jan.', 'Released in January', 'https://d1baseball.com/'],
      ['Baseball America preseason top 25', 'Jan.', 'Released in January', 'https://www.baseballamerica.com/'],
      ['Perfect Game preseason top 25', 'Jan.', 'Released in January', 'https://www.perfectgame.org/'],
      ['2026 final ranking', 'No. 25', 'Baseball America and Perfect Game', 'https://www.baseballamerica.com/'],
    ],
    advanced: {
      intro: 'PEAR\'s college baseball model projects every game on the 2027 schedule. Its strength rating (TSR) is points better than average; PCR is a résumé ranking like the RPI.',
      teams: [
        { src: 'PEAR', url: 'https://pearatings.com/cbase/d1/team-profile?team=Tennessee&season=2027', rank: 10, rating: 'TSR 5.18', extra: 'Projected 38-18, 15-15 SEC · expected 36.9 wins · projected PCR No. 15', date: 'Preseason' },
      ],
      pearGames: [['2027-02-19', 'Northern Illinois (3)', 179, 88.9], ['2027-02-23', 'High Point', 118, 83.0], ['2027-02-26', 'vs. Cincinnati', 41, 65.9], ['2027-02-27', 'vs. Illinois', 75, 73.4], ['2027-02-28', 'vs. Georgia Tech', 4, 46.7], ['2027-03-02', 'ETSU', 107, 82.2], ['2027-03-05', 'Missouri State (3)', 67, 77.2], ['2027-03-09', 'Mississippi Valley State (2)', 305, 99.0], ['2027-03-12', 'Evansville (3)', 175, 88.6], ['2027-03-16', 'Dayton', 189, 89.7], ['2027-03-19', 'Oklahoma (3)', 12, 56.7], ['2027-03-23', 'Eastern Kentucky', 234, 92.5], ['2027-03-26', 'at Texas A&M (3)', 7, 41.4], ['2027-03-30', 'Morehead State', 200, 90.3], ['2027-04-02', 'Arkansas (3)', 9, 55.0], ['2027-04-06', 'Tennessee Tech', 224, 91.7], ['2027-04-09', 'at Texas (3)', 1, 36.6], ['2027-04-13', 'Queens', 259, 94.3], ['2027-04-16', 'at Auburn (3)', 6, 41.1], ['2027-04-20', 'Lipscomb', 184, 89.2], ['2027-04-23', 'Georgia (3)', 2, 50.7], ['2027-04-27', 'Alabama A&M', 304, 99.0], ['2027-04-30', 'at Florida (3)', 8, 41.7], ['2027-05-04', 'Eastern Kentucky', 234, 92.5], ['2027-05-07', 'Mississippi State (3)', 5, 53.1], ['2027-05-11', 'Bellarmine', 260, 94.5], ['2027-05-14', 'at Alabama (3)', 20, 48.6], ['2027-05-18', 'Belmont', 187, 89.7], ['2027-05-20', 'Vanderbilt (3)', 17, 60.3]],
      glossary: [['TSR', 'PEAR team strength rating: runs better than an average D-I team.'], ['PCR', 'PEAR\'s résumé ranking, similar to the RPI the NCAA uses for selection.'], ['Win chance', 'PEAR\'s probability that Tennessee wins each game (per game in a series).']],
    },
    honors: {
      'Levi Clark': ['2026 Preseason Second Team All-SEC', '2025 Perfect Game Freshman All-American (first team)', '2025 SEC Co-Freshman of the Week'],
      'Blaine Brown': ['2026 Baseball America Preseason All-American (second team)', '2026 John Olerud Two-Way Player of the Year watch list', '2025 First Team All-American Conference (Rice)'],
    },
    draft: {
      'Trent Grindlinger': { level: 'High', note: '2027 MLB Draft top 100: No. 14 overall (Oliver Boctor, Sept. 2026)', src: 'https://medium.com/@oliver.mitsuo/2027-mlb-draft-top-100-prospects-dfbd07a91f4e' },
      'Blaine Brown': { level: 'Watch', note: '2027 MLB Draft top 100: No. 87 overall (Oliver Boctor, Sept. 2026)', src: 'https://medium.com/@oliver.mitsuo/2027-mlb-draft-top-100-prospects-dfbd07a91f4e' },
      'Landon Mack': { level: 'Medium', note: '2027 MLB Draft top 100: No. 65 overall (Oliver Boctor, Sept. 2026)', src: 'https://medium.com/@oliver.mitsuo/2027-mlb-draft-top-100-prospects-dfbd07a91f4e' },
      'Chris Ramirez': { level: 'Watch', note: '2027 MLB Draft top 100: No. 74 overall (Oliver Boctor, Sept. 2026)', src: 'https://medium.com/@oliver.mitsuo/2027-mlb-draft-top-100-prospects-dfbd07a91f4e' },
      'Wyatt Hanoian': { level: 'Watch', note: '2027 MLB Draft top 100: No. 83 overall (Oliver Boctor, Sept. 2026)', src: 'https://medium.com/@oliver.mitsuo/2027-mlb-draft-top-100-prospects-dfbd07a91f4e' },
    },
    draftNote: 'Five current Vols are in Oliver Boctor\'s 2027 MLB Draft top 100 (Sept. 2026), plus four Tennessee commits: Dylan Seward (No. 4), Max Hemenway (No. 36), Leo Nockley (No. 76) and Sushi Wilson (No. 82).',
    departures: [
      ['Manny Marin', 'Transferred to Arkansas'], ['Brayden Krenzel', 'Transferred to Arkansas'], ['Jay Abernathy', 'Transferred to Oklahoma'], ['Ethan Moore', 'Transferred to Missouri'],
      ['Ariel Antigua', 'Transferred to Arizona'], ['Evan Hankins', 'Transferred to Virginia Tech'], ['Cash Williams', 'Transferred to West Virginia'], ['Taylor Tracey', 'Transferred to TCU'],
      ['Nic Abraham', 'Transferred to Virginia Tech'], ['Nate Eisfelder', 'Transferred to Indiana'], ['Chris Newstrom', 'Transferred to UC Santa Barbara'], ['Hunter High', 'Transferred to Jacksonville State'],
      ['Hutson Chance', 'Transferred to Jacksonville State'], ['Finley Bates', 'Entered the transfer portal'], ['Ari Bethea', 'Entered the transfer portal'], ['Sawyer Deering', 'Entered the transfer portal'],
      ['Jax Bishop', 'Entered the transfer portal'], ['DJ McDowel', 'Entered the transfer portal'],
    ],
    sources: [
      ['Team ratings and game projections', 'PEAR Ratings', 'https://pearatings.com/cbase/d1/team-profile?team=Tennessee&season=2027'],
      ['2027 MLB Draft top 100 (Sept. 2026)', 'Oliver Boctor', 'https://medium.com/@oliver.mitsuo/2027-mlb-draft-top-100-prospects-dfbd07a91f4e'],
      ['Outgoing transfers', 'Rocky Top Insider', 'https://www.rockytopinsider.com/2026/07/03/where-tennessee-baseball-outgoing-transfers-have-committed/'],
      ['Honors', 'utsports.com', 'https://utsports.com/sports/baseball/roster/levi-clark/22636'],
    ],
  },
  softball: {
    ratings: [
      ['PEAR team strength (TSR)', 'No. 3', 'TSR 8.50 (3rd in SEC) · projected PCR No. 7', 'https://pearatings.com/csoft/d1/team-profile?team=Tennessee&season=2027'],
      ['The Oklahoman way-too-early 2027 Super 16', 'No. 4', 'Offseason ranking', 'https://www.oklahoman.com/sports/'],
      ['2026 final ranking', 'No. 4', 'NFCA/USA Today, ESPN/USA Softball, D1Softball and Softball America', 'https://nfca.org/'],
      ['On3 2028 recruiting class', 'No. 2', 'On3 team ranking (Sept. 22 update) · five commits, two five-stars', 'https://www.on3.com/college/tennessee-volunteers/softball/2028/industry-comparison-commits/'],
      ['On3 2027 recruiting class', 'No. 25', 'Six commits led by five-star pitcher Kaylee Hodges (No. 2 nationally)', 'https://www.on3.com/college/tennessee-volunteers/softball/2027/industry-comparison-commits/'],
      ['D1Softball / NFCA / Softball America preseason', 'Jan.', 'Released in January', 'https://d1softball.com/'],
    ],
    advanced: {
      intro: 'PEAR\'s softball model rates every D-I team and projects every game on Tennessee\'s 2027 schedule. Numbers refresh daily from the PEAR API.',
      teams: [
        { src: 'PEAR', url: 'https://pearatings.com/csoft/d1/team-profile?team=Tennessee&season=2027', rank: 3, rating: 'TSR 8.50', extra: 'Projected PCR No. 7 · SEC games so far posted: 26', date: 'Preseason' },
      ],
      pearGames: [['2027-02-12', 'vs. Nebraska', 8, 56.0], ['2027-03-12', 'at Texas A&M (3)', 10, 52.3], ['2027-03-19', 'Texas (3)', 1, 51.4], ['2027-03-25', 'at LSU (3)', 13, 55.4], ['2027-04-03', 'Oklahoma (3)', 2, 52.8], ['2027-04-09', 'at Auburn (3)', 30, 71.6], ['2027-04-23', 'Georgia (3)', 14, 69.2], ['2027-04-30', 'at Arkansas (3)', 5, 44.0], ['2027-05-06', 'Missouri (3)', 27, 79.8]],
      glossary: [['TSR', 'PEAR team strength rating: runs better than an average D-I team.'], ['PCR', 'PEAR\'s résumé ranking, similar to the RPI.']],
    },
    honors: {
      'Sage Mardjetko': ['2026 First Team All-SEC: SEC-best 0.96 ERA, 12-2, career-first no-hitter (Feb. 22 vs. Southern Illinois)'],
      'Alannah Leach': ['2026 First Team All-SEC: team-high 12 home runs, .330 average'],
      'Sophia Knight': ['SEC Player of the Week (Feb. 23, 2026)'],
    },
    recruit: {
      'Avary Stockwell': 'On3: 4-star, 97 rating, No. 16 nationally (2026)', 'Bailee Shelton': 'On3: 4-star, 97 rating, No. 24 nationally (2026)',
      'Halle Bailey': 'On3: 4-star, 96 rating, No. 26 nationally (2026)', 'Maggie Krause': 'On3: 4-star, 93 rating, No. 77 nationally (2026)',
    },
    departures: [
      ['Karlyn Pickens', 'Out of eligibility · 2026 First Team All-SEC'], ['Ella Dodge', 'Entered the transfer portal (starting third baseman: .275, 11 HR)'],
      ['Kailey Plumlee', 'Transferred to Alabama'], ['Saviya Morgan', 'Entered the transfer portal'],
    ],
    sources: [
      ['Team ratings and series projections', 'PEAR Ratings', 'https://pearatings.com/csoft/d1/team-profile?team=Tennessee&season=2027'],
      ['Recruiting classes', 'On3', 'https://www.on3.com/college/tennessee-volunteers/softball/2028/industry-comparison-commits/'],
      ['2026 All-SEC', 'utsports.com', 'https://utsports.com/news/2026/5/8/softball-three-lady-vols-named-first-team-all-sec'],
      ['Outgoing transfers', 'WATE', 'https://www.wate.com/sports/orange-and-white-nation/a-third-lady-vol-softball-player-enters-transfer-portal/amp/'],
    ],
  },
};
