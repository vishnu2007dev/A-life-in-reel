import type {
  ChapterMeta,
  FilmStat,
  IndustryPhoto,
  NewspaperArticle,
  TravelLocation,
  PRFilm,
  ShootingFilm,
  Publication,
  DubbingFilm,
} from "@/types";

/* ─── Chapters Metadata ───────────────────────────────────────────────────── */
export const CHAPTERS: ChapterMeta[] = [
  { id: "chapter-01", number: "01", title: "The Boy Who Loved Movies",      mood: "Cinematic Nostalgia" },
  { id: "chapter-02", number: "02", title: "The Secret Writer",             mood: "Intimate Mystery"    },
  { id: "chapter-03", number: "03", title: "The Choice",                    mood: "Pivotal Decision"    },
  { id: "chapter-04", number: "04", title: "The Apprentice",                mood: "Craft & Learning"    },
  { id: "chapter-05", number: "05", title: "The Cameraman",                 mood: "World Explorer"      },
  { id: "chapter-06", number: "06", title: "The Journalist",                mood: "Newsroom Energy"     },
  { id: "chapter-pr",  number: "PR",  title: "The Man Behind 200 Films",   mood: "Press & Prestige"    },
  { id: "chapter-dub", number: "DUB", title: "The Film Maker",              mood: "Language & Craft"    },
  { id: "chapter-07",  number: "07",  title: "The Encyclopedia of Cinema",  mood: "Knowledge Archive"   },
  { id: "chapter-08", number: "08", title: "A Lifetime In Cinema",          mood: "Museum Exhibition"   },
  { id: "chapter-09", number: "09", title: "The President",                 mood: "Official Gravitas"   },
  { id: "chapter-10", number: "10", title: "The Critic",                    mood: "Peak Recognition"    },
  { id: "chapter-11", number: "11", title: "Legacy",                        mood: "Quiet Reverence"     },
];

/* ─── Chapter 01 — The Boy Who Loved Movies ───────────────────────────────── */
export const CH01 = {
  lines: [
    "Born 8 August, 1948.",
    "Karumuru, Andhra Pradesh.",
    "A lifelong love of cinema.",
    "Before every important exam",
    "he watched a second-show movie.",
  ],
  pullQuote: "Cinema was not an escape. It was home.",
};

/* ─── Chapter 02 — The Secret Writer ─────────────────────────────────────── */
export const CH02 = {
  penName: "Saudamini",
  penNameTelugu: "సౌదామిని",
  story: [
    "During his student years, he wrote stories and articles under a female pen name — Saudamini.",
    "The writing was so convincing, no one questioned whether the author was real.",
    "An admirer, convinced the author was a woman, once sent a Jada Kuppelu — a traditional hair ornament worn by Indian women — as a gift.",
    "The secret was kept. The writing continued.",
  ],
  jadaKuppelu: "జడ కుప్పెలు",
  caption: "A young man who found his voice — through another name.",
  era: "Circa 1960s",
};

/* ─── Chapter 03 — The Choice ─────────────────────────────────────────────── */
export const CH03 = {
  isroLabel: "ISRO",
  isroSubtext: "A secure future.\nA government career.\nCertainty.",
  cinemaLabel: "Cinema",
  cinemaSubtext: "An uncertain path.\nA burning passion.\nEverything.",
  pivot: "He chose cinema.",
  heroLine: "Some choices define everything that follows.",
};

/* ─── Chapter 04 — The Apprentice ────────────────────────────────────────── */
export const CH04 = {
  milestones: [
    { progress: 0.2,  text: "B.Sc., Hindu College, Guntur, Andhra Pradesh." },
    { progress: 0.45, text: "D.Film Tech. (Cinematography)\nInstitute of Film Technology, Adyar, Chennai." },
    { progress: 0.7,  text: "Film Appreciation Certificate\nFilm & T.V. Institute, Pune." },
    { progress: 0.9,  text: "Merit Medal — Institute of Film Technology, Adyar.\nCertificate of Appreciation, World Telugu Conference, Hyderabad 1975." },
  ],
  guruLine: "Mentor: Dr. Inturi Venkateswara Rao · Cinematography under Sri Ashok Kumar",
};

