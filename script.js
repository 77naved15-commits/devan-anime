const descriptions = {
  "dragon-ball": {
    title: "Dragon Ball",
    genre: "ACTION · ADVENTURE",
    symbol: "龍",
    description: "Follow Goku's journey as he trains, makes friends and faces powerful rivals in search of adventure and greater strength.",
    about: "Dragon Ball follows Goku from his early adventures through challenging battles, friendships and the search for the Dragon Balls. This page is an information hub; it does not host episodes."
  },
  "naruto": {
    title: "Naruto",
    genre: "ACTION · ADVENTURE",
    symbol: "忍",
    description: "A young ninja with a huge dream works hard to earn recognition and become the leader of his village.",
    about: "Explore the world, characters and story of Naruto. Authorized viewing links can be added when available."
  },
  "one-piece": {
    title: "One Piece",
    genre: "ADVENTURE · FANTASY",
    symbol: "☠",
    description: "Join a crew of pirates on a vast adventure in search of the legendary treasure known as One Piece.",
    about: "A long-running adventure about friendship, freedom and the journey across the seas. Authorized viewing links can be added when available."
  },
  "attack-on-titan": {
    title: "Attack on Titan",
    genre: "ACTION · DRAMA",
    symbol: "壁",
    description: "Humanity fights for survival behind enormous walls while uncovering the mysteries of the world beyond them.",
    about: "A dark fantasy action story filled with mysteries, difficult choices and intense conflict. Authorized viewing links can be added when available."
  }
};


// Devan Anime expanded catalogue: anime, cartoons and animated movies.
// Catalogue entries are discovery metadata only; no copyrighted streams are embedded.
const expandedCatalogue = [
  ["demon-slayer","Demon Slayer","ACTION · FANTASY","Tanjiro's journey to protect his sister leads him into a dangerous world of demons and sword fighters.","A dark fantasy adventure about courage, family and the fight against demons.","鬼","Action Fantasy"],
  ["jujutsu-kaisen","Jujutsu Kaisen","ACTION · SUPERNATURAL","Yuji Itadori enters the world of cursed spirits and jujutsu sorcerers.","Supernatural action, teamwork and dangerous curses.","呪","Action Fantasy"],
  ["death-note","Death Note","MYSTERY · THRILLER","A mysterious notebook gives its owner the power to decide who lives and dies.","A psychological battle of ideals, secrets and strategy.","L","Drama Mystery"],
  ["my-hero-academia","My Hero Academia","ACTION · SUPERHERO","A determined boy pursues his dream of becoming a hero in a world of superpowers.","A superhero school story about effort, courage and responsibility.","PLUS","Action Adventure"],
  ["bleach","Bleach","ACTION · SUPERNATURAL","Ichigo Kurosaki gains the powers of a Soul Reaper and protects the living world.","A supernatural action series filled with battles and spirits.","斬","Action Fantasy"],
  ["hunter-x-hunter","Hunter x Hunter","ADVENTURE · FANTASY","Gon sets out on a journey to become a Hunter and find his father.","A richly imagined adventure about friendship and discovery.","H×H","Adventure Fantasy"],
  ["spy-x-family","Spy x Family","COMEDY · ACTION","A spy, an assassin and a telepath form an unusual family while hiding their secrets.","A playful mix of family comedy, action and heart.","家","Comedy Action"],
  ["tokyo-ghoul","Tokyo Ghoul","DARK · SUPERNATURAL","A college student struggles with a new identity after a life-changing encounter.","A dark supernatural story about identity and survival.","喰","Drama Fantasy"],
  ["pokemon","Pokémon","ADVENTURE · FAMILY","Trainers travel with their Pokémon, build friendships and take on new challenges.","A long-running family adventure across many regions.","PK","Adventure Family"],
  ["beyblade","Beyblade","ACTION · SPORTS","Bladers train, compete and build rivalries in high-energy spinning-top battles.","Competitive battles, teamwork and determination.","鋼","Action Sports"],
  ["doraemon","Doraemon","COMEDY · FAMILY","A robot cat from the future helps Nobita with futuristic gadgets and unexpected lessons.","A beloved comedy about friendship and everyday adventures.","猫","Comedy Family"],
  ["shin-chan","Crayon Shin-chan","COMEDY · FAMILY","Shin-chan turns ordinary family life into hilarious mischief.","A light-hearted slice-of-life comedy.","し","Comedy Family"],
  ["ninja-hattori","Ninja Hattori","COMEDY · FAMILY","A young ninja moves in with Kenichi and brings ninja skills into daily life.","A cheerful family cartoon about friendship and fun.","忍","Comedy Family"],
  ["ben-10","Ben 10","ACTION · SCI-FI","Ben discovers the Omnitrix and transforms into powerful alien heroes.","A sci-fi action adventure about responsibility and growing up.","10","Action Sci-Fi"],
  ["tom-and-jerry","Tom and Jerry","COMEDY · CLASSIC","A clever cat and a quick-witted mouse turn every chase into comic chaos.","Classic slapstick comedy with timeless characters.","T&J","Comedy Classic"],
  ["oggy-and-the-cockroaches","Oggy and the Cockroaches","COMEDY · FAMILY","Oggy tries to enjoy a peaceful life while three mischievous cockroaches cause trouble.","Fast-paced visual comedy and chaotic fun.","O","Comedy Family"],
  ["courage-the-cowardly-dog","Courage the Cowardly Dog","COMEDY · MYSTERY","A nervous little dog protects his owners from strange happenings in the middle of nowhere.","A quirky blend of spooky mystery and comedy.","C","Comedy Mystery"],
  ["spongebob-squarepants","SpongeBob SquarePants","COMEDY · FAMILY","SpongeBob and his friends find big laughs in the underwater town of Bikini Bottom.","An energetic comedy about friendship and silly adventures.","SB","Comedy Family"],
  ["adventure-time","Adventure Time","FANTASY · ADVENTURE","Finn and Jake explore the Land of Ooo and meet its unforgettable inhabitants.","A colourful fantasy journey full of imagination.","AT","Adventure Fantasy"],
  ["gravity-falls","Gravity Falls","MYSTERY · COMEDY","Twins Dipper and Mabel uncover strange secrets during a summer in Gravity Falls.","A mystery-comedy adventure packed with puzzles and surprises.","GF","Mystery Comedy"],
  ["avatar-the-last-airbender","Avatar: The Last Airbender","FANTASY · ADVENTURE","A young Avatar must master the elements and help restore balance to the world.","An acclaimed fantasy adventure about balance and friendship.","A","Adventure Fantasy"],
  ["kung-fu-panda","Kung Fu Panda","ANIMATED MOVIE · COMEDY","Po discovers that an unlikely hero can rise to an extraordinary challenge.","A martial-arts comedy adventure about believing in yourself.","🐼","Movie Comedy"],
  ["spider-man-into-the-spider-verse","Spider-Man: Into the Spider-Verse","ANIMATED MOVIE · ACTION","Miles Morales discovers what it means to become Spider-Man.","A stylish animated superhero adventure.","SP","Movie Action"],
  ["the-lion-king","The Lion King","ANIMATED MOVIE · FAMILY","Simba's journey takes him from a young cub to the leader he is meant to be.","An animated coming-of-age story about family and courage.","LK","Movie Family"],
  ["how-to-train-your-dragon","How to Train Your Dragon","ANIMATED MOVIE · ADVENTURE","A young Viking forms an unexpected bond with a dragon.","A heartfelt adventure about trust and friendship.","HT","Movie Adventure"],
  ["your-name","Your Name","ANIMATED MOVIE · ROMANCE","Two teenagers find their lives mysteriously connected across distance and time.","A moving animated fantasy romance.","君","Movie Romance"],
  ["spirited-away","Spirited Away","ANIMATED MOVIE · FANTASY","A young girl enters a mysterious spirit world and searches for a way home.","A celebrated animated fantasy journey.","千","Movie Fantasy"],
  ["wall-e","WALL-E","ANIMATED MOVIE · SCI-FI","A small robot's lonely routine changes when he meets another visitor from space.","A thoughtful animated science-fiction story.","W","Movie Sci-Fi"]
];


