export interface BroadcastEpisode {
  /** Strictly YYYY-MM-DD broadcast date (primary archive index — no fake episode numbers) */
  date: string;
  /** Human-readable broadcast date */
  displayDate: string;
  /** Real YouTube video ID from @AllBizznessSports */
  youtubeId: string;
  /** Actual broadcast runtime (MM:SS) */
  runtime: string;
  /** Headline derived from actual broadcast topics */
  headline: string;
  /** Featured guest(s) or broadcast focus */
  guest: string | null;
  /** Broadcast summary */
  summary: string;
  /** Key topic tags for quick filtering */
  tags: string[];
}

export const BROADCAST_EPISODES: BroadcastEpisode[] = [
  {
    date: '2026-12-13',
    displayDate: 'December 13, 2026',
    youtubeId: '_XOvisy83mY',
    runtime: '33:43',
    headline: 'Harold & Karen Bailey: 37 Years of Madoc House League, Oil Kings 7–4 Win & World Juniors',
    guest: 'Harold & Karen Bailey',
    summary:
      'Madoc community pillars Harold and Karen Bailey join Yog and Tony "The Bone" to celebrate 37 years of the Bruce Lee House League—keeping youth hockey affordable at $70 for 17 weeks and outfitting ~35 kids a year with donated gear. Plus the Tweed Oil Kings’ 7–4 win over the County Royals, Scottie Barnes’ 54-point Raptors night, Leafs/Sens/Habs recaps, Team Canada World Juniors talk, classic Madoc fastball legends, Karen’s Grind My Gears on the Madoc four-way stop, and Harold’s 9/10 dad joke.',
    tags: ['Madoc', 'Tweed Oil Kings', 'World Juniors', 'NHL', 'Community']
  },
  {
    date: '2026-12-06',
    displayDate: 'December 6, 2026',
    youtubeId: 'EvNSHdw5cJA',
    runtime: '22:57',
    headline: "Santa's Showdown Recap, December Don & Movember Finale",
    guest: null,
    summary:
      "Yog and Tony \"The Bone\" roll into December from the holler covering the Santa's Showdown arm-wrestling tournament at Trudeau's Park, the Tweed Oil Kings' Friday night home clash against the County Royals, and Cole Trudeau of Mr. Gutter. The guys launch their \"December Don\" campaign for Don Cherry to receive the Order of Canada, vent on Grind My Gears about Morgan Rielly, debate the MLB lockout, crown Movember winner Brock, and close with a 9/10 \"Broom, broom!\" dad joke.",
    tags: ['Tweed Oil Kings', 'Arm Wrestling', 'NHL', 'MLB', 'Grind My Gears']
  },
  {
    date: '2026-11-29',
    displayDate: 'November 29, 2026',
    youtubeId: 'Vaj8omPF_h0',
    runtime: '29:59',
    headline: 'Joe Gould on Arm-Wrestling Dynasties & Tweed Oil Kings vs. Durham',
    guest: 'Joe Gould',
    summary:
      "Competitive arm wrestler, promoter, and business owner Joe Gould joins the holler table to break down his family's arm-wrestling dynasty, coaching at the Belleville Arm Wrestling Club, and previewing the Santa's Showdown food drive at Trudeau's Park. The hosts preview Tweed Oil Kings vs. Durham Hawks, share a local organ-donation story, and wrap with Willie Wong's quote on tradition and a 7/10 Def Leppard dad joke.",
    tags: ['Arm Wrestling', 'Tweed Oil Kings', 'Quote Cabinet', 'Dad Joke']
  },
  {
    date: '2026-11-22',
    displayDate: 'November 22, 2026',
    youtubeId: 't8uH77yPJwE',
    runtime: '35:46',
    headline: 'Tweed Oil Kings Brass: Senior A Hockey & Honoring Johnny D',
    guest: 'Matt Palmateer & Jacob Bratney',
    summary:
      'Tweed Oil Kings Captain Matt Palmateer and Jacob Bratney join Yog and The Bone for a deep dive into Senior A hockey in Tweed—recapping a 6–5 road battle, honoring former owner Johnny Desjardins (Johnny D), welcoming new owner Natalie, and announcing a ceremony for legendary equipment manager Rut. Closes with a quote-cabinet throwback to Mattie and a rare 9/10 ghost-hunter dad joke.',
    tags: ['Tweed Oil Kings', 'OSHL', 'Quote Cabinet', 'Dad Joke']
  },
  {
    date: '2026-11-15',
    displayDate: 'November 15, 2026',
    youtubeId: 'dX-eLGuJptk',
    runtime: '29:23',
    headline: 'John Semark on Centre Hastings Grizzlies & Oil Kings 12–6 Barnburner',
    guest: 'John Semark',
    summary:
      "Local minor hockey coach and entrepreneur John Semark talks Centre Hastings Grizzlies U11 Rep, youth development, and bench culture. Plus a physical 12–6 Tweed Oil Kings win, Patrina Brooks' double podium at the Ottawa Open, MLB Closer of the Year Louis Varland, Jeremy Martin's Movember lunge fundraiser, a Grind My Gears take on William Nylander, and a Doug \"Slaughter\" Knowles firewood classic.",
    tags: ['OMHA', 'Tweed Oil Kings', 'NHL', 'Grind My Gears']
  },
  {
    date: '2026-11-08',
    displayDate: 'November 8, 2026',
    youtubeId: 'YARi0N5CSnY',
    runtime: '31:38',
    headline: 'Remembrance Day Special with Brock Kirby: Local Veterans & History',
    guest: 'Brock Kirby',
    summary:
      "In a special Remembrance Day broadcast, local historian and Centre Hastings Community Development Officer Brock Kirby shares the remarkable WWII story of his great-uncle, Sergeant Pilot Michael Joseph \"Stork\" Kirby. Plus week-one Movember check-ins for men's mental health and local cenotaph reminders.",
    tags: ['Community', 'Centre Hastings', 'Movember']
  },
  {
    date: '2026-10-31',
    displayDate: 'October 31, 2026',
    youtubeId: 'v2T5ZdTpyjo',
    runtime: '19:34',
    headline: 'Cash Nelson on Quinte Red Devils, Spotify Launch & Bring Back the Bulls',
    guest: 'Cash Nelson',
    summary:
      "Yog and The Bone mark the show's Spotify launch and 180,000 social views in 28 days, talk about bringing back the Belleville Bulls, and welcome Cash Nelson to discuss his season with the Quinte Red Devils, an OMHA championship, and the Frankford Flyers. Closes with a Grind My Gears case for Don Cherry to receive the Order of Canada.",
    tags: ['Quinte', 'OMHA', 'Frankford', 'Grind My Gears']
  },
  {
    date: '2026-10-25',
    displayDate: 'October 25, 2026',
    youtubeId: '6xNdF2W9-V8',
    runtime: '26:37',
    headline: 'Jordan & Brody on Tweed Senior A Hockey & Streaming Costs Rant',
    guest: 'Jordan & Brody',
    summary:
      'Tweed hockey players Jordan and Brody talk Senior A hockey and a 6–2 win over Westport. Shout-outs to Ashley Wepchop (Toronto Waterfront Marathon), Patrina Brooks and Megan Palmateer, Ben Danforth with the Marlies, Leafs and Oilers talk, and a Grind My Gears rant on the cost of watching hockey across multiple streaming subscriptions.',
    tags: ['Tweed Oil Kings', 'NHL', 'Grind My Gears']
  },
  {
    date: '2026-10-18',
    displayDate: 'October 18, 2026',
    youtubeId: 'TRRh1joz2Lo',
    runtime: '20:30',
    headline: 'World Champion Arm Wrestler Patrina Brooks from Ivanhoe',
    guest: 'Patrina Brooks',
    summary:
      'World champion arm wrestler Patrina Brooks joins the holler to talk 19 years of competition, provincial, national, North American, and world titles, the Ottawa Open, and her new youth Jiu-Jitsu program. Plus local hockey updates and Ben Danforth with the Toronto Marlies.',
    tags: ['Arm Wrestling', 'Community', 'Local Hockey']
  },
  {
    date: '2026-10-11',
    displayDate: 'October 11, 2026',
    youtubeId: 'ruVzx2kI6wQ',
    runtime: '18:21',
    headline: 'New Show Theme Premiere, Jake Whan & Oil Kings 13–2 Rout',
    guest: 'Jake Whan',
    summary:
      'The official All Bizzness Sports theme song premieres! Jake Whan stops by to talk community giving, Warkworth Musicfest, and Razer’s Edge. Plus the Tweed Oil Kings’ 13–2 win over Norwood, Canadian NHL results, and Thanksgiving holler banter.',
    tags: ['Tweed Oil Kings', 'NHL', 'Community']
  },
  {
    date: '2026-10-04',
    displayDate: 'October 4, 2026',
    youtubeId: 'UZu1oF7x25o',
    runtime: '14:46',
    headline: 'Trenton Golden Hawks, Open Hockey Borders & Fall Sports Mix',
    guest: null,
    summary:
      "Yog and The Bone run through local shout-outs, Sterling Pop's first point with the Trenton Golden Hawks, NHL/NFL/CFL storylines, and how open hockey borders impact small-town Ontario teams.",
    tags: ['Trenton', 'PJHL', 'NHL']
  },
  {
    date: '2026-09-27',
    displayDate: 'September 27, 2026',
    youtubeId: 'o-tNYp8d93w',
    runtime: '20:53',
    headline: 'Local Diamonds, Rinks & Larry Charlton Field Fundraiser',
    guest: null,
    summary:
      'Covering local ball, hockey, and football across Hastings County—shouting out Jessa Brooke, Sterling Pop with the Trenton Golden Hawks, the Ivanhoe and Larry Charlton Field fundraiser, and the volunteers who keep small-town rinks and diamonds running.',
    tags: ['Trenton', 'Tweed', 'Community']
  },
  {
    date: '2026-09-22',
    displayDate: 'September 22, 2026',
    youtubeId: 'v0zd7E2XJl4',
    runtime: '16:49',
    headline: 'Sarah Mason on Bodybuilding Prep, Terry Fox Tribute & Leafs Talk',
    guest: 'Sarah Mason',
    summary:
      'Sarah Mason joins Yog and The Bone to break down competition prep, peak week, posing, nutrition, and recovery ahead of her bodybuilding debut. Plus a Terry Fox tribute, local winter-coat drive, and Maple Leafs talk.',
    tags: ['Local Athletes', 'NHL', 'Community']
  },
  {
    date: '2026-09-13',
    displayDate: 'September 13, 2026',
    youtubeId: 'LVz9i_k4wsU',
    runtime: '16:42',
    headline: 'Pinnacle Boxing’s Hunter Derry, Madoc Fair & Grind My Gears',
    guest: 'Hunter Derry',
    summary:
      'Hunter Derry from Pinnacle Boxing talks starting boxing at 14, sparring, fight recovery, his 9–8 record, tournament medals, and pro ambitions. Plus Madoc Fair shout-outs, local golf, and Grind My Gears.',
    tags: ['Boxing', 'Madoc', 'Grind My Gears']
  },
  {
    date: '2026-09-06',
    displayDate: 'September 6, 2026',
    youtubeId: '8ErK-DGdq-8',
    runtime: '14:47',
    headline: 'On Location at the 40th Family Feud Ball Tournament',
    guest: 'Alex Douglas & Ned',
    summary:
      "Remote broadcast from the 40th Family Feud ball tournament with starting pitcher Alex Douglas and Ned discussing local fastball heritage, community atmosphere, a tribute to Ray Twitty, plus Grind My Gears and the Quote Cabinet.",
    tags: ['Fastball', 'Community', 'Quote Cabinet']
  },
  {
    date: '2026-08-30',
    displayDate: 'August 30, 2026',
    youtubeId: 'hlh6J_nzWCw',
    runtime: '27:58',
    headline: 'Mo Gutting on the Central Hastings Ball League Rebuild',
    guest: 'Mo Gutting',
    summary:
      'Mo Gutting joins Yog and The Bone for a deep conversation on the Central Hastings Ball League—its history, rebuild, volunteer network, and family ball traditions across Tweed, Springbrook, and Eldorado.',
    tags: ['Fastball', 'Centre Hastings', 'Tweed']
  },
  {
    date: '2026-08-23',
    displayDate: 'August 23, 2026',
    youtubeId: 'doeH-lHDxOw',
    runtime: '16:50',
    headline: 'Flinton Pitcher Carter Reavy & South Hastings Baseball',
    guest: 'Carter Reavy',
    summary:
      'Young Flinton pitcher Carter Reavy joins for the show’s first featured interview—talking Springbrook Royals, the road to a Canadian tournament in Surrey, South Hastings Baseball League, and Ivanhoe slow-pitch.',
    tags: ['Baseball', 'Local Athletes', 'Hastings']
  },
  {
    date: '2026-08-16',
    displayDate: 'August 16, 2026',
    youtubeId: 'xHrZLDKhEMI',
    runtime: '14:31',
    headline: 'U11 Provincial Baseball & Defining the Local Sports Orbit',
    guest: null,
    summary:
      'Yog and The Bone recap a tight U11 provincial baseball game, answer listener questions on covering every level of grassroots sport, and spotlight the volunteers and community pillars keeping local ball alive.',
    tags: ['Baseball', 'Community', 'Hastings']
  },
  {
    date: '2026-08-09',
    displayDate: 'August 9, 2026',
    youtubeId: 'Fwwbl65Fmgc',
    runtime: '15:42',
    headline: 'Broadcast Debut: Local-First Sports from the Holler',
    guest: null,
    summary:
      'The inaugural broadcast introducing All Bizzness Sports and the mission of Yog and The Bone: shining a spotlight on baseball, hockey, arm wrestling, community teams, volunteers, and grassroots athletes across Tweed, Hastings, and Quinte.',
    tags: ['Tweed', 'Hastings', 'Quinte']
  }
];

export const LATEST_EPISODE = BROADCAST_EPISODES[0];