/* ─── Chapter 05 — The Cameraman ─────────────────────────────────────────── */
export const CH05 = {
  travelLocations: [
    { name: "Karumuru",     country: "India",       lat: 16.5,  lng: 80.6   },
    { name: "Chennai",      country: "India",       lat: 13.1,  lng: 80.3   },
    { name: "Singapore",    country: "Singapore",   lat: 1.35,  lng: 103.82 },
    { name: "Kuala Lumpur", country: "Malaysia",    lat: 3.14,  lng: 101.69 },
    { name: "Kathmandu",    country: "Nepal",       lat: 27.72, lng: 85.32  },
    { name: "Frankfurt",    country: "Germany",     lat: 50.11, lng: 8.68   },
    { name: "Paris",        country: "France",      lat: 48.86, lng: 2.35   },
    { name: "Amsterdam",    country: "Netherlands", lat: 52.37, lng: 4.90   },
    { name: "Brussels",     country: "Belgium",     lat: 50.85, lng: 4.35   },
    { name: "New York",     country: "USA",         lat: 40.7128, lng: -74.006 },
  ] satisfies TravelLocation[],
  shootingFilms: [
    {
      title: "Priya",
      poster: "/posters/priya.jpg",
      stars: "Rajinikanth & Sridevi",
      location: "Singapore & Malaysia",
    },
    {
      title: "Prema Pitchi",
      poster: "/posters/prema-pitchi.jpg",
      stars: "Kamalahasan & Rathi Agnihotri",
      location: "Germany · France · Belgium · Holland · New York",
    },
    {
      title: "Sahasavanthudu",
      poster: "/posters/sahasavanthudu.jpg",
      stars: "N.T. Rama Rao & Vanisri",
      location: "Nepal",
    },
  ] satisfies ShootingFilm[],
  velocityText: "Singapore · Malaysia · Germany · France · Belgium · Holland · New York · Nepal · Cinema · Cinema · Cinema",
  caption: "Associate Director. Film Technician. A lens pointed at the world.",
  associateDirectorFilm: "Prema Pitchi (Telugu) / Ullasa Paravaigal (Tamil)",
  associateDirectorDirector: "Sri C.V. Rajendran",
  cinematographyMentor: "Sri Ashok Kumar",
};

/* ─── Chapter 06 — The Journalist ────────────────────────────────────────── */
export const CH06 = {
  languages: ["Telugu", "Tamil", "Malayalam", "Hindi", "English", "International"],
  intro: "Every morning, before the world woke up,\nhe had already read six newspapers.",
  bodyText:
    "From Associate Editor at Cinema to Chief Editor of Chitram — five decades across ten publications, two film industries, and every language of Indian cinema. He did not just report the news. He became its archive.",
  tradeGuideHighlight:
    "Founded Telugu Cinema Trade Guide — a popular cinema trade weekly published from Chennai, 1989–95.",
  publications: [
    {
      role: "Associate Editor",
      name: "Cinema",
      period: "Early career",
      detail: "Telugu Film Fortnightly · Edited by Raghupathi Venkaiah Award Winner Dr. Inturi Venkateswara Rao",
    },
    {
      role: "Chief Reporter",
      name: "Chitralaya",
      period: "1972–74",
      detail: "Telugu Film Weekly · Edited by veteran Telugu & Tamil film director Sri C.V. Sridhar",
    },
    {
      role: "Chief Reporter",
      name: "Cine Om Herald",
      period: "1974–78",
      detail: "Telugu Film Weekly · Edited by Dr. Thakur V. Hariprasad",
    },
    {
      role: "Special Correspondent",
      name: "Andhrajyothi",
      period: "1979–80",
      detail: "Weekly · Edited by Sri Puranam Subramanya Sarma",
    },
    {
      role: "Chief Reporter",
      name: "Andhra Jyothi & Jyothichitra",
      period: "Chennai",
      detail: "Daily and Film Weekly · Edited by Sri Nanduri Ramamhan Rao",
    },
    {
      role: "Founder Editor",
      name: "Telugu Cinema Trade Guide",
      period: "1989–95",
      detail: "A popular cinema trade weekly · Published from Chennai",
      featured: true,
    },
    {
      role: "Special Correspondent",
      name: "Andhra Prabha",
      period: "1995–97",
      detail: "Telugu Daily · Chennai",
    },
    {
      role: "Special Correspondent",
      name: "Film Information",
      period: "1998–99",
      detail: "Trade magazine · Published from Mumbai",
    },
    {
      role: "Editor",
      name: "Sivaranjani",
      period: "2000–03",
      detail: "Popular film weekly · Royalaseema Paper Mills",
    },
    {
      role: "Chief Editor",
      name: "Chitram",
      period: "2004–",
      detail: "Popular film weekly · Published from Hyderabad",
    },
  ] satisfies Publication[],
  articles: [
    { src: "/newspapers/article-1.jpg",              alt: "Newspaper article 1",         headline: "Grand felicitation for Nandi Award winner Arjuna Rao" },
    { src: "/newspapers/article-2.jpg",              alt: "Newspaper article 2",         headline: "A decade of film journalism" },
    { src: "/newspapers/article-3.jpg",              alt: "Newspaper article 3",         headline: "Telugu Film Journalists Association honours" },
    { src: "/newspapers/article-4.jpg",              alt: "Newspaper article 4",         headline: "Cinema reporting across industries" },
    { src: "/newspapers/article-5.jpg",              alt: "Newspaper article 5",         headline: "The voice of Telugu film criticism" },
    { src: "/newspapers/journalists-association.jpg",alt: "Journalists association photo",headline: "Telugu Film Journalists Association" },
  ] satisfies NewspaperArticle[],
};