// Phase 2: 100 additional titles (discovery metadata only; no video streams).
const phaseTwoCatalogue = [
  [
    "fullmetal-alchemist-brotherhood",
    "Fullmetal Alchemist: Brotherhood",
    "ACTION · FANTASY",
    "Two brothers search for the Philosopher’s Stone after a forbidden alchemy ritual changes their lives.",
    "A fantasy adventure about sacrifice, family and the consequences of ambition.",
    "鋼",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "one-punch-man",
    "One Punch Man",
    "ACTION · COMEDY",
    "A hero who defeats enemies with one punch searches for a worthy challenge.",
    "Superhero action balanced with sharp comedy.",
    "OPM",
    "Action Comedy",
    "ANIME"
  ],
  [
    "black-clover",
    "Black Clover",
    "ACTION · FANTASY",
    "Asta pursues the dream of becoming Wizard King in a world ruled by magic.",
    "A spirited fantasy journey about persistence and rivalry.",
    "BC",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "chainsaw-man",
    "Chainsaw Man",
    "ACTION · DARK FANTASY",
    "Denji’s life changes when he becomes connected to a powerful devil.",
    "A dark, unpredictable supernatural action story.",
    "CSM",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "solo-leveling",
    "Solo Leveling",
    "ACTION · FANTASY",
    "A low-ranked hunter receives a mysterious system that lets him grow stronger.",
    "A progression fantasy filled with dungeons and high-stakes battles.",
    "SL",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "tokyo-revengers",
    "Tokyo Revengers",
    "ACTION · DRAMA",
    "A man travels into the past and tries to change the fate of people he cares about.",
    "A time-travel drama about loyalty, friendship and difficult choices.",
    "TR",
    "Action Drama",
    "ANIME"
  ],
  [
    "haikyu",
    "Haikyu!!",
    "SPORTS · COMEDY",
    "A determined volleyball player aims to reach the top despite his height.",
    "An energetic sports story about teamwork and growth.",
    "HQ",
    "Sports Comedy",
    "ANIME"
  ],
  [
    "blue-lock",
    "Blue Lock",
    "SPORTS · DRAMA",
    "Strikers compete in an intense program designed to create the ultimate forward.",
    "A competitive football story about ambition and self-belief.",
    "BL",
    "Sports Drama",
    "ANIME"
  ],
  [
    "dr-stone",
    "Dr. Stone",
    "ADVENTURE · SCI-FI",
    "A brilliant young scientist works to rebuild civilisation after humanity is mysteriously petrified.",
    "Science, discovery and adventure combine in a post-apocalyptic world.",
    "石",
    "Adventure Sci-Fi",
    "ANIME"
  ],
  [
    "steins-gate",
    "Steins;Gate",
    "SCI-FI · THRILLER",
    "A group of friends discover a way to send messages into the past.",
    "A suspenseful science-fiction story about time and consequence.",
    "SG",
    "Sci-Fi Mystery",
    "ANIME"
  ],
  [
    "code-geass",
    "Code Geass",
    "ACTION · MECHA",
    "An exiled prince gains a power that could reshape an empire.",
    "A strategic mecha drama about rebellion and responsibility.",
    "CG",
    "Action Sci-Fi",
    "ANIME"
  ],
  [
    "neon-genesis-evangelion",
    "Neon Genesis Evangelion",
    "SCI-FI · MECHA",
    "Young pilots defend humanity while confronting mysteries and personal struggles.",
    "A landmark psychological science-fiction and mecha story.",
    "EVA",
    "Sci-Fi Drama",
    "ANIME"
  ],
  [
    "cowboy-bebop",
    "Cowboy Bebop",
    "SCI-FI · ADVENTURE",
    "A crew of bounty hunters travels through space chasing dangerous fugitives.",
    "A stylish space-western adventure with music and mystery.",
    "CB",
    "Sci-Fi Adventure",
    "ANIME"
  ],
  [
    "vinland-saga",
    "Vinland Saga",
    "ACTION · HISTORICAL",
    "A young warrior is drawn into a harsh world of conflict and revenge.",
    "A historical drama exploring violence, purpose and redemption.",
    "VS",
    "Action Drama",
    "ANIME"
  ],
  [
    "the-seven-deadly-sins",
    "The Seven Deadly Sins",
    "ACTION · FANTASY",
    "A princess seeks legendary knights to help save her kingdom.",
    "A fantasy quest filled with magic, friendship and battles.",
    "七",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "fairy-tail",
    "Fairy Tail",
    "ACTION · FANTASY",
    "Wizards from a lively guild take on missions and protect their friends.",
    "A long-running fantasy adventure about guild bonds and teamwork.",
    "FT",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "mob-psycho-100",
    "Mob Psycho 100",
    "ACTION · COMEDY",
    "A powerful psychic tries to live a balanced life and understand his emotions.",
    "A heartfelt supernatural comedy about growing as a person.",
    "MP",
    "Action Comedy",
    "ANIME"
  ],
  [
    "assassination-classroom",
    "Assassination Classroom",
    "COMEDY · ACTION",
    "A class is given an extraordinary mission involving their unusual teacher.",
    "A school comedy with action, friendship and emotional moments.",
    "暗",
    "Comedy Action",
    "ANIME"
  ],
  [
    "the-promised-neverland",
    "The Promised Neverland",
    "MYSTERY · THRILLER",
    "Children uncover a disturbing secret about the home they love.",
    "A tense mystery about courage, escape and trust.",
    "PN",
    "Mystery Thriller",
    "ANIME"
  ],
  [
    "parasyte-the-maxim",
    "Parasyte: The Maxim",
    "HORROR · SCI-FI",
    "A teenager shares his body with an alien organism and faces a changing world.",
    "A science-fiction horror story about humanity and survival.",
    "寄",
    "Horror Sci-Fi",
    "ANIME"
  ],
  [
    "bungo-stray-dogs",
    "Bungo Stray Dogs",
    "ACTION · MYSTERY",
    "Gifted detectives and criminal organisations clash in a city of supernatural abilities.",
    "A stylish mystery-action series about unusual powers.",
    "文",
    "Action Mystery",
    "ANIME"
  ],
  [
    "fire-force",
    "Fire Force",
    "ACTION · SUPERNATURAL",
    "A special fire brigade investigates mysterious human combustion incidents.",
    "Supernatural action with firefighting teams and hidden mysteries.",
    "炎",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "mushoku-tensei-jobless-reincarnation",
    "Mushoku Tensei: Jobless Reincarnation",
    "FANTASY · ADVENTURE",
    "A second chance at life begins in a world of magic and adventure.",
    "A character-driven fantasy journey through a new world.",
    "MT",
    "Fantasy Adventure",
    "ANIME"
  ],
  [
    "re-zero-starting-life-in-another-world",
    "Re:Zero − Starting Life in Another World",
    "FANTASY · THRILLER",
    "A young man discovers that death sends him back to an earlier moment.",
    "A suspenseful fantasy about resilience and difficult choices.",
    "RZ",
    "Fantasy Thriller",
    "ANIME"
  ],
  [
    "that-time-i-got-reincarnated-as-a-slime",
    "That Time I Got Reincarnated as a Slime",
    "FANTASY · ADVENTURE",
    "A new life as a slime leads to building a community of monsters.",
    "A light-hearted fantasy about friendship and creating a nation.",
    "転",
    "Fantasy Adventure",
    "ANIME"
  ],
  [
    "overlord",
    "Overlord",
    "FANTASY · ACTION",
    "A player remains inside a game world as a powerful undead ruler.",
    "A dark fantasy adventure about power and an unfamiliar world.",
    "OL",
    "Fantasy Action",
    "ANIME"
  ],
  [
    "kuroko-s-basketball",
    "Kuroko’s Basketball",
    "SPORTS · DRAMA",
    "A talented basketball team works toward the national championship.",
    "A fast-paced sports drama about teamwork and rivalry.",
    "黒",
    "Sports Drama",
    "ANIME"
  ],
  [
    "slam-dunk",
    "Slam Dunk",
    "SPORTS · COMEDY",
    "A teenager discovers basketball and learns the value of teamwork.",
    "A classic school sports comedy about growth and competition.",
    "SD",
    "Sports Comedy",
    "ANIME"
  ],
  [
    "your-lie-in-april",
    "Your Lie in April",
    "DRAMA · MUSIC",
    "A young pianist rediscovers music after meeting a spirited violinist.",
    "An emotional coming-of-age story about music and friendship.",
    "四",
    "Drama Music",
    "ANIME"
  ],
  [
    "violet-evergarden",
    "Violet Evergarden",
    "DRAMA · FANTASY",
    "A former soldier learns to understand emotions through the letters she writes.",
    "A moving story about healing, empathy and human connection.",
    "VE",
    "Drama Fantasy",
    "ANIME"
  ],
  [
    "frieren-beyond-journey-s-end",
    "Frieren: Beyond Journey’s End",
    "FANTASY · ADVENTURE",
    "An elf mage reflects on time and friendship after a legendary quest ends.",
    "A thoughtful fantasy journey about memory and connection.",
    "葬",
    "Fantasy Adventure",
    "ANIME"
  ],
  [
    "the-apothecary-diaries",
    "The Apothecary Diaries",
    "MYSTERY · DRAMA",
    "A clever apothecary solves unusual mysteries inside an imperial palace.",
    "A historical mystery with medicine, intrigue and sharp observation.",
    "薬",
    "Mystery Drama",
    "ANIME"
  ],
  [
    "spy-classroom",
    "Spy Classroom",
    "ACTION · MYSTERY",
    "Young operatives train for dangerous missions that demand teamwork.",
    "A spy adventure about trust, secrets and strategy.",
    "SC",
    "Action Mystery",
    "ANIME"
  ],
  [
    "noragami",
    "Noragami",
    "ACTION · SUPERNATURAL",
    "A minor god takes odd jobs while seeking recognition and purpose.",
    "A supernatural adventure about gods, spirits and friendship.",
    "野",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "soul-eater",
    "Soul Eater",
    "ACTION · FANTASY",
    "Students at a special academy train to collect souls and protect their world.",
    "A stylised supernatural action adventure with a gothic edge.",
    "SE",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "yu-yu-hakusho",
    "Yu Yu Hakusho",
    "ACTION · SUPERNATURAL",
    "A teenage delinquent becomes a spirit detective after an unexpected event.",
    "A classic supernatural tournament and adventure series.",
    "幽",
    "Action Fantasy",
    "ANIME"
  ],
  [
    "inuyasha",
    "Inuyasha",
    "FANTASY · ADVENTURE",
    "A modern girl travels to a magical past and joins a quest for sacred jewel shards.",
    "A fantasy adventure blending folklore, romance and action.",
    "犬",
    "Fantasy Romance",
    "ANIME"
  ],
  [
    "rurouni-kenshin",
    "Rurouni Kenshin",
    "ACTION · HISTORICAL",
    "A wandering swordsman seeks peace while facing his violent past.",
    "A historical action story about redemption and protecting others.",
    "剣",
    "Action Drama",
    "ANIME"
  ],
  [
    "hellsing-ultimate",
    "Hellsing Ultimate",
    "ACTION · HORROR",
    "A secret organisation confronts supernatural threats with a powerful vampire.",
    "A dark action-horror story for mature audiences.",
    "H",
    "Action Horror",
    "ANIME"
  ],
  [
    "made-in-abyss",
    "Made in Abyss",
    "ADVENTURE · FANTASY",
    "Two young explorers descend into a mysterious and dangerous abyss.",
    "A visually imaginative adventure with dark mysteries.",
    "MA",
    "Adventure Fantasy",
    "ANIME"
  ],
  [
    "erased",
    "Erased",
    "MYSTERY · THRILLER",
    "A man is sent back to his childhood and tries to prevent a tragedy.",
    "A suspenseful time-travel mystery about memory and courage.",
    "ER",
    "Mystery Thriller",
    "ANIME"
  ],
  [
    "psycho-pass",
    "Psycho-Pass",
    "SCI-FI · THRILLER",
    "Future law officers investigate crime in a society monitored by a predictive system.",
    "A cyberpunk thriller about justice, technology and freedom.",
    "PP",
    "Sci-Fi Thriller",
    "ANIME"
  ],
  [
    "trigun-stampede",
    "Trigun Stampede",
    "SCI-FI · ACTION",
    "A kind-hearted gunman travels a harsh desert world with a huge bounty on his head.",
    "A science-fiction western about pacifism and responsibility.",
    "TS",
    "Sci-Fi Action",
    "ANIME"
  ],
  [
    "the-rising-of-the-shield-hero",
    "The Rising of the Shield Hero",
    "FANTASY · ADVENTURE",
    "A summoned hero must rebuild trust while defending a threatened world.",
    "An isekai fantasy adventure about resilience and teamwork.",
    "盾",
    "Fantasy Adventure",
    "ANIME"
  ],
  [
    "classroom-of-the-elite",
    "Classroom of the Elite",
    "DRAMA · MYSTERY",
    "Students compete in a school where strategy and performance decide their future.",
    "A psychological school drama full of mind games.",
    "COE",
    "Drama Mystery",
    "ANIME"
  ],
  [
    "kaguya-sama-love-is-war",
    "Kaguya-sama: Love Is War",
    "ROMANCE · COMEDY",
    "Two brilliant students turn their feelings into a hilarious battle of wits.",
    "A romantic comedy built around clever schemes and school life.",
    "恋",
    "Romance Comedy",
    "ANIME"
  ],
  [
    "fruits-basket",
    "Fruits Basket",
    "ROMANCE · FANTASY",
    "A kind-hearted student discovers a family secret tied to the zodiac.",
    "A warm emotional fantasy about healing and belonging.",
    "FB",
    "Romance Fantasy",
    "ANIME"
  ],
  [
    "bocchi-the-rock",
    "Bocchi the Rock!",
    "COMEDY · MUSIC",
    "A shy guitarist joins a band and tries to overcome her social anxiety.",
    "A music comedy about friendship and finding confidence.",
    "BR",
    "Comedy Music",
    "ANIME"
  ],
  [
    "the-dangers-in-my-heart",
    "The Dangers in My Heart",
    "ROMANCE · COMEDY",
    "Two classmates slowly discover an unexpected connection.",
    "A gentle school romance about growing closer.",
    "心",
    "Romance Comedy",
    "ANIME"
  ],
  [
    "black-lagoon",
    "Black Lagoon",
    "ACTION · CRIME",
    "A delivery crew navigates the dangerous underworld of a lawless port city.",
    "A gritty action-crime adventure for mature audiences.",
    "BLG",
    "Action Drama",
    "ANIME"
  ],
  [
    "the-amazing-world-of-gumball",
    "The Amazing World of Gumball",
    "COMEDY · FAMILY",
    "Gumball and Darwin find absurd adventures in the colourful town of Elmore.",
    "A surreal family comedy with imaginative animation.",
    "GW",
    "Comedy Family",
    "CARTOON"
  ],
  [
    "teen-titans-go",
    "Teen Titans Go!",
    "ACTION · COMEDY",
    "A team of young superheroes balance silly everyday life with hero work.",
    "A playful superhero comedy.",
    "TTG",
    "Action Comedy",
    "CARTOON"
  ],
  [
    "teen-titans",
    "Teen Titans",
    "ACTION · SUPERHERO",
    "A young superhero team protects their city and learns to work together.",
    "An action-focused superhero adventure.",
    "TT",
    "Action Adventure",
    "CARTOON"
  ],
  [
    "the-powerpuff-girls",
    "The Powerpuff Girls",
    "ACTION · FAMILY",
    "Three super-powered sisters protect Townsville from villains and chaos.",
    "A colourful superhero cartoon about teamwork.",
    "PPG",
    "Action Family",
    "CARTOON"
  ],
  [
    "dexter-s-laboratory",
    "Dexter’s Laboratory",
    "COMEDY · SCI-FI",
    "A young genius hides a secret laboratory from his curious sister.",
    "A classic science-themed comedy.",
    "DL",
    "Comedy Sci-Fi",
    "CARTOON"
  ],
  [
    "ed-edd-n-eddy",
    "Ed, Edd n Eddy",
    "COMEDY · CLASSIC",
    "Three friends invent schemes to earn money for their favourite treats.",
    "A neighbourhood comedy full of mischief.",
    "EEE",
    "Comedy Classic",
    "CARTOON"
  ],
  [
    "courage-the-cowardly-dog-specials",
    "Courage the Cowardly Dog: Specials",
    "COMEDY · MYSTERY",
    "Courage faces another set of strange happenings while protecting his family.",
    "A spooky comedy collection.",
    "C2",
    "Comedy Mystery",
    "CARTOON"
  ],
  [
    "johnny-bravo",
    "Johnny Bravo",
    "COMEDY · CLASSIC",
    "A confident but clueless character gets into ridiculous situations.",
    "A classic slapstick comedy.",
    "JB",
    "Comedy Classic",
    "CARTOON"
  ],
  [
    "the-grim-adventures-of-billy-mandy",
    "The Grim Adventures of Billy & Mandy",
    "COMEDY · FANTASY",
    "Two children make an unusual deal with the Grim Reaper.",
    "A darkly comic fantasy cartoon.",
    "BM",
    "Comedy Fantasy",
    "CARTOON"
  ],
  [
    "regular-show",
    "Regular Show",
    "COMEDY · FANTASY",
    "Two park groundskeepers turn ordinary chores into bizarre adventures.",
    "An offbeat comedy about friendship and growing up.",
    "RS",
    "Comedy Fantasy",
    "CARTOON"
  ],
  [
    "the-looney-tunes-show",
    "The Looney Tunes Show",
    "COMEDY · CLASSIC",
    "Iconic cartoon characters share everyday adventures and rivalries.",
    "A modern take on classic animated comedy.",
    "LT",
    "Comedy Classic",
    "CARTOON"
  ],
  [
    "scooby-doo-where-are-you",
    "Scooby-Doo, Where Are You!",
    "MYSTERY · COMEDY",
    "A mystery-solving gang investigates spooky cases with their talking dog.",
    "A classic mystery comedy for the whole family.",
    "SD",
    "Mystery Family",
    "CARTOON"
  ],
  [
    "what-s-new-scooby-doo",
    "What’s New, Scooby-Doo?",
    "MYSTERY · ADVENTURE",
    "The Mystery Inc. team travels to solve strange cases.",
    "A fun mystery-adventure series.",
    "WN",
    "Mystery Adventure",
    "CARTOON"
  ],
  [
    "the-flintstones",
    "The Flintstones",
    "COMEDY · FAMILY",
    "A modern-style family navigates life in a prehistoric town.",
    "A classic family sitcom in animation form.",
    "FF",
    "Comedy Family",
    "CARTOON"
  ],
  [
    "the-jetsons",
    "The Jetsons",
    "COMEDY · SCI-FI",
    "A family experiences everyday life in a futuristic city.",
    "A classic retro-futuristic comedy.",
    "JJ",
    "Comedy Sci-Fi",
    "CARTOON"
  ],
  [
    "phineas-and-ferb",
    "Phineas and Ferb",
    "COMEDY · ADVENTURE",
    "Two inventive stepbrothers build incredible projects during summer vacation.",
    "A musical comedy about creativity and adventure.",
    "PF",
    "Comedy Adventure",
    "CARTOON"
  ],
  [
    "kim-possible",
    "Kim Possible",
    "ACTION · COMEDY",
    "A teenage hero balances school life with missions to stop villains.",
    "A spy-action comedy about courage and friendship.",
    "KP",
    "Action Comedy",
    "CARTOON"
  ],
  [
    "ducktales",
    "DuckTales",
    "ADVENTURE · FAMILY",
    "A wealthy adventurer and his grandnephews search for treasure around the world.",
    "A family adventure packed with discovery.",
    "DT",
    "Adventure Family",
    "CARTOON"
  ],
  [
    "the-owl-house",
    "The Owl House",
    "FANTASY · ADVENTURE",
    "A human teenager discovers a magical realm and learns witchcraft.",
    "A fantasy adventure about identity and found family.",
    "OH",
    "Fantasy Adventure",
    "CARTOON"
  ],
  [
    "amphibia",
    "Amphibia",
    "COMEDY · FANTASY",
    "A girl finds herself in a world inhabited by talking amphibians.",
    "A heartfelt fantasy comedy about friendship.",
    "AM",
    "Fantasy Comedy",
    "CARTOON"
  ],
  [
    "steven-universe",
    "Steven Universe",
    "FANTASY · MUSIC",
    "A young boy learns about his powers alongside magical guardians.",
    "A colourful story about empathy, identity and music.",
    "SU",
    "Fantasy Music",
    "CARTOON"
  ],
  [
    "we-bare-bears",
    "We Bare Bears",
    "COMEDY · FAMILY",
    "Three bear brothers try to fit into modern human society.",
    "A warm slice-of-life comedy about friendship.",
    "WB",
    "Comedy Family",
    "CARTOON"
  ],
  [
    "milo-murphy-s-law",
    "Milo Murphy’s Law",
    "COMEDY · ADVENTURE",
    "A boy whose luck always goes wrong turns mishaps into adventures.",
    "A fast-paced comedy about optimism.",
    "MM",
    "Comedy Adventure",
    "CARTOON"
  ],
  [
    "the-smurfs",
    "The Smurfs",
    "COMEDY · FANTASY",
    "A tiny village of blue friends works together to outsmart trouble.",
    "A family fantasy comedy about community.",
    "SM",
    "Comedy Fantasy",
    "CARTOON"
  ],
  [
    "popeye-the-sailor",
    "Popeye the Sailor",
    "COMEDY · CLASSIC",
    "A sailor gets into comic adventures and finds strength when needed.",
    "A classic slapstick cartoon.",
    "PS",
    "Comedy Classic",
    "CARTOON"
  ],
  [
    "motu-patlu",
    "Motu Patlu",
    "COMEDY · FAMILY",
    "Two friends from Furfuri Nagar stumble into comic adventures.",
    "A popular Indian comedy cartoon.",
    "MP",
    "Comedy Family",
    "CARTOON"
  ],
  [
    "chhota-bheem",
    "Chhota Bheem",
    "ADVENTURE · FAMILY",
    "A brave boy and his friends protect Dholakpur and help its people.",
    "An Indian family adventure about courage and friendship.",
    "CB",
    "Adventure Family",
    "CARTOON"
  ],
  [
    "roll-no-21",
    "Roll No. 21",
    "COMEDY · ADVENTURE",
    "Kris and his friends face comic challenges inspired by mythology.",
    "An Indian animated comedy-adventure.",
    "R21",
    "Comedy Adventure",
    "CARTOON"
  ],
  [
    "pakdam-pakdai",
    "Pakdam Pakdai",
    "COMEDY · FAMILY",
    "A clever dog and three mischievous mice turn every day into a chase.",
    "A lively slapstick cartoon.",
    "PP",
    "Comedy Family",
    "CARTOON"
  ],
  [
    "masha-and-the-bear",
    "Masha and the Bear",
    "COMEDY · FAMILY",
    "An energetic little girl visits her patient bear friend.",
    "A gentle family comedy about friendship.",
    "MB",
    "Comedy Family",
    "CARTOON"
  ],
  [
    "toy-story",
    "Toy Story",
    "ANIMATED MOVIE · FAMILY",
    "A group of toys experience adventure whenever their owner is away.",
    "A beloved animated story about friendship and loyalty.",
    "TS",
    "Movie Family",
    "ANIMATED MOVIE"
  ],
  [
    "finding-nemo",
    "Finding Nemo",
    "ANIMATED MOVIE · ADVENTURE",
    "A cautious clownfish crosses the ocean to find his missing son.",
    "An underwater adventure about family and courage.",
    "FN",
    "Movie Adventure",
    "ANIMATED MOVIE"
  ],
  [
    "finding-dory",
    "Finding Dory",
    "ANIMATED MOVIE · ADVENTURE",
    "Dory sets out to find her family with help from her friends.",
    "A warm ocean adventure about belonging.",
    "FD",
    "Movie Adventure",
    "ANIMATED MOVIE"
  ],
  [
    "inside-out",
    "Inside Out",
    "ANIMATED MOVIE · FAMILY",
    "Emotions guide a young girl through a major life change.",
    "A creative family story about feelings and growing up.",
    "IO",
    "Movie Family",
    "ANIMATED MOVIE"
  ],
  [
    "inside-out-2",
    "Inside Out 2",
    "ANIMATED MOVIE · FAMILY",
    "New emotions arrive as a teenager navigates changing experiences.",
    "A family comedy about identity and emotions.",
    "IO2",
    "Movie Family",
    "ANIMATED MOVIE"
  ],
  [
    "coco",
    "Coco",
    "ANIMATED MOVIE · MUSIC",
    "A young musician explores a colourful world connected to his family history.",
    "A musical fantasy about memory and family.",
    "CO",
    "Movie Music",
    "ANIMATED MOVIE"
  ],
  [
    "ratatouille",
    "Ratatouille",
    "ANIMATED MOVIE · COMEDY",
    "A rat with a passion for cooking finds an unlikely path into a Paris kitchen.",
    "A charming comedy about creativity and ambition.",
    "RA",
    "Movie Comedy",
    "ANIMATED MOVIE"
  ],
  [
    "the-incredibles",
    "The Incredibles",
    "ANIMATED MOVIE · ACTION",
    "A family of superheroes tries to balance ordinary life with saving the world.",
    "A superhero adventure about family teamwork.",
    "INC",
    "Movie Action",
    "ANIMATED MOVIE"
  ],
  [
    "the-incredibles-2",
    "The Incredibles 2",
    "ANIMATED MOVIE · ACTION",
    "The superhero family faces new challenges while adjusting to public life.",
    "A lively sequel about family and heroism.",
    "I2",
    "Movie Action",
    "ANIMATED MOVIE"
  ],
  [
    "monsters-inc",
    "Monsters, Inc.",
    "ANIMATED MOVIE · COMEDY",
    "Two monster friends discover that laughter may be more powerful than fear.",
    "A funny fantasy about friendship and compassion.",
    "MI",
    "Movie Comedy",
    "ANIMATED MOVIE"
  ],
  [
    "up",
    "Up",
    "ANIMATED MOVIE · ADVENTURE",
    "An elderly adventurer sets off on an unexpected journey with a young scout.",
    "A heartfelt adventure about dreams and connection.",
    "UP",
    "Movie Adventure",
    "ANIMATED MOVIE"
  ],
  [
    "wreck-it-ralph",
    "Wreck-It Ralph",
    "ANIMATED MOVIE · COMEDY",
    "A video-game villain searches for a new purpose beyond his usual role.",
    "A colourful adventure through arcade game worlds.",
    "WR",
    "Movie Comedy",
    "ANIMATED MOVIE"
  ],
  [
    "frozen",
    "Frozen",
    "ANIMATED MOVIE · FANTASY",
    "Two sisters face a magical winter and discover the strength of family.",
    "A musical fantasy about love and courage.",
    "FR",
    "Movie Fantasy",
    "ANIMATED MOVIE"
  ],
  [
    "moana",
    "Moana",
    "ANIMATED MOVIE · ADVENTURE",
    "A determined voyager sails beyond her island to restore its future.",
    "A musical ocean adventure about identity and bravery.",
    "MO",
    "Movie Adventure",
    "ANIMATED MOVIE"
  ],
  [
    "encanto",
    "Encanto",
    "ANIMATED MOVIE · FANTASY",
    "A young woman searches for her place in a magical family.",
    "A colourful musical story about family expectations.",
    "EN",
    "Movie Fantasy",
    "ANIMATED MOVIE"
  ],
  [
    "zootopia",
    "Zootopia",
    "ANIMATED MOVIE · MYSTERY",
    "A rookie rabbit officer teams up with a fox to solve a city mystery.",
    "A buddy mystery comedy about cooperation.",
    "ZO",
    "Movie Mystery",
    "ANIMATED MOVIE"
  ],
  [
    "big-hero-6",
    "Big Hero 6",
    "ANIMATED MOVIE · ACTION",
    "A young robotics genius and his friends form a high-tech hero team.",
    "A superhero adventure about invention and friendship.",
    "BH",
    "Movie Action",
    "ANIMATED MOVIE"
  ],
  [
    "the-mitchells-vs-the-machines",
    "The Mitchells vs. the Machines",
    "ANIMATED MOVIE · COMEDY",
    "A quirky family must work together during a robot uprising.",
    "A high-energy family comedy about connection.",
    "MV",
    "Movie Comedy",
    "ANIMATED MOVIE"
  ],
  [
    "the-bad-guys",
    "The Bad Guys",
    "ANIMATED MOVIE · COMEDY",
    "A crew of animal criminals attempts to change its reputation.",
    "A stylish heist comedy about second chances.",
    "BG",
    "Movie Comedy",
    "ANIMATED MOVIE"
  ],
  [
    "puss-in-boots-the-last-wish",
    "Puss in Boots: The Last Wish",
    "ANIMATED MOVIE · ADVENTURE",
    "A fearless cat seeks a way to restore his lost lives.",
    "A witty fantasy adventure about courage and purpose.",
    "PB",
    "Movie Adventure",
    "ANIMATED MOVIE"
  ],
  [
    "shrek",
    "Shrek",
    "ANIMATED MOVIE · COMEDY",
    "An ogre’s quiet life changes when fairy-tale characters arrive in his swamp.",
    "A comic fantasy about friendship and acceptance.",
    "SH",
    "Movie Comedy",
    "ANIMATED MOVIE"
  ],
  [
    "shrek-2",
    "Shrek 2",
    "ANIMATED MOVIE · COMEDY",
    "A newly married ogre visits his in-laws and faces unexpected complications.",
    "A fairy-tale comedy about family and identity.",
    "S2",
    "Movie Comedy",
    "ANIMATED MOVIE"
  ],
  [
    "the-secret-life-of-pets",
    "The Secret Life of Pets",
    "ANIMATED MOVIE · COMEDY",
    "Pets discover a busy world beyond their owners’ homes.",
    "A playful comedy about friendship and adventure.",
    "SLP",
    "Movie Comedy",
    "ANIMATED MOVIE"
  ],
  [
    "despicable-me",
    "Despicable Me",
    "ANIMATED MOVIE · COMEDY",
    "A supervillain’s plans change when three children enter his life.",
    "A family comedy about unexpected affection.",
    "DM",
    "Movie Comedy",
    "ANIMATED MOVIE"
  ],
  [
    "howl-s-moving-castle",
    "Howl’s Moving Castle",
    "ANIMATED MOVIE · FANTASY",
    "A young woman enters a moving magical castle after a mysterious spell.",
    "A richly imagined fantasy about love and courage.",
    "HM",
    "Movie Fantasy",
    "ANIMATED MOVIE"
  ]
];
const phaseTwoCartoonIds = new Set(phaseTwoCatalogue.filter(item => item[7] === "CARTOON").map(item => item[0]));
phaseTwoCatalogue.forEach(item => expandedCatalogue.push(item.slice(0, 7)));

