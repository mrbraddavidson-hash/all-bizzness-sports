export interface GrindGearItem {
  date: string;
  topic: string;
  host: 'Yog' | 'Tony "The Bone"' | 'Yog & The Bone';
  summary: string;
  youtubeId: string;
  actionLabel?: string;
  actionUrl?: string;
}

export interface QuoteCabinetItem {
  speaker: string;
  date: string;
  quote: string;
  context: string;
  youtubeId: string;
}

export interface DadJokeItem {
  date: string;
  title: string;
  rating: number;
  maxRating: number;
  note: string;
  youtubeId: string;
}

export interface HostProfile {
  name: string;
  moniker: string;
  role: string;
  bio: string;
  avif: string;
  webp: string;
  signature: string;
}

export interface SponsorProfile {
  name: string;
  tagline: string;
  url?: string;
  category: string;
}

export interface LocalPartner {
  name: string;
  area: 'Tweed' | 'Hastings' | 'Quinte' | 'Frankford' | 'Trenton' | 'Centre Hastings';
  league: string;
  logo: string;
  url?: string;
}

export const SHOW_LINKS = {
  website: 'https://allbizznesssports.com/',
  youtube: 'https://www.youtube.com/@AllBizznessSports',
  spotify: 'https://open.spotify.com/show/07GLkCZPgQ6n4Tns7TF5y0',
  applePodcasts: 'https://podcasts.apple.com/ca/podcast/all-bizzness-sports/id6829491829',
  instagram: 'https://www.instagram.com/allbizznesssports',
  facebook: 'https://www.facebook.com/profile.php?id=61593014556797',
  facebookReels: 'https://www.facebook.com/profile.php?id=61593014556797&sk=reels_tab',
  developer: 'https://davidsondigitaldesign.com/?utm_source=allbizznesssports&utm_medium=referral'
} as const;

export const GRIND_MY_GEARS: GrindGearItem[] = [
  {
    date: '2026-12-06',
    topic: 'Morgan Rielly & Blue-Line Accountability',
    host: 'Yog & The Bone',
    summary:
      'Breaking down defensive-zone reads, veteran expectations in Toronto, and why effort shifts matter every single night in the Atlantic Division.',
    youtubeId: 'EvNSHdw5cJA'
  },
  {
    date: '2026-11-15',
    topic: 'William Nylander’s Five-on-Five Play',
    host: 'Yog',
    summary:
      'Highlight-reel skill is great, but Yog calls out five-on-five compete level and tracking back when the game gets heavy.',
    youtubeId: 'dX-eLGuJptk'
  },
  {
    date: '2026-10-31',
    topic: 'Give Don Cherry the Order of Canada',
    host: 'Yog & The Bone',
    summary:
      'The spark behind the “December Don” push—honoring decades of grassroots Canadian hockey advocacy, veterans support, and Saturday night culture.',
    youtubeId: 'v2T5ZdTpyjo',
    actionLabel: 'Nominate Don ↗',
    actionUrl: 'https://www.gg.ca/en/honours/canadian-honours/order-canada/nominate-someone'
  },
  {
    date: '2026-10-25',
    topic: 'Paying for Four Streaming Apps Just to Watch Hockey',
    host: 'Yog & The Bone',
    summary:
      'Blackouts, split rights, and stacked monthly subscriptions are pricing out everyday fans who just want to watch Saturday night hockey.',
    youtubeId: '6xNdF2W9-V8'
  }
];

export const QUOTE_CABINET: QuoteCabinetItem[] = [
  {
    speaker: 'Brian “Willie Wong” Williamson',
    date: '2026-11-29',
    quote: 'Tradition isn’t something you hang on a wall—it’s what shows up at the rink and passes the torch to the next kid.',
    context: 'Featured during the Joe Gould arm-wrestling & Tweed Oil Kings broadcast.',
    youtubeId: 'Vaj8omPF_h0'
  },
  {
    speaker: 'Mattie (Holler Throwback)',
    date: '2026-11-22',
    quote: 'You don’t need a packed press box to play honest hockey—just a loud barn and teammates who have your back.',
    context: 'Pulled from the Quote Cabinet alongside Tweed Oil Kings leaders Matt Palmateer & Jacob Bratney.',
    youtubeId: 't8uH77yPJwE'
  },
  {
    speaker: 'Doug “Slaughter” Knowles',
    date: '2026-11-15',
    quote: 'Classic firewood wisdom from the holler—hard work stays warm twice.',
    context: 'Shared to wrap the John Semark minor hockey & Centre Hastings Grizzlies broadcast.',
    youtubeId: 'dX-eLGuJptk'
  }
];

export const DAD_JOKE_DESK: DadJokeItem[] = [
  {
    date: '2026-12-06',
    title: 'The “Broom, Broom!” Closer',
    rating: 9,
    maxRating: 10,
    note: 'Clean delivery to cap off the December Don & Movember Finale broadcast.',
    youtubeId: 'EvNSHdw5cJA'
  },
  {
    date: '2026-11-22',
    title: 'The Ghost-Hunter Classic',
    rating: 9,
    maxRating: 10,
    note: 'Earned a rare 9/10 room rating right at the holler table with the Oil Kings brass.',
    youtubeId: 't8uH77yPJwE'
  },
  {
    date: '2026-11-29',
    title: 'The Def Leppard Pun',
    rating: 7,
    maxRating: 10,
    note: 'Solid rock-and-roll groan score to close out the Joe Gould broadcast.',
    youtubeId: 'Vaj8omPF_h0'
  }
];