/* ─── Chapter PR — The Man Behind 200 Films ──────────────────────────────── */
export const CHPR = {
  intro: "200 films. Telugu. Tamil. Four decades.",
  subIntro: "When these films ran 100 days — his name was behind every press release, every premiere, every newspaper column.",
  statLine: "Press Relations Officer · Telugu & Tamil Cinema",
  films: [
    { title: "Sankarabharanam",        stars: "J.V. Somayajulu, Manju Bhargavi",    days: "365+", poster: "/posters/sankarabharanam.jpg",        director: "K. Viswanath"          },
    { title: "Swathymutyam",           stars: "Kamalahasan, Radhika",               days: "100+", poster: "/posters/swathymutyam.jpg",            director: "K. Viswanath"          },
    { title: "Subhalekha",             stars: "Chiranjeevi, Sumalatha",             days: "100+", poster: "/posters/subhalekha.jpg",              director: "K. Viswanath"          },
    { title: "Sruthilayalu",           stars: "Rajasekhar, Sumalatha",              days: "100+", poster: "/posters/sruthilayalu.jpg",            director: "K. Viswanath"          },
    { title: "Swayamkrushi",           stars: "Chiranjeevi, Vijayashanthi",         days: "100+", poster: "/posters/swayamkrushi.jpg",            director: ""                      },
    { title: "Pushpaka Vimanam",       stars: "Kamalahasan",                        days: "100+", poster: "/posters/pushpaka-vimanam.jpg",        director: "Singeetham Srinivasa Rao" },
    { title: "Michael Madana Kama Raju",stars: "Kamalahasan, Khushboo",            days: "100+", poster: "/posters/michael-madana-kama-raju.jpg", director: "Singeetham Srinivasa Rao" },
    { title: "Satya",                  stars: "Kamalahasan, Amala",                 days: "100+", poster: "/posters/satya.jpg",                   director: ""                      },
    { title: "Hey Ram",                stars: "Kamalahasan, Rani Mukherji",         days: "100+", poster: "/posters/hey-ram.jpg",                 director: "Kamalahasan"           },
    { title: "Aapadbhandhavudu",       stars: "Chiranjeevi, Meenakshi Seshadri",   days: "100+", poster: "/posters/aapadbhandhavudu.jpg",        director: "K. Viswanath"          },
    { title: "Simhabaludu",            stars: "N.T. Rama Rao, Vanisri",             days: "100+", poster: "/posters/simhabaludu.jpg",             director: "K. Raghavendra Rao"    },
    { title: "Pattabhishekam",         stars: "Balakrishna, Vijayashanthi",         days: "100+", poster: "/posters/pattabhishekam.jpg",          director: ""                      },
    { title: "Seetharama Kalyanam",    stars: "Balakrishna, Rajani",                days: "175+", poster: "/posters/seetharama-kalyanam.jpg",     director: ""                      },
    { title: "Jaanakiramudu",          stars: "Nagarjuna, Vijayashanthi",           days: "100+", poster: "/posters/jaanakiramudu.jpg",           director: "K. Raghavendra Rao"    },
    { title: "Premalekha",             stars: "Shobhan Babu, Jayaprada",            days: "100+", poster: "/posters/premalekha.jpg",              director: "K. Raghavendra Rao"    },
    { title: "America Abbai",          stars: "Chiranjeevi",                        days: "100+", poster: "/posters/america-abbai.jpg",           director: "Singeetham Srinivasa Rao" },
    { title: "Secretary",              stars: "Akkineni Nageswara Rao, Vanisri",    days: "100+", poster: "/posters/secretary.jpg",               director: ""                      },
    { title: "Rajadhi Raju",           stars: "Nutan Prasad, Kavitha",              days: "100+", poster: "/posters/rajadhi-raju.jpg",            director: ""                      },
    { title: "Aha Naa Pellanta",       stars: "Rajendra Prasad, Brahmanandam",      days: "100+", poster: "/posters/aha-naa-pellanta.jpg",        director: "Jandhyala"             },
    { title: "Kaliyuga Paandavalu",    stars: "Venkatesh, Khushboo",                days: "100+", poster: "/posters/kaliyuga-paandavalu.jpg",     director: "Dr. D. Ramanaidu"      },
    { title: "Drohi",                  stars: "Kamalahasan, Arjun",                 days: "100+", poster: "/posters/drohi.jpg",                   director: ""                      },
    { title: "Naaga Devatha",          stars: "Vijayashanthi",                      days: "100+", poster: "/posters/naaga-devatha.jpg",           director: ""                      },
  ] satisfies PRFilm[],
};