const posterPalettes = [
  "radial-gradient(circle at 50% 35%,#ffb34d,#a52d35 48%,#171020 88%)",
  "radial-gradient(circle at 50% 35%,#f5a34a,#b44b21 48%,#171020 88%)",
  "radial-gradient(circle at 50% 35%,#b6a5ff,#4d368e 48%,#111020 88%)",
  "radial-gradient(circle at 50% 35%,#65d8ff,#245a9c 48%,#111020 88%)",
  "radial-gradient(circle at 50% 35%,#f6d46b,#a84a3b 48%,#171020 88%)",
  "radial-gradient(circle at 50% 35%,#75d6ad,#246b67 48%,#101b22 88%)"
];
expandedCatalogue.forEach(([id,title,genre,description,about,symbol,genres], index) => {
  descriptions[id] = {
    title, genre, description, about, symbol,
    posterClass: "poster-extra",
    posterStyle: posterPalettes[index % posterPalettes.length],
    mediaType: genre.includes("ANIMATED MOVIE") ? "ANIMATED MOVIE" :
      (phaseTwoCartoonIds.has(id) || ["pokemon","beyblade","doraemon","shin-chan","ninja-hattori","ben-10","tom-and-jerry","oggy-and-the-cockroaches","courage-the-cowardly-dog","spongebob-squarepants","adventure-time","gravity-falls","avatar-the-last-airbender"].includes(id) ? "CARTOON" : "ANIME"),
    filterGenres: genres
  };
});
function addPhaseTwoTypeFilters() {
  const row = document.getElementById("genres");
  if (!row || row.dataset.phaseTwoReady === "yes") return;
  row.dataset.phaseTwoReady = "yes";
  const types = [["ANIME","Anime"],["CARTOON","Cartoons"],["ANIMATED","Movies"]];
  types.forEach(([value,label]) => {
    const button = document.createElement("button");
    button.className = "genre";
    button.dataset.genre = value;
    button.textContent = label;
    row.appendChild(button);
  });
}