export const HOSTS: HostProfile[] = [
  {
    name: 'Yog',
    moniker: 'Co-Host · Studio in the Holler',
    role: 'Fast Takes & Rinkside Pulse',
    bio: 'Fast takes, big energy, and never short on a point of view—bringing small-town rink culture, Grind My Gears fire, and Quote Cabinet classics every week from Tweed.',
    avif: '/assets/hosts/yog-upper-body.avif',
    webp: '/assets/hosts/yog-upper-body.webp',
    signature: '“If you don’t play a sport, be one.”'
  },
  {
    name: 'Tony “The Bone”',
    moniker: 'Co-Host · Studio in the Holler',
    role: 'Game-Day Instincts & Overtime Reads',
    bio: 'Game-day instincts, sharp reads, and a take ready for overtime—spotlighting local athletes, coaches, volunteers, and big-league storylines across Hastings and Quinte.',
    avif: '/assets/hosts/the-bone-upper-body.avif',
    webp: '/assets/hosts/the-bone-upper-body.webp',
    signature: '“Local talk. Big games.”'
  }
];

export const SPONSORS: SponsorProfile[] = [
  {
    name: 'Davidson Digital Design',
    tagline: 'Web design, digital production & studio support (Brad Davidson)',
    url: 'https://davidsondigitaldesign.com/?utm_source=allbizznesssports&utm_medium=referral',
    category: 'Presenting Digital Partner'
  },
  {
    name: 'Culligan Water',
    tagline: 'Keeping the holler studio hydrated week after week',
    category: 'Official Hydration Partner'
  },
  {
    name: 'AA Design',
    tagline: 'Creative & print support for local sports and community gear',
    category: 'Show Partner'
  },
  {
    name: 'Mr. Gutter',
    tagline: 'Founded by Lakefield Chiefs player & local entrepreneur Cole Trudeau',
    category: 'Community Sponsor'
  }
];

export const FRIENDS_OF_THE_SHOW: LocalPartner[] = [
  {
    name: 'Tweed Oil Kings',
    area: 'Tweed',
    league: 'EOSHL / OSHL Senior A',
    logo: '/assets/local-logos/tweed-oil-kings-thumb.webp'
  },
  {
    name: 'Tweed Hawks',
    area: 'Tweed',
    league: 'OMHA Minor Hockey',
    logo: '/assets/local-logos/tweed-hawks-optimized-thumb.webp'
  },
  {
    name: 'Frankford Huskies',
    area: 'Frankford',
    league: 'PJHL Tod Division',
    logo: '/assets/local-logos/frankford-huskies-optimized-thumb.webp'
  },
  {
    name: 'Trenton Golden Hawks',
    area: 'Trenton',
    league: 'OJHL Junior A',
    logo: '/assets/local-logos/trenton-golden-hawks-optimized-thumb.webp'
  },
  {
    name: 'Centre Hastings Grizzlies',
    area: 'Centre Hastings',
    league: 'OMHA Minor Hockey',
    logo: '/assets/local-logos/centre-hastings-grizzlies-optimized-thumb.webp'
  },
  {
    name: 'Land O’Lakes Curling Club',
    area: 'Tweed',
    league: 'Community Curling',
    logo: '/assets/local-logos/land-o-lakes-curling-optimized-thumb.webp'
  },
  {
    name: 'Loyalist Lancers',
    area: 'Quinte',
    league: 'OCAA Varsity Athletics',
    logo: '/assets/local-logos/loyalist-lancers-optimized-thumb.webp'
  },
  {
    name: 'Fishing Friendzy Foundation',
    area: 'Quinte',
    league: 'Youth Fishing League (YFL)',
    logo: '/assets/local-logos/youth-fishing-league.jpg',
    url: 'https://www.fishingfriendzy.com/?utm_source=allbizznesssports&utm_medium=referral'
  },
  {
    name: 'Iron Hive Fitness',
    area: 'Centre Hastings',
    league: 'Strength & Conditioning · Madoc',
    logo: '/assets/local-logos/iron-hive-fitness.jpg',
    url: 'https://www.ironhivefitness.com/?utm_source=allbizznesssports&utm_medium=referral'
  },
  {
    name: 'Arm Fight Club',
    area: 'Quinte',
    league: 'Competitive Arm Wrestling',
    logo: '/assets/local-logos/arm-fight-club.jpg',
    url: 'https://armfightclub.com/?utm_source=allbizznesssports&utm_medium=referral'
  },
  {
    name: 'Belleville Armwrestling Club',
    area: 'Quinte',
    league: 'Est. 1995 · Competitive Arm Wrestling',
    logo: '/assets/local-logos/belleville-armwrestling-club.jpg'
  },
  {
    name: 'Pinnacle Boxing',
    area: 'Hastings',
    league: 'Amateur & Competitive Boxing',
    logo: '/assets/local-logos/pinnacle-boxing-thumb.webp'
  },
  {
    name: 'Tweed & District Figure Skating',
    area: 'Tweed',
    league: 'Skate Canada Club',
    logo: '/assets/local-logos/tweed-figure-skating-optimized-thumb.webp'
  },
  {
    name: 'Ontario Minor Hockey (OMHA)',
    area: 'Hastings',
    league: 'Grassroots Minor Hockey',
    logo: '/assets/local-logos/omha-optimized-thumb.webp'
  },
  {
    name: 'Fleming Phoenix',
    area: 'Quinte',
    league: 'OCAA Varsity Athletics',
    logo: '/assets/local-logos/fleming-phoenix-optimized-thumb.webp'
  }
];

export const COVERAGE_AREAS = [
  'All',
  'Tweed',
  'Hastings',
  'Quinte',
  'Frankford',
  'Trenton',
  'Centre Hastings'
] as const;