/* ─── Chapter DUB — The Film Maker ───────────────────────────────────────── */
export const CHDub = {
  intro: "Seven films. Three languages. One vision.",
  body: "Beyond journalism and press relations, he stepped into production — acquiring and dubbing films across Telugu, Tamil, and Malayalam, bridging cinema for audiences who could not cross the language barrier alone.",
  films: [
    { title: "Michael Madana Kama Raju", poster: "/posters/michael-madana-kama-raju.jpg", stars: "Kamalahasan & Khushboo",         from: "Tamil",    to: "Telugu"  },
    { title: "Kshanam Kshanam Bhayam Bhayam", poster: "/posters/kshanam-kshanam.jpg",    stars: "Arjun & J.V. Somayajulu",       from: "Tamil",    to: "Telugu"  },
    { title: "Chanakya",                  poster: "/posters/chanakya.jpg",                stars: "Kamalahasan & Urmila",          from: "Malayalam", to: "Telugu" },
    { title: "Police Diary",              poster: "/posters/police-diary.jpg",            stars: "Kamalahasan & Nirosha",         from: "Tamil",    to: "Telugu"  },
    { title: "Indran Chandran",           poster: "/posters/indran-chandran.jpg",         stars: "Kamalahasan & Vijayashanthi",   from: "Telugu",   to: "Tamil"   },
    { title: "Mownam",                    poster: "/posters/mownam.jpg",                  stars: "Aravind Swamy & Nagma",         from: "Telugu",   to: "Tamil"   },
    { title: "Chinnaveedu Periyaveedu",   poster: "/posters/chinnaveedu-periyaveedu.jpg", stars: "Suman & Nagma",                 from: "Telugu",   to: "Tamil"   },
  ] satisfies DubbingFilm[],
  pullQuote: "Cinema has no border. Only language.",
};

/* ─── Chapter 07 — The Encyclopedia ──────────────────────────────────────── */
export const CH07 = {
  intro: "Knowledge. Before Google.",
  stats: [
    { value: 40,   suffix: "+", label: "Years Covering Cinema",           prefix: "" },
    { value: 200,  suffix: "+", label: "Films as Press Relations Officer", prefix: "" },
    { value: 15,   suffix: "",  label: "International Film Festivals",     prefix: "" },
    { value: 5,    suffix: "",  label: "Languages Read Daily",             prefix: "" },
    { value: 2,    suffix: "",  label: "Presidential Terms, TFJA",        prefix: "" },
    { value: 1948, suffix: "",  label: "Year of Birth",                   prefix: "" },
  ] satisfies FilmStat[],
  terminalLines: [
    "> LOADING CINEMA DATABASE ...",
    "> CROSS-REFERENCING: TELUGU · TAMIL · HINDI · MALAYALAM · INTERNATIONAL",
    "> RELEASE SCHEDULES . BOX OFFICE . CAST . CREW . INDUSTRY ANALYSIS",
    "> 200+ FILMS — PRESS RELATIONS OFFICER",
    "> 15 INTERNATIONAL FILM FESTIVALS REVIEWED",
    "> 40+ YEARS OF DOCUMENTATION",
    "> RECORD: INAMPUDI ARJUNA RAO",
    "> STATUS: STILL RUNNING",
  ],
};

/* ─── Chapter 08 — A Lifetime In Cinema ──────────────────────────────────── */
export const CH08 = {
  intro: "Not as a fan. As a colleague. As a witness to history.",
  disclaimer: "Photographs from a lifetime in cinema.",
  photos: [
    { src: "/industry/ntr-sr.jpg",                alt: "With N.T. Rama Rao",          caption: "With N.T. Rama Rao",                   year: "" },
    { src: "/industry/kamal-handshake.jpg",        alt: "With Kamal Haasan",           caption: "With Kamal Haasan",                    year: "" },
    { src: "/industry/kamal-standing.jpg",         alt: "With Kamal Haasan",           caption: "Kamal Haasan — a cinema conversation", year: "" },
    { src: "/industry/sridevi.jpg",                alt: "With Sridevi",                caption: "With Sridevi",                         year: "" },
    { src: "/industry/rajini-award.jpg",           alt: "With Rajinikanth",            caption: "With Rajinikanth",                     year: "" },
    { src: "/industry/amitabh.jpg",                alt: "With Amitabh Bachchan",       caption: "With Amitabh Bachchan",                year: "" },
    { src: "/industry/jr-ntr-award.jpg",           alt: "With Jr. NTR",                caption: "With Jr. NTR",                         year: "" },
    { src: "/industry/shobhan-babu-marriage.jpg",  alt: "With Shobhan Babu",           caption: "With Shobhan Babu",                    year: "" },
    { src: "/industry/suman.jpg",                  alt: "With Actor Suman",            caption: "With Actor Suman",                     year: "" },
    { src: "/industry/director.jpg",               alt: "A hundred-day celebration",   caption: "Celebrating a hundred-day milestone",  year: "" },
  ] satisfies IndustryPhoto[],
};

/* ─── Chapter 10 — The President ─────────────────────────────────────────── */
export const CH10 = {
  title: "President, Telugu Film Journalists Association",
  terms: "Two Terms",
  body: "Elected not by appointment — but by the respect of peers. He served the Telugu Film Journalists Association as President for two terms and shaped the standards of film journalism in Telugu cinema for decades.",
  credentials: [
    "President — Two consecutive elected terms",
    "Jury Member — Oscar Film Festival (Indian Panorama), South Indian Film Chamber of Commerce, Chennai",
    "Jury Member — 2006 Nandi Film & TV Award Committee, State Film Development Corporation, Hyderabad",
    "Member — South Indian Film Chamber of Commerce, Chennai",
    "Member — Film Nagar Housing Society Ltd., Hyderabad",
  ],
};

/* ─── Chapter 11 — The Critic ─────────────────────────────────────────────── */
export const CH11 = {
  award: "Nandi Award",
  category: "Best Film Critic",
  year: "2002",
  body: "The Nandi Award is the most prestigious recognition in Telugu cinema. To receive it as a film critic — not a director, not an actor — speaks to a career of singular dedication. The award committee was headed by Smt. Rama Devi, Ex. Governor of Karnataka.",
  secondAward: "Best Film Journalist Award 2000–2001, Cine Goers Association, Hyderabad",
  juryNote: "Also served on film and television jury panels at the national level.",
  pullQuote: "The critic does not create. But without the critic, cinema cannot see itself clearly.",
};

/* ─── Chapter 12 — Legacy ─────────────────────────────────────────────────── */
export const CH12 = {
  roles: [
    "Technician",
    "Photographer",
    "Journalist",
    "Critic",
    "Founder Editor",
    "Press Relations Officer",
    "Mentor",
    "President",
    "Cinema Historian",
  ],
  finalLine: "A Life Dedicated To Cinema.",
  tagline: "A boy from Karumuru who never stopped chasing cinema.",
  dates: "August 8, 1948 — August 6, 2009",
};