function addExpandedCatalogueCards() {
  const grid = document.getElementById("animeGrid");
  if (!grid) return;
  expandedCatalogue.forEach(([id,title,genre,description,about,symbol,genres], index) => {
    if (grid.querySelector(`[data-id="${id}"]`)) return;
    const item = descriptions[id];
    const card = document.createElement("button");
    card.type = "button";
    card.className = "anime-card";
    card.dataset.id = id;
    card.dataset.title = title;
    card.dataset.genre = `${genres} ${item.mediaType}`;
    card.innerHTML = `<div class="poster poster-extra" style="background:${item.posterStyle}">
      <span class="poster-symbol">${symbol}</span><span class="poster-tag">${item.mediaType}</span>
    </div><span class="card-meta">${genre}</span><strong>${title}</strong><small>${description}</small>`;
    card.addEventListener("click", () => openDetail(id));
    grid.appendChild(card);
  });
  document.querySelectorAll("#animeGrid .anime-card").forEach(card => {
    if (!["CARTOON","ANIMATED"].some(type => (card.dataset.genre || "").split(/\s+/).includes(type))) {
      card.dataset.genre = `${card.dataset.genre || ""} ANIME`.trim();
    }
  });
  addPhaseTwoTypeFilters();
}

const dragonBallEpisodesData = {
  "1": {
    "title": "The Secret of the Dragon Balls",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "Bulma's Dragon Radar leads her into the mountains where she meets Goku, a strong boy with a tail who treasures his grandfather's Four-Star Dragon Ball."
  },
  "2": {
    "title": "The Emperor's Quest",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "Goku and Bulma camp out as Emperor Pilaf's henchmen Mai and Shu begin tracking the Dragon Balls, and Goku helps a giant sea turtle return to the ocean."
  },
  "3": {
    "title": "The Nimbus Cloud of Roshi",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "After Goku helps the sea turtle reach the sea, Master Roshi rewards Goku's kindness with the Nimbus Cloud (Kinto-Un) and gives Bulma a Dragon Ball."
  },
  "4": {
    "title": "Oolong the Terrible",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "In a village terrorized by a shape-shifting pig named Oolong, Goku steps in to rescue the townsfolk and recruit Oolong's transformation ability."
  },
  "5": {
    "title": "Yamcha the Desert Bandit",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "Running low on fuel in the desert, Goku, Bulma, and Oolong cross paths with desert bandit Yamcha and his loyal companion Puar."
  },
  "6": {
    "title": "Keep an Eye on the Dragon Balls",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "While camping under the night sky, the group keeps watch over their Dragon Balls as rivals and sneaky plans threaten their progress."
  },
  "7": {
    "title": "The Ox King on Fire Mountain",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "The search leads to Fire Mountain, where the towering Ox-King guards a Dragon Ball amidst blazing flames and Goku's old friend Chi-Chi appears."
  },
  "8": {
    "title": "The Kamehameha Wave",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "Goku and Chi-Chi visit Master Roshi to borrow the Bansho Fan, leading to Roshi's iconic Kamehameha wave that puts out Fire Mountain's blaze."
  },
  "9": {
    "title": "Boss Rabbit's Magic Touch",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "Arriving in a town ruled by Monster Carrot, Bulma is turned into a carrot before Goku uses his Power Pole to defeat the gang and send them to the moon."
  },
  "10": {
    "title": "The Dragon Balls are Stolen!",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "With six Dragon Balls gathered and the seventh in sight, Emperor Pilaf's forces ambush the group and steal their collection."
  },
  "11": {
    "title": "The Penalty is Pinball",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "Trapped inside Emperor Pilaf's castle maze, Goku and his friends dodge giant pinballs and race to stop Pilaf from summoning Shenron."
  },
  "12": {
    "title": "A Wish to the Eternal Dragon",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "Pilaf summons the Eternal Dragon Shenron, but Oolong slips in a quick wish before Pilaf can claim world domination, scattering the Dragon Balls."
  },
  "13": {
    "title": "The Legend of Goku",
    "season": 1,
    "seasonName": "Emperor Pilaf Saga",
    "description": "Gazing at the full moon inside Pilaf's trap, Goku transforms into a giant Great Ape, causing massive chaos before his tail is cut to restore him."
  },
  "14": {
    "title": "Goku's Rival",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 14 (21st World Martial Arts Tournament, Season 2), \"Goku's Rival\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "15": {
    "title": "Look Out for Launch",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 15 (21st World Martial Arts Tournament, Season 2), \"Look Out for Launch\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "16": {
    "title": "Find that Stone!",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 16 (21st World Martial Arts Tournament, Season 2), \"Find that Stone!\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "17": {
    "title": "Milk Delivery",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 17 (21st World Martial Arts Tournament, Season 2), \"Milk Delivery\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "18": {
    "title": "The Turtle Hermit Way",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 18 (21st World Martial Arts Tournament, Season 2), \"The Turtle Hermit Way\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "19": {
    "title": "The Tournament Begins",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 19 (21st World Martial Arts Tournament, Season 2), \"The Tournament Begins\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "20": {
    "title": "Elimination Round",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 20 (21st World Martial Arts Tournament, Season 2), \"Elimination Round\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "21": {
    "title": "Smells Like Trouble",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 21 (21st World Martial Arts Tournament, Season 2), \"Smells Like Trouble\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "22": {
    "title": "Quarterfinals Continue",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 22 (21st World Martial Arts Tournament, Season 2), \"Quarterfinals Continue\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "23": {
    "title": "Monster Beast Giran",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 23 (21st World Martial Arts Tournament, Season 2), \"Monster Beast Giran\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "24": {
    "title": "Krillin's Frantic Attack!",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 24 (21st World Martial Arts Tournament, Season 2), \"Krillin's Frantic Attack!\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "25": {
    "title": "Danger From Above",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 25 (21st World Martial Arts Tournament, Season 2), \"Danger From Above\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "26": {
    "title": "The Grand Finals",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 26 (21st World Martial Arts Tournament, Season 2), \"The Grand Finals\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "27": {
    "title": "Number One Under the Moon?",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 27 (21st World Martial Arts Tournament, Season 2), \"Number One Under the Moon?\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "28": {
    "title": "The Final Blow",
    "season": 2,
    "seasonName": "21st World Martial Arts Tournament",
    "description": "In Episode 28 (21st World Martial Arts Tournament, Season 2), \"The Final Blow\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the 21st World Martial Arts Tournament."
  },
  "29": {
    "title": "The Roaming Lake",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 29 (Red Ribbon Army Saga, Season 3), \"The Roaming Lake\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "30": {
    "title": "Pilaf and the Mystery Force",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 30 (Red Ribbon Army Saga, Season 3), \"Pilaf and the Mystery Force\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "31": {
    "title": "Wedding Plans?",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 31 (Red Ribbon Army Saga, Season 3), \"Wedding Plans?\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "32": {
    "title": "The Flying Fortress \u2013 Vanished!",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 32 (Red Ribbon Army Saga, Season 3), \"The Flying Fortress \u2013 Vanished!\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "33": {
    "title": "The Legend of a Dragon",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 33 (Red Ribbon Army Saga, Season 3), \"The Legend of a Dragon\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "34": {
    "title": "Cruel General Red",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 34 (Red Ribbon Army Saga, Season 3), \"Cruel General Red\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "35": {
    "title": "Cold Reception",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 35 (Red Ribbon Army Saga, Season 3), \"Cold Reception\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "36": {
    "title": "Major Metallitron",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 36 (Red Ribbon Army Saga, Season 3), \"Major Metallitron\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "37": {
    "title": "Ninja Murasaki is Coming!",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 37 (Red Ribbon Army Saga, Season 3), \"Ninja Murasaki is Coming!\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "38": {
    "title": "Five Murasakis",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 38 (Red Ribbon Army Saga, Season 3), \"Five Murasakis\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "39": {
    "title": "Mysterious Android No. 8",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 39 (Red Ribbon Army Saga, Season 3), \"Mysterious Android No. 8\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "40": {
    "title": "Horrifying Buyon",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 40 (Red Ribbon Army Saga, Season 3), \"Horrifying Buyon\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "41": {
    "title": "The Fall of Muscle Tower",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 41 (Red Ribbon Army Saga, Season 3), \"The Fall of Muscle Tower\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "42": {
    "title": "The Secret of Dr. Flappe",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 42 (Red Ribbon Army Saga, Season 3), \"The Secret of Dr. Flappe\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "43": {
    "title": "A Trip to the City",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 43 (Red Ribbon Army Saga, Season 3), \"A Trip to the City\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "44": {
    "title": "Master Thief, Hasky",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 44 (Red Ribbon Army Saga, Season 3), \"Master Thief, Hasky\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "45": {
    "title": "Danger in the Air",
    "season": 3,
    "seasonName": "Red Ribbon Army Saga",
    "description": "In Episode 45 (Red Ribbon Army Saga, Season 3), \"Danger in the Air\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Red Ribbon Army Saga."
  },
  "46": {
    "title": "Bulma's Bad Day",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 46 (General Blue Saga, Season 4), \"Bulma's Bad Day\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "47": {
    "title": "Kame House: Found!",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 47 (General Blue Saga, Season 4), \"Kame House: Found!\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "48": {
    "title": "General Blue Attacks",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 48 (General Blue Saga, Season 4), \"General Blue Attacks\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "49": {
    "title": "The Trap is Sprung",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 49 (General Blue Saga, Season 4), \"The Trap is Sprung\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "50": {
    "title": "The Pirate Treasure",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 50 (General Blue Saga, Season 4), \"The Pirate Treasure\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "51": {
    "title": "Beware of Robot",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 51 (General Blue Saga, Season 4), \"Beware of Robot\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "52": {
    "title": "Treasure Found",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 52 (General Blue Saga, Season 4), \"Treasure Found\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "53": {
    "title": "Blue, Black and Blue",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 53 (General Blue Saga, Season 4), \"Blue, Black and Blue\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "54": {
    "title": "Escape From Pirate Cave",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 54 (General Blue Saga, Season 4), \"Escape From Pirate Cave\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "55": {
    "title": "Penguin Village",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 55 (General Blue Saga, Season 4), \"Penguin Village\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "56": {
    "title": "Arale vs. Blue",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 56 (General Blue Saga, Season 4), \"Arale vs. Blue\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "57": {
    "title": "Showdown at Penguin Village",
    "season": 4,
    "seasonName": "General Blue Saga",
    "description": "In Episode 57 (General Blue Saga, Season 4), \"Showdown at Penguin Village\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the General Blue Saga."
  },
  "58": {
    "title": "The Land of Korin",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 58 (Commander Red Saga, Season 5), \"The Land of Korin\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "59": {
    "title": "The Notorious Mercenary",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 59 (Commander Red Saga, Season 5), \"The Notorious Mercenary\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "60": {
    "title": "The Mercenary Strikes",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 60 (Commander Red Saga, Season 5), \"The Mercenary Strikes\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "61": {
    "title": "Korin Tower",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 61 (Commander Red Saga, Season 5), \"Korin Tower\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "62": {
    "title": "The Sacred Water",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 62 (Commander Red Saga, Season 5), \"The Sacred Water\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "63": {
    "title": "The Return of Goku",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 63 (Commander Red Saga, Season 5), \"The Return of Goku\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "64": {
    "title": "The Last of Mercenary Tao",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 64 (Commander Red Saga, Season 5), \"The Last of Mercenary Tao\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "65": {
    "title": "Confront the Red Ribbon Army",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 65 (Commander Red Saga, Season 5), \"Confront the Red Ribbon Army\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "66": {
    "title": "Duel at Red Ribbon HQ",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 66 (Commander Red Saga, Season 5), \"Duel at Red Ribbon HQ\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "67": {
    "title": "The End of Commander Red",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 67 (Commander Red Saga, Season 5), \"The End of Commander Red\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "68": {
    "title": "The Last Dragon Ball",
    "season": 5,
    "seasonName": "Commander Red Saga",
    "description": "In Episode 68 (Commander Red Saga, Season 5), \"The Last Dragon Ball\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Commander Red Saga."
  },
  "69": {
    "title": "Fortuneteller Baba's Fighters",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 69 (Fortuneteller Baba Saga, Season 6), \"Fortuneteller Baba's Fighters\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "70": {
    "title": "We Are the Five Warriors",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 70 (Fortuneteller Baba Saga, Season 6), \"We Are the Five Warriors\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "71": {
    "title": "Bloody Battle",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 71 (Fortuneteller Baba Saga, Season 6), \"Bloody Battle\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "72": {
    "title": "Goku's Turn",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 72 (Fortuneteller Baba Saga, Season 6), \"Goku's Turn\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "73": {
    "title": "The Devilmite Beam",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 73 (Fortuneteller Baba Saga, Season 6), \"The Devilmite Beam\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "74": {
    "title": "The Mysterious Fifth Man",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 74 (Fortuneteller Baba Saga, Season 6), \"The Mysterious Fifth Man\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "75": {
    "title": "A Clash of Rivals",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 75 (Fortuneteller Baba Saga, Season 6), \"A Clash of Rivals\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "76": {
    "title": "True Colors of the Masked Man",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 76 (Fortuneteller Baba Saga, Season 6), \"True Colors of the Masked Man\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "77": {
    "title": "Baba's Strategy",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 77 (Fortuneteller Baba Saga, Season 6), \"Baba's Strategy\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "78": {
    "title": "The Dragon Ball Recovered",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 78 (Fortuneteller Baba Saga, Season 6), \"The Dragon Ball Recovered\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "79": {
    "title": "Gold and Silver",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 79 (Fortuneteller Baba Saga, Season 6), \"Gold and Silver\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "80": {
    "title": "A Friendly Match",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 80 (Fortuneteller Baba Saga, Season 6), \"A Friendly Match\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "81": {
    "title": "Goku Goes to Demon Land",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 81 (Fortuneteller Baba Saga, Season 6), \"Goku Goes to Demon Land\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "82": {
    "title": "The Rampaging Monster",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 82 (Fortuneteller Baba Saga, Season 6), \"The Rampaging Monster\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "83": {
    "title": "Which Way to Papaya Island?",
    "season": 6,
    "seasonName": "Fortuneteller Baba Saga",
    "description": "In Episode 83 (Fortuneteller Baba Saga, Season 6), \"Which Way to Papaya Island?\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Fortuneteller Baba Saga."
  },
  "84": {
    "title": "Rival Martial Arts Schools",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 84 (Tien Shinhan Saga, Season 7), \"Rival Martial Arts Schools\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "85": {
    "title": "Survive the Preliminaries",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 85 (Tien Shinhan Saga, Season 7), \"Survive the Preliminaries\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shin