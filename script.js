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
    "description": "In Episode 85 (Tien Shinhan Saga, Season 7), \"Survive the Preliminaries\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "86": {
    "title": "Eight Finalists",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 86 (Tien Shinhan Saga, Season 7), \"Eight Finalists\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "87": {
    "title": "Yamcha vs. Tien Shinhan",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 87 (Tien Shinhan Saga, Season 7), \"Yamcha vs. Tien Shinhan\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "88": {
    "title": "Yamcha's Tough Battle",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 88 (Tien Shinhan Saga, Season 7), \"Yamcha's Tough Battle\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "89": {
    "title": "Full Moon's Terror",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 89 (Tien Shinhan Saga, Season 7), \"Full Moon's Terror\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "90": {
    "title": "The Dodon Ray",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 90 (Tien Shinhan Saga, Season 7), \"The Dodon Ray\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "91": {
    "title": "A Plan of Deception",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 91 (Tien Shinhan Saga, Season 7), \"A Plan of Deception\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "92": {
    "title": "Goku Takes the Stage",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 92 (Tien Shinhan Saga, Season 7), \"Goku Takes the Stage\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "93": {
    "title": "Tien Shinhan's Decision",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 93 (Tien Shinhan Saga, Season 7), \"Tien Shinhan's Decision\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "94": {
    "title": "Goodbye, Tien Shinhan",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 94 (Tien Shinhan Saga, Season 7), \"Goodbye, Tien Shinhan\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "95": {
    "title": "Goku vs. Jackie Chun",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 95 (Tien Shinhan Saga, Season 7), \"Goku vs. Jackie Chun\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "96": {
    "title": "Jackie Chun Steps Down",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 96 (Tien Shinhan Saga, Season 7), \"Jackie Chun Steps Down\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "97": {
    "title": "Final Match: Goku vs. Tien Shinhan",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 97 (Tien Shinhan Saga, Season 7), \"Final Match: Goku vs. Tien Shinhan\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "98": {
    "title": "Victory or Defeat",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 98 (Tien Shinhan Saga, Season 7), \"Victory or Defeat\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "99": {
    "title": "Tien's Insurrection",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 99 (Tien Shinhan Saga, Season 7), \"Tien's Insurrection\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "100": {
    "title": "The Spirit Cannon",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 100 (Tien Shinhan Saga, Season 7), \"The Spirit Cannon\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "101": {
    "title": "The Fallen",
    "season": 7,
    "seasonName": "Tien Shinhan Saga",
    "description": "In Episode 101 (Tien Shinhan Saga, Season 7), \"The Fallen\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Tien Shinhan Saga."
  },
  "102": {
    "title": "Enter King Piccolo",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 102 (King Piccolo Saga, Season 8), \"Enter King Piccolo\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "103": {
    "title": "Tambourine Attacks!",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 103 (King Piccolo Saga, Season 8), \"Tambourine Attacks!\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "104": {
    "title": "Mark of the Demon",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 104 (King Piccolo Saga, Season 8), \"Mark of the Demon\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "105": {
    "title": "Here Comes Yajirobe",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 105 (King Piccolo Saga, Season 8), \"Here Comes Yajirobe\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "106": {
    "title": "Terrible Tambourine",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 106 (King Piccolo Saga, Season 8), \"Terrible Tambourine\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "107": {
    "title": "Tien's Atonement",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 107 (King Piccolo Saga, Season 8), \"Tien's Atonement\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "108": {
    "title": "Goku's Revenge",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 108 (King Piccolo Saga, Season 8), \"Goku's Revenge\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "109": {
    "title": "Goku vs. King Piccolo",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 109 (King Piccolo Saga, Season 8), \"Goku vs. King Piccolo\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "110": {
    "title": "Piccolo Closes In",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 110 (King Piccolo Saga, Season 8), \"Piccolo Closes In\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "111": {
    "title": "Roshi's Gambit",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 111 (King Piccolo Saga, Season 8), \"Roshi's Gambit\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "112": {
    "title": "King Piccolo's Wish",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 112 (King Piccolo Saga, Season 8), \"King Piccolo's Wish\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "113": {
    "title": "Siege on Chow Castle",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 113 (King Piccolo Saga, Season 8), \"Siege on Chow Castle\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "114": {
    "title": "Conquest and Power",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 114 (King Piccolo Saga, Season 8), \"Conquest and Power\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "115": {
    "title": "Awaken Darkness",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 115 (King Piccolo Saga, Season 8), \"Awaken Darkness\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "116": {
    "title": "A Taste of Destiny",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 116 (King Piccolo Saga, Season 8), \"A Taste of Destiny\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "117": {
    "title": "The Ultimate Sacrifice",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 117 (King Piccolo Saga, Season 8), \"The Ultimate Sacrifice\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "118": {
    "title": "Prelude to Vengeance",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 118 (King Piccolo Saga, Season 8), \"Prelude to Vengeance\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "119": {
    "title": "A Collision of Power",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 119 (King Piccolo Saga, Season 8), \"A Collision of Power\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "120": {
    "title": "Goku's Fury",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 120 (King Piccolo Saga, Season 8), \"Goku's Fury\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "121": {
    "title": "The Biggest Crisis",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 121 (King Piccolo Saga, Season 8), \"The Biggest Crisis\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "122": {
    "title": "Final Showdown",
    "season": 8,
    "seasonName": "King Piccolo Saga",
    "description": "In Episode 122 (King Piccolo Saga, Season 8), \"Final Showdown\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the King Piccolo Saga."
  },
  "123": {
    "title": "The Secret of the Staff",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 123 (Piccolo Jr. Saga, Season 9), \"The Secret of the Staff\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "124": {
    "title": "Temple Above the Clouds",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 124 (Piccolo Jr. Saga, Season 9), \"Temple Above the Clouds\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "125": {
    "title": "Earth's Guardian Emerges",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 125 (Piccolo Jr. Saga, Season 9), \"Earth's Guardian Emerges\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "126": {
    "title": "Shenron Returns",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 126 (Piccolo Jr. Saga, Season 9), \"Shenron Returns\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "127": {
    "title": "Faster Than Lightning",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 127 (Piccolo Jr. Saga, Season 9), \"Faster Than Lightning\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "128": {
    "title": "Quiet Like the Sky",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 128 (Piccolo Jr. Saga, Season 9), \"Quiet Like the Sky\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "129": {
    "title": "The Time Chamber",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 129 (Piccolo Jr. Saga, Season 9), \"The Time Chamber\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "130": {
    "title": "Goku's Doll",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 130 (Piccolo Jr. Saga, Season 9), \"Goku's Doll\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "131": {
    "title": "Walking Their Own Ways",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 131 (Piccolo Jr. Saga, Season 9), \"Walking Their Own Ways\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "132": {
    "title": "Hotter than Lava",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 132 (Piccolo Jr. Saga, Season 9), \"Hotter than Lava\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "133": {
    "title": "Changes",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 133 (Piccolo Jr. Saga, Season 9), \"Changes\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "134": {
    "title": "The World Martial Arts Tournament",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 134 (Piccolo Jr. Saga, Season 9), \"The World Martial Arts Tournament\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "135": {
    "title": "The Eight Chosen",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 135 (Piccolo Jr. Saga, Season 9), \"The Eight Chosen\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "136": {
    "title": "The Terror of Mercenary Tao",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 136 (Piccolo Jr. Saga, Season 9), \"The Terror of Mercenary Tao\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "137": {
    "title": "Goku's Marriage",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 137 (Piccolo Jr. Saga, Season 9), \"Goku's Marriage\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "138": {
    "title": "The Mysterious Hero",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 138 (Piccolo Jr. Saga, Season 9), \"The Mysterious Hero\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "139": {
    "title": "A Rematch Years Later",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 139 (Piccolo Jr. Saga, Season 9), \"A Rematch Years Later\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "140": {
    "title": "Goku's True Strength",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 140 (Piccolo Jr. Saga, Season 9), \"Goku's True Strength\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "141": {
    "title": "Four Witches",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 141 (Piccolo Jr. Saga, Season 9), \"Four Witches\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "142": {
    "title": "Which One is Which?",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 142 (Piccolo Jr. Saga, Season 9), \"Which One is Which?\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "143": {
    "title": "Battle for Fate",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 143 (Piccolo Jr. Saga, Season 9), \"Battle for Fate\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "144": {
    "title": "The Super Kamehameha",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 144 (Piccolo Jr. Saga, Season 9), \"The Super Kamehameha\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "145": {
    "title": "Piccolo Jr.'s Giant Form",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 145 (Piccolo Jr. Saga, Season 9), \"Piccolo Jr.'s Giant Form\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "146": {
    "title": "Goku's Ingenuity",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 146 (Piccolo Jr. Saga, Season 9), \"Goku's Ingenuity\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "147": {
    "title": "A Desperate Struggle",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 147 (Piccolo Jr. Saga, Season 9), \"A Desperate Struggle\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "148": {
    "title": "The Ultimate Clash",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 148 (Piccolo Jr. Saga, Season 9), \"The Ultimate Clash\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "149": {
    "title": "Fire in the Sky",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 149 (Piccolo Jr. Saga, Season 9), \"Fire in the Sky\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "150": {
    "title": "The Final Attack",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 150 (Piccolo Jr. Saga, Season 9), \"The Final Attack\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "151": {
    "title": "Champion of the World",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 151 (Piccolo Jr. Saga, Season 9), \"Champion of the World\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "152": {
    "title": "Mystery of the Dark World",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 152 (Piccolo Jr. Saga, Season 9), \"Mystery of the Dark World\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  },
  "153": {
    "title": "The End, The Beginning",
    "season": 9,
    "seasonName": "Piccolo Jr. Saga",
    "description": "In Episode 153 (Piccolo Jr. Saga, Season 9), \"The End, The Beginning\" continues Goku's adventure as he faces new challenges, rivals, and turning points in the Piccolo Jr. Saga."
  }
};

const dragonBallEpisodes = Object.fromEntries(
  Object.entries(dragonBallEpisodesData).map(([ep, info]) => [Number(ep), info.title])
);

function getDragonBallEpisodeTitle(episodeNumber) {
  const entry = dragonBallEpisodesData[episodeNumber];
  return entry ? entry.title : `Episode ${episodeNumber}`;
}

function getDragonBallEpisodeDetails(episodeNumber) {
  const num = Number(episodeNumber);
  const entry = dragonBallEpisodesData[num];
  if (entry) {
    return {
      episode: num,
      title: entry.title,
      season: entry.season,
      seasonName: entry.seasonName,
      description: entry.description
    };
  }
  return {
    episode: num,
    title: `Episode ${num}`,
    season: 1,
    seasonName: "Emperor Pilaf Saga",
    description: `Episode ${num} of the original Dragon Ball series.`
  };
}

const dragonBallSeasons = [
  { name: "Emperor Pilaf Saga", start: 1, count: 13 },
  { name: "21st World Martial Arts Tournament", start: 14, count: 15 },
  { name: "Red Ribbon Army Saga", start: 29, count: 17 },
  { name: "General Blue Saga", start: 46, count: 12 },
  { name: "Commander Red Saga", start: 58, count: 11 },
  { name: "Fortuneteller Baba Saga", start: 69, count: 15 },
  { name: "Tien Shinhan Saga", start: 84, count: 18 },
  { name: "King Piccolo Saga", start: 102, count: 21 },
  { name: "Piccolo Jr. Saga", start: 123, count: 31 }
];

const WATCHLIST_KEY = "devanAnimeWatchlist";
let activeDragonBallSeason = 0;
let currentWatchEpisode = 1;
let selectedDetailEpisode = null;
let activeAnimeId = "dragon-ball";
let currentGenericEpisode = 1;
let currentGenericEpisodeTitle = "";
let genericEpisodePage = 1;
let genericEpisodeHasNext = false;
let genericEpisodeLoading = false;
let genericEpisodeCache = new Map();
let activeGenre = "All";
let searchTerm = "";

const homeView = document.getElementById("homeView");
const detailView = document.getElementById("detailView");
const watchView = document.getElementById("watchView");
const toast = document.getElementById("toast");
const animeVideo = document.getElementById("animeVideo");

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2400);
}

function getWatchlist() {
  try {
    const saved = JSON.parse(localStorage.getItem(WATCHLIST_KEY) || "[]");
    return Array.isArray(saved) ? saved.filter(id => descriptions[id]) : [];
  } catch (error) {
    return [];
  }
}

function saveWatchlist(list) {
  try {
    localStorage.setItem(WATCHLIST_KEY, JSON.stringify([...new Set(list)]));
    return true;
  } catch (error) {
    showToast("Browser storage is unavailable on this device.");
    return false;
  }
}

function setVisiblePage(page) {
  if (homeView) homeView.hidden = page !== "home";
  if (detailView) detailView.hidden = page !== "detail";
  if (watchView) watchView.hidden = page !== "watch";
  document.querySelectorAll(".mobile-bottom-nav a").forEach(link => {
    link.classList.toggle("active", page === "home" && link.id === "mobileHome");
  });
}

function openEpisodeDetail(episodeNumber) {
  const details = getDragonBallEpisodeDetails(episodeNumber);
  selectedDetailEpisode = details.episode;

  const panel = document.getElementById("episodeDetailPanel");
  const badge = document.getElementById("epDetailBadge");
  const title = document.getElementById("epDetailTitle");
  const desc = document.getElementById("epDetailDesc");
  const watchBtn = document.getElementById("epDetailWatchBtn");

  if (!panel || !badge || !title || !desc) return;
  badge.textContent = `EPISODE ${details.episode} · SEASON ${details.season} (${details.seasonName.toUpperCase()})`;
  title.textContent = details.title;
  desc.textContent = details.description;
  if (watchBtn) {
    watchBtn.dataset.episode = String(details.episode);
  }
  panel.hidden = false;
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function closeEpisodeDetail() {
  selectedDetailEpisode = null;
  const panel = document.getElementById("episodeDetailPanel");
  if (panel) panel.hidden = true;
}

function openDetail(id, addHistory = true) {
  const item = descriptions[id];
  if (!item) return;

  document.getElementById("detailTitle").textContent = item.title;
  document.getElementById("detailGenre").textContent = item.genre;
  document.getElementById("detailSymbol").textContent = item.symbol;
  document.getElementById("detailDescription").textContent = item.description;
  document.getElementById("detailAbout").textContent = item.about;

  activeAnimeId = id;
  try { localStorage.setItem("devanAnimeCurrentId", id); } catch {}
  const episodeSection = document.getElementById("dragonBallEpisodes");
  const genericSection = document.getElementById("genericEpisodes");
  if (episodeSection) episodeSection.hidden = id !== "dragon-ball";
  if (genericSection) genericSection.hidden = id === "dragon-ball";

  if (id === "dragon-ball") {
    activeDragonBallSeason = 0;
    closeEpisodeDetail();
    renderDragonBallSeasons();
  }

  if (id !== "dragon-ball") {
    genericEpisodePage = 1;
    renderGenericEpisodeGuide(id, true);
  }

  const poster = document.getElementById("detailPoster");
  if (poster) {
    poster.className = "detail-poster " +
      (id === "naruto" ? "poster-naruto" :
       id === "one-piece" ? "poster-piece" :
       id === "attack-on-titan" ? "poster-titan" : "poster-dragon");
    poster.style.backgroundImage = item.posterImage ? `linear-gradient(180deg, transparent, rgba(8,7,18,.25)), url("${item.posterImage}")` : "";
    poster.style.backgroundSize = item.posterImage ? "cover" : "";
    poster.style.backgroundPosition = item.posterImage ? "center" : "";
  }

  const saveBtn = document.getElementById("saveBtn");
  if (saveBtn) {
    const isSaved = getWatchlist().includes(id);
    saveBtn.textContent = isSaved ? "✓ IN MY LIST" : "＋ MY LIST";
  }

  setVisiblePage("detail");
  if (addHistory) history.pushState({ page: "detail", id }, "", "#" + id);
  window.scrollTo(0, 0);
}

function goHome(addHistory = true) {
  setVisiblePage("home");
  if (addHistory) history.pushState({ page: "home" }, "", location.pathname);
  window.scrollTo(0, 0);
}

function getTotalEpisodes() {
  return dragonBallSeasons.reduce((total, season) => total + season.count, 0);
}

// Generic episode index: Jikan supplies episode metadata only; it never supplies video streams.
function getGenericEpisodeCacheKey(animeId) { return String(animeId || ""); }

async function fetchGenericEpisodes(animeId, page = 1, force = false) {
  const item = descriptions[animeId];
  if (!item || !item.malId) throw new Error("Episode metadata is not available for this title yet.");
  const key = getGenericEpisodeCacheKey(animeId);
  const cached = genericEpisodeCache.get(key) || { episodes: [], pages: new Set(), hasNext: true };
  if (cached.pages.has(page) && !force) return cached;
  const response = await fetch(`https://api.tenrai.org/v1/anime/${item.malId}/episodes?page=${page}`, {
    headers: { "Accept": "application/json" }
  });
  if (!response.ok) throw new Error(`Episode catalogue request failed (${response.status}).`);
  const result = await response.json();
  const received = Array.isArray(result.data) ? result.data : [];
  const merged = page === 1 ? received : [...cached.episodes, ...received];
  const nextCache = {
    episodes: merged,
    pages: new Set([...cached.pages, page]),
    hasNext: Boolean(result.pagination?.has_next_page)
  };
  genericEpisodeCache.set(key, nextCache);
  return nextCache;
}

async function renderGenericEpisodeGuide(animeId, reset = false) {
  const list = document.getElementById("genericEpisodeList");
  const status = document.getElementById("genericEpisodeStatus");
  const count = document.getElementById("genericEpisodeCount");
  const more = document.getElementById("loadMoreGenericEpisodes");
  const item = descriptions[animeId];
  if (!list || !item) return;
  if (reset) {
    list.replaceChildren();
    genericEpisodePage = 1;
    if (status) status.textContent = "Loading episode information…";
    if (count) count.textContent = "Fetching episode titles and numbering…";
    if (more) more.hidden = true;
  }
  if (genericEpisodeLoading) return;
  genericEpisodeLoading = true;
  try {
    const data = await fetchGenericEpisodes(animeId, genericEpisodePage, reset);
    if (activeAnimeId !== animeId) return;
    const episodes = data.episodes || [];
    list.replaceChildren();
    if (!episodes.length) {
      if (status) status.textContent = "No episode entries found.";
      if (count) count.textContent = "This title may not have a public episode list yet.";
      return;
    }
    episodes.forEach(ep => {
      const row = document.createElement("div");
      row.className = "episode-row";
      const number = document.createElement("span");
      number.className = "episode-number";
      number.textContent = String(ep.mal_id || ep.episode || "—").padStart(2, "0");
      const copy = document.createElement("div");
      copy.className = "episode-copy";
      const title = document.createElement("strong");
      title.textContent = ep.title || ep.title_romanji || `Episode ${ep.mal_id || ""}`;
      const meta = document.createElement("small");
      meta.textContent = `EPISODE ${ep.mal_id || "—"}${ep.aired ? ` · ${new Date(ep.aired).toLocaleDateString()}` : ""}`;
      const summary = document.createElement("p");
      summary.className = "episode-summary";
      summary.textContent = ep.synopsis || (ep.filler ? "Filler episode" : ep.recap ? "Recap episode" : "Episode listing from MyAnimeList catalogue.");
      copy.append(title, meta, summary);
      const actions = document.createElement("div");
      actions.className = "episode-actions";
      const watch = document.createElement("button");
      watch.className = "episode-watch";
      watch.type = "button";
      watch.textContent = "OPEN PLAYER ↗";
      watch.addEventListener("click", () => openGenericWatchPage(animeId, Number(ep.mal_id || ep.episode || 1), true, ep.title || ep.title_romanji || ""));
      actions.appendChild(watch);
      row.append(number, copy, actions);
      list.appendChild(row);
    });
    genericEpisodeHasNext = data.hasNext;
    if (status) status.textContent = `${episodes.length} episode entries loaded`;
    if (count) count.textContent = item.episodeCount ? `Catalogue reports ${item.episodeCount} episodes · Showing available episode entries` : "Showing available episode entries";
    if (more) more.hidden = !genericEpisodeHasNext;
  } catch (error) {
    if (status) status.textContent = "Episode list could not be loaded.";
    if (count) count.textContent = error.message || "Please try again later.";
    if (more) more.hidden = true;
    if (!list.children.length) {
      const note = document.createElement("p");
      note.className = "legal-note";
      note.textContent = "This title has no linked MyAnimeList episode index yet. You can still add authorized episode video links from the Devan Anime admin panel.";
      list.appendChild(note);
    }
  } finally {
    genericEpisodeLoading = false;
  }
}

function openGenericWatchPage(animeId, episodeNumber, addHistory = true, episodeTitle = "") {
  const item = descriptions[animeId];
  if (!item) return;
  activeAnimeId = animeId;
  currentGenericEpisode = Number(episodeNumber) || 1;
  currentGenericEpisodeTitle = episodeTitle || (genericEpisodeCache.get(getGenericEpisodeCacheKey(animeId))?.episodes || []).find(ep => Number(ep.mal_id) === currentGenericEpisode)?.title || "";
  setVisiblePage("watch");
  renderGenericWatchPage();
  if (addHistory) history.pushState({ page: "generic-watch", id: animeId, episode: currentGenericEpisode }, "", `#${animeId}-watch-${currentGenericEpisode}`);
  window.scrollTo(0, 0);
}

async function loadGenericAnimeVideo(animeId, episodeNumber) {
  if (!animeVideo) return;
  const requestId = ++videoLoadRequest;
  const note = document.querySelector(".video-test-note");
  try {
    if (note) note.textContent = "Checking for a published authorized video…";
    const response = await fetch(`/api/episodes?anime_id=${encodeURIComponent(animeId)}&episode_number=${encodeURIComponent(episodeNumber)}`, { cache: "no-store" });
    if (!response.ok) throw new Error("No published video is available for this title yet.");
    const data = await response.json();
    const episode = (data.episodes || [])[0];
    if (requestId !== videoLoadRequest) return;
    setEpisodeVideoSources(episode);
  } catch (error) {
    if (requestId !== videoLoadRequest) return;
    animeVideo.pause(); animeVideo.removeAttribute("src"); animeVideo.load();
    if (note) note.textContent = error.message || "No authorized video has been published yet.";
  }
}

function renderGenericWatchPage() {
  const item = descriptions[activeAnimeId];
  if (!item) return;
  const title = document.getElementById("watchAnimeTitle");
  const epTitle = document.getElementById("watchEpisodeTitle");
  const season = document.getElementById("watchSeasonLabel");
  const desc = document.getElementById("watchEpisodeDescription");
  const list = document.getElementById("watchEpisodeList");
  if (title) title.textContent = item.title;
  if (epTitle) epTitle.textContent = currentGenericEpisodeTitle ? `Ep ${currentGenericEpisode}: ${currentGenericEpisodeTitle}` : `Episode ${currentGenericEpisode}`;
  if (season) season.textContent = "Series episode";
  if (desc) desc.textContent = "Episode metadata is provided by the public catalogue. Playback requires an authorized video link.";
  if (list) list.replaceChildren();
  const prev = document.getElementById("prevEpisodeBtn");
  const next = document.getElementById("nextEpisodeBtn");
  if (prev) prev.disabled = currentGenericEpisode <= 1;
  const knownCount = Number(item.episodeCount || 0);
  if (next) next.disabled = knownCount > 0 && currentGenericEpisode >= knownCount;
  loadGenericAnimeVideo(activeAnimeId, currentGenericEpisode);
}

function changeGenericEpisode(direction) {
  const next = currentGenericEpisode + Number(direction);
  if (next < 1) return;
  const item = descriptions[activeAnimeId];
  if (item?.episodeCount && next > Number(item.episodeCount)) return;
  const nextTitle = (genericEpisodeCache.get(getGenericEpisodeCacheKey(activeAnimeId))?.episodes || []).find(ep => Number(ep.mal_id) === next)?.title || "";
  openGenericWatchPage(activeAnimeId, next, true, nextTitle);
}

function openWatchPage(ep, addHistory = true) {
  const episode = Number(ep);
  if (!Number.isInteger(episode) || episode < 1 || episode > getTotalEpisodes()) return;

  currentWatchEpisode = episode;
  setVisiblePage("watch");
  renderWatchPage();

  if (addHistory) {
    history.pushState({ page: "watch", episode }, "", "#dragon-ball-watch");
  }
  window.scrollTo(0, 0);
}

function closeWatchPage() {
  if (history.state && (history.state.page === "watch" || history.state.page === "generic-watch")) {
    history.back();
  } else {
    openDetail(activeAnimeId || "dragon-ball");
  }
}

function changeEpisode(direction) {
  const nextEpisode = currentWatchEpisode + Number(direction);
  if (nextEpisode < 1 || nextEpisode > getTotalEpisodes()) return;
  openWatchPage(nextEpisode);
}

document.getElementById("prevEpisodeBtn")?.addEventListener("click", () => {
  if (activeAnimeId === "dragon-ball") changeEpisode(-1);
  else changeGenericEpisode(-1);
});
document.getElementById("nextEpisodeBtn")?.addEventListener("click", () => {
  if (activeAnimeId === "dragon-ball") changeEpisode(1);
  else changeGenericEpisode(1);
});


let activeEpisodeSources = [];
function setEpisodeVideoSources(episode) {
  const selector = document.getElementById("watchServerSelect");
  const row = document.getElementById("watchServerRow");
  const note = document.querySelector(".video-test-note");
  const raw = Array.isArray(episode?.video_sources) ? episode.video_sources : [];
  const sources = raw.filter(source => source && typeof source.url === "string" && /^https:\/\/[^\s]+$/i.test(source.url));
  if (episode?.video_url && /^https:\/\/[^\s]+$/i.test(episode.video_url) && !sources.some(source => source.url === episode.video_url)) {
    sources.unshift({ name: "Primary server", url: episode.video_url });
  }
  activeEpisodeSources = sources;
  if (selector) {
    selector.replaceChildren();
    sources.forEach((source, index) => {
      const option = document.createElement("option");
      option.value = String(index); option.textContent = source.name || `Server ${index + 1}`;
      selector.append(option);
    });
  }
  if (row) row.hidden = sources.length < 2;
  if (!sources.length) {
    if (animeVideo) { animeVideo.pause(); animeVideo.removeAttribute("src"); animeVideo.load(); }
    if (note) note.textContent = "Episode details are available, but no authorized video server is configured.";
    return false;
  }
  playEpisodeSource(0);
  return true;
}
function playEpisodeSource(index) {
  const source = activeEpisodeSources[Number(index)];
  if (!source || !animeVideo) return;
  animeVideo.pause(); animeVideo.removeAttribute("src");
  animeVideo.src = source.url; animeVideo.load();
  const animeId = activeAnimeId || "dragon-ball";
  const episodeNumber = animeId === "dragon-ball" ? currentWatchEpisode : currentGenericEpisode;
  const progressKey = `devan-watch-${animeId}-${episodeNumber}`;
  animeVideo.addEventListener("loadedmetadata", () => {
    try {
      const saved = Number(localStorage.getItem(progressKey) || 0);
      if (saved > 5 && saved < animeVideo.duration - 10) animeVideo.currentTime = saved;
    } catch {}
  }, { once: true });
  const note = document.querySelector(".video-test-note");
  if (note) note.textContent = `VIDEO SOURCE: ${source.name || `Server ${Number(index) + 1}`} · If it fails, try another server.`;
}
animeVideo?.addEventListener("timeupdate", () => {
  const animeId = activeAnimeId || "dragon-ball";
  const episodeNumber = animeId === "dragon-ball" ? currentWatchEpisode : currentGenericEpisode;
  if (!episodeNumber || !Number.isFinite(animeVideo.currentTime)) return;
  try { localStorage.setItem(`devan-watch-${animeId}-${episodeNumber}`, String(Math.floor(animeVideo.currentTime))); } catch {}
});
animeVideo?.addEventListener("ended", () => {
  if (activeAnimeId === "dragon-ball") {
    if (currentWatchEpisode < getTotalEpisodes()) changeEpisode(1);
  } else {
    const count = Number(descriptions[activeAnimeId]?.episodeCount || 0);
    if (count > 0 && currentGenericEpisode < count) changeGenericEpisode(1);
  }
});
document.getElementById("watchServerSelect")?.addEventListener("change", event => playEpisodeSource(event.target.value));

let videoLoadRequest = 0;

async function loadDragonBallVideo(episodeNumber) {
  if (!animeVideo) return;

  const requestId = ++videoLoadRequest;
  const note = document.querySelector(".video-test-note");

  try {
    if (note) note.textContent = "Loading episode...";

    const response = await fetch(`/api/episodes?anime_id=dragon-ball&episode_number=${encodeURIComponent(episodeNumber)}`, {
      cache: "no-store"
    });

    if (!response.ok) {
      throw new Error("API unavailable");
    }

    const data = await response.json();

    const episode = (data.episodes || [])[0];

    if (requestId !== videoLoadRequest) return;

    if (!episode) {
      setEpisodeVideoSources(null);
      return;
    }
    setEpisodeVideoSources(episode);

  } catch (error) {
    if (requestId !== videoLoadRequest) return;

    animeVideo.pause();
    animeVideo.removeAttribute("src");

    animeVideo.querySelectorAll("source").forEach(source => {
      source.remove();
    });

    animeVideo.load();

    if (note) {
      note.textContent =
        "Could not load episode. Please check the published video URL.";
    }
  }
}
function renderWatchPage() {
  const watchTitle = document.getElementById("watchAnimeTitle");
  if (watchTitle) watchTitle.textContent = "Dragon Ball";
  const details = getDragonBallEpisodeDetails(currentWatchEpisode);
  const seasonIndex = dragonBallSeasons.findIndex(season =>
    currentWatchEpisode >= season.start &&
    currentWatchEpisode < season.start + season.count
  );
  const season = dragonBallSeasons[seasonIndex];
  if (!season) return;

  const title = document.getElementById("watchEpisodeTitle");
  const seasonLabel = document.getElementById("watchSeasonLabel");
  const descEl = document.getElementById("watchEpisodeDescription");
  const list = document.getElementById("watchEpisodeList");
  if (title) title.textContent = `Ep ${currentWatchEpisode}: ${details.title}`;
  if (seasonLabel) seasonLabel.textContent = `Season ${seasonIndex + 1} · ${season.name}`;
  if (descEl) descEl.textContent = details.description;

  if (list) {
    list.innerHTML = Array.from({ length: season.count }, (_, i) => {
      const ep = season.start + i;
      const selected = ep === currentWatchEpisode;
      return `<button class="watch-episode-item${selected ? " active" : ""}"
        type="button" data-episode="${ep}" ${selected ? 'aria-current="true"' : ""}>
        <span>EP ${String(ep).padStart(2, "0")}</span>
        <strong>${getDragonBallEpisodeTitle(ep)}</strong>
        ${selected ? "<small>NOW PLAYING</small>" : ""}
      </button>`;
    }).join("");

    list.querySelectorAll("[data-episode]").forEach(button => {
      button.addEventListener("click", () => openWatchPage(Number(button.dataset.episode)));
    });
  }

  const previous = document.getElementById("prevEpisodeBtn");
  const next = document.getElementById("nextEpisodeBtn");
  if (previous) previous.disabled = currentWatchEpisode === 1;
  if (next) next.disabled = currentWatchEpisode === getTotalEpisodes();

  loadDragonBallVideo(currentWatchEpisode);
}

function renderDragonBallSeasons() {
  const seasonList = document.getElementById("seasonList");
  const episodeList = document.getElementById("episodeList");
  if (!seasonList || !episodeList) return;

  seasonList.innerHTML = dragonBallSeasons.map((season, index) =>
    `<button class="season-btn ${index === activeDragonBallSeason ? "active" : ""}"
      type="button" data-season="${index}">
      <span>SEASON ${index + 1}</span>
      <strong>${season.name}</strong>
      <small>${season.count} Episodes</small>
    </button>`
  ).join("");

  seasonList.querySelectorAll(".season-btn").forEach(button => {
    button.addEventListener("click", () => {
      activeDragonBallSeason = Number(button.dataset.season);
      renderDragonBallSeasons();
      document.getElementById("episodeSeasonTitle")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  const season = dragonBallSeasons[activeDragonBallSeason];
  document.getElementById("episodeSeasonTitle").textContent =
    `Season ${activeDragonBallSeason + 1} — ${season.name}`;
  document.getElementById("episodeCount").textContent = `${season.count} Episodes`;

  episodeList.innerHTML = Array.from({ length: season.count }, (_, i) => {
    const ep = season.start + i;
    const epData = getDragonBallEpisodeDetails(ep);
    const isSelected = selectedDetailEpisode === ep;
    return `<div class="episode-row${isSelected ? " active-episode" : ""}">
      <span class="episode-number">${String(i + 1).padStart(2, "0")}</span>
      <div class="episode-copy">
        <strong>${epData.title}</strong>
        <small>Episode ${ep} · Season ${activeDragonBallSeason + 1}</small>
        <p class="episode-summary">${epData.description}</p>
      </div>
      <div class="episode-actions">
        <button class="episode-info-btn" type="button" data-detail-episode="${ep}">DETAILS</button>
        <button class="episode-watch" type="button" data-episode="${ep}">WATCH ↗</button>
      </div>
    </div>`;
  }).join("");

  episodeList.querySelectorAll("[data-detail-episode]").forEach(button => {
    button.addEventListener("click", () => openEpisodeDetail(Number(button.dataset.detailEpisode)));
  });

  episodeList.querySelectorAll(".episode-watch").forEach(button => {
    button.addEventListener("click", () => openWatchPage(Number(button.dataset.episode)));
  });
}

document.getElementById("refreshGenericEpisodes")?.addEventListener("click", () => {
  if (activeAnimeId && activeAnimeId !== "dragon-ball") renderGenericEpisodeGuide(activeAnimeId, true);
});
document.getElementById("loadMoreGenericEpisodes")?.addEventListener("click", () => {
  if (genericEpisodeLoading || !genericEpisodeHasNext) return;
  genericEpisodePage += 1;
  renderGenericEpisodeGuide(activeAnimeId, false);
});

document.getElementById("closeEpisodeDetailBtn")?.addEventListener("click", closeEpisodeDetail);
document.getElementById("epDetailWatchBtn")?.addEventListener("click", event => {
  const ep = Number(event.currentTarget.dataset.episode || selectedDetailEpisode || 1);
  openWatchPage(ep);
});

let currentAnimePage = 1;
const getAnimeCardsPerPage = () => window.matchMedia("(max-width: 600px)").matches ? 4 : 8;

function applyAnimeFilters() {
  const cards = [...document.querySelectorAll("#animeGrid .anime-card")];
  const matchingCards = cards.filter(card => {
    const titleMatch = (card.dataset.title || "").toLowerCase().includes(searchTerm);
    const genreMatch = activeGenre === "All" ||
      (card.dataset.genre || "").toLowerCase().split(/\s+/).includes(activeGenre.toLowerCase());
    return titleMatch && genreMatch;
  });

  const animeCardsPerPage = getAnimeCardsPerPage();
  const pageCount = Math.max(1, Math.ceil(matchingCards.length / animeCardsPerPage));
  currentAnimePage = Math.min(currentAnimePage, pageCount);
  const first = (currentAnimePage - 1) * animeCardsPerPage;
  const visibleCards = new Set(matchingCards.slice(first, first + animeCardsPerPage));
  cards.forEach(card => { card.hidden = !visibleCards.has(card); });

  const emptyState = document.getElementById("emptyState");
  if (emptyState) emptyState.hidden = matchingCards.length !== 0;

  let pagination = document.getElementById("animePagination");
  if (!pagination && document.getElementById("animeGrid")) {
    pagination = document.createElement("div");
    pagination.id = "animePagination";
    pagination.style.cssText = "display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;margin:22px 0 34px;width:100%;";
    document.getElementById("animeGrid").insertAdjacentElement("beforebegin", pagination);
  }
  if (pagination) {
    pagination.innerHTML = `
      <button type="button" id="animePrevPage" ${currentAnimePage <= 1 ? "disabled" : ""}>← PREVIOUS</button>
      <span style="color:#cbb7ff;font-weight:700;letter-spacing:1px;">PAGE ${currentAnimePage} / ${pageCount}</span>
      <button type="button" id="animeNextPage" ${currentAnimePage >= pageCount ? "disabled" : ""}>NEXT →</button>`;
    pagination.querySelectorAll("button").forEach(button => {
      button.style.cssText = "background:#211634;color:#fff;border:1px solid #8b55d7;border-radius:22px;padding:11px 17px;font-weight:700;";
      if (button.disabled) button.style.opacity = ".4";
    });
    pagination.querySelector("#animePrevPage")?.addEventListener("click", () => {
      if (currentAnimePage > 1) { currentAnimePage--; applyAnimeFilters(); document.getElementById("animeGrid")?.scrollIntoView({behavior:"smooth",block:"start"}); }
    });
    pagination.querySelector("#animeNextPage")?.addEventListener("click", () => {
      if (currentAnimePage < pageCount) { currentAnimePage++; applyAnimeFilters(); document.getElementById("animeGrid")?.scrollIntoView({behavior:"smooth",block:"start"}); }
    });
    pagination.hidden = matchingCards.length === 0;
  }
}

window.addEventListener("resize", () => {
  clearTimeout(window.__daAnimeResizeTimer);
  window.__daAnimeResizeTimer = setTimeout(() => applyAnimeFilters(), 150);
});

function toggleWatchlist(id) {
  const list = getWatchlist();
  const exists = list.includes(id);
  const updated = exists ? list.filter(item => item !== id) : [...list, id];
  if (!saveWatchlist(updated)) return;
  const button = document.getElementById("saveBtn");
  if (button) button.textContent = exists ? "＋ MY LIST" : "✓ IN MY LIST";
  renderMyList();
  showToast(exists ? "Removed from My List." : "Added to My List.");
}

// Anime cards
document.querySelectorAll(".anime-card").forEach(card => {
  card.addEventListener("click", () => openDetail(card.dataset.id));
});

// Main navigation
const backBtn = document.getElementById("backBtn");
if (backBtn) backBtn.addEventListener("click", goHome);

const homeLink = document.getElementById("homeLink");
if (homeLink) homeLink.addEventListener("click", event => {
  event.preventDefault();
  goHome();
});

document.querySelectorAll("#footerHome").forEach(footerHome => {
  footerHome.addEventListener("click", event => {
    event.preventDefault();
    goHome();
  });
});

const watchBtn = document.getElementById("watchBtn");
if (watchBtn) watchBtn.addEventListener("click", () => {
  if (activeAnimeId === "dragon-ball") openWatchPage(1);
  else openGenericWatchPage(activeAnimeId, 1);
});

const saveBtn = document.getElementById("saveBtn");
if (saveBtn) saveBtn.addEventListener("click", () => {
  const currentId = Object.keys(descriptions).find(id =>
    document.getElementById("detailTitle").textContent === descriptions[id].title
  );
  if (currentId) toggleWatchlist(currentId);
});

// Smart search: suggestions, Enter-to-open and live filtering.
const search = document.getElementById("searchInput");
const suggestions = document.getElementById("searchSuggestions");

function renderSearchSuggestions() {
  if (!search || !suggestions) return;
  const query = search.value.trim().toLowerCase();
  suggestions.innerHTML = "";
  if (!query) { suggestions.hidden = true; return; }

  const matches = Object.entries(descriptions).filter(([id, item]) =>
    item.title.toLowerCase().includes(query) ||
    id.replace(/-/g, " ").includes(query) ||
    item.genre.toLowerCase().includes(query)
  ).slice(0, 6);

  if (!matches.length) {
    const empty = document.createElement("div");
    empty.className = "suggestion-empty";
    empty.textContent = "No matching anime found";
    suggestions.appendChild(empty);
  } else {
    matches.forEach(([id, item]) => {
      const option = document.createElement("button");
      option.type = "button";
      option.className = "suggestion-item";
      const symbol = document.createElement("span");
      symbol.className = "suggestion-symbol";
      symbol.textContent = item.symbol;
      const info = document.createElement("span");
      info.className = "suggestion-info";
      const title = document.createElement("strong");
      title.textContent = item.title;
      const genre = document.createElement("small");
      genre.textContent = item.genre;
      info.append(title, genre);
      option.append(symbol, info);
      option.addEventListener("click", () => {
        suggestions.hidden = true;
        search.value = "";
        searchTerm = "";
        applyAnimeFilters();
        openDetail(id);
      });
      suggestions.appendChild(option);
    });
  }
  suggestions.hidden = false;
}

function submitAnimeSearch() {
  const query = (search?.value || "").trim().toLowerCase();
  if (!query) return;
  const match = Object.entries(descriptions).find(([id, item]) =>
    item.title.toLowerCase() === query || id.replace(/-/g, " ") === query
  ) || Object.entries(descriptions).find(([id, item]) =>
    item.title.toLowerCase().includes(query) || id.replace(/-/g, " ").includes(query)
  );
  if (match) {
    suggestions.hidden = true;
    search.value = "";
    searchTerm = "";
    applyAnimeFilters();
    openDetail(match[0]);
  } else {
    applyAnimeFilters();
  }
}

if (search) {
  search.addEventListener("input", () => {
    searchTerm = search.value.trim().toLowerCase();
    renderSearchSuggestions();
    applyAnimeFilters();
  });
  search.addEventListener("keydown", event => {
    if (event.key === "Enter") submitAnimeSearch();
    if (event.key === "Escape" && suggestions) suggestions.hidden = true;
  });
}
document.addEventListener("click", event => {
  if (!event.target.closest(".search-wrap") && suggestions) suggestions.hidden = true;
});

// My List collection is rendered from the same localStorage data as the detail button.
function renderMyList() {
  const grid = document.getElementById("myListGrid");
  const empty = document.getElementById("myListEmpty");
  if (!grid || !empty) return;
  grid.innerHTML = "";
  const saved = getWatchlist();
  saved.forEach(id => {
    const source = document.querySelector(`#animeGrid .anime-card[data-id="${id}"]`);
    if (!source) return;
    const card = source.cloneNode(true);
    card.addEventListener("click", () => openDetail(id));
    grid.appendChild(card);
  });
  empty.hidden = saved.length > 0;
}
renderMyList();

// Mobile navigation helpers.
document.getElementById("mobileHome")?.addEventListener("click", event => {
  event.preventDefault(); goHome();
});
document.getElementById("mobileDiscover")?.addEventListener("click", event => {
  event.preventDefault(); goHome();
  document.getElementById("discover")?.scrollIntoView({behavior:"smooth", block:"start"});
});
document.getElementById("mobileMyList")?.addEventListener("click", event => {
  event.preventDefault(); goHome();
  document.getElementById("myListSection")?.scrollIntoView({behavior:"smooth", block:"start"});
});
const showProfileNotice = () => showToast("Profile features are coming soon.");
document.getElementById("profileButton")?.addEventListener("click", showProfileNotice);
document.getElementById("mobileProfile")?.addEventListener("click", showProfileNotice);

// Genre buttons filter in combination with the search term.
document.querySelectorAll(".genre").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".genre").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    activeGenre = button.dataset.genre || "All";
    applyAnimeFilters();
  });
});

// Fullscreen: use the browser's native fullscreen support.
const fullscreenBtn = document.getElementById("fullscreenBtn");
const watchPlayer = document.getElementById("watchPlayer");
if (fullscreenBtn && watchPlayer) {
  fullscreenBtn.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else if (watchPlayer.requestFullscreen) {
        await watchPlayer.requestFullscreen();
      } else if (animeVideo && animeVideo.webkitEnterFullscreen) {
        animeVideo.webkitEnterFullscreen();
      } else {
        showToast("Fullscreen is not supported by this browser.");
      }
    } catch (error) {
      showToast("Tap the video player's fullscreen control instead.");
    }
  });
}

document.addEventListener("fullscreenchange", () => {
  if (fullscreenBtn) {
    fullscreenBtn.textContent = document.fullscreenElement ? "✕ EXIT FULLSCREEN" : "⛶ FULLSCREEN";
  }
});

// Android / browser back button
window.addEventListener("popstate", event => {
  const state = event.state;
  if (state && state.page === "watch") {
    activeAnimeId = "dragon-ball";
    currentWatchEpisode = state.episode || 1;
    setVisiblePage("watch");
    renderWatchPage();
  } else if (state && state.page === "generic-watch") {
    activeAnimeId = state.id;
    currentGenericEpisode = state.episode || 1;
    currentGenericEpisodeTitle = (genericEpisodeCache.get(getGenericEpisodeCacheKey(activeAnimeId))?.episodes || []).find(ep => Number(ep.mal_id) === currentGenericEpisode)?.title || "";
    setVisiblePage("watch");
    renderGenericWatchPage();
  } else if (state && state.page === "detail") {
    openDetail(state.id, false);
  } else {
    goHome(false);
  }
});

// Initial page
if (location.hash === "#dragon-ball-watch") {
  openWatchPage(1, false);
  history.replaceState({ page: "watch", episode: 1 }, "", location.href);
} else if (location.hash && descriptions[location.hash.slice(1)]) {
  openDetail(location.hash.slice(1), false);
  history.replaceState({ page: "detail", id: location.hash.slice(1) }, "", location.href);
} else {
  goHome(false);
  history.replaceState({ page: "home" }, "", location.href);
}

// Automatic anime catalogue: metadata and posters from AniList (no video streams).
async function loadAutomaticAnimeCatalogue(forceReload = false) {
  const grid = document.getElementById("animeGrid");
  if (!grid || (grid.dataset.automaticLoaded === "yes" && !forceReload)) return;
  if (grid.dataset.automaticLoading === "yes") return;
  grid.dataset.automaticLoading = "yes";

  // Remove the old hand-picked cards immediately. The HTML is also shipped with an empty grid.
  // This prevents stale cards from remaining visible if the catalogue request is slow or fails.
  grid.replaceChildren();
  grid.dataset.automaticLoaded = "no";
  currentAnimePage = 1;
  const oldPagination = document.getElementById("animePagination");
  if (oldPagination) oldPagination.remove();

  let note = document.getElementById("automaticCatalogueNote");
  if (!note) {
    note = document.createElement("p");
    note.id = "automaticCatalogueNote";
    note.setAttribute("role", "status");
    note.style.cssText = "width:100%;text-align:center;padding:14px;color:#cbb7ff;";
    grid.insertAdjacentElement("beforebegin", note);
  }
  note.textContent = "Loading the latest anime catalogue…";
  note.replaceChildren();

  const query = `query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(type: ANIME, sort: TRENDING_DESC, isAdult: false) {
        id
        idMal
        title { romaji english }
        description(asHtml: false)
        coverImage { extraLarge large }
        genres
        averageScore
        episodes
        seasonYear
        format
      }
      pageInfo { hasNextPage }
    }
  }`;

  try {
    // AniList returns at most 50 entries per page. Fetch four pages so the
    // catalogue is not accidentally limited to the first 50 results.
    const items = [];
    let hasNextPage = true;
    const maxPages = 4;
    for (let page = 1; page <= maxPages && hasNextPage; page++) {
      if (page > 1) await new Promise(resolve => setTimeout(resolve, 1100));
      const response = await fetch("https://graphql.anilist.co", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify({ query, variables: { page, perPage: 50 } })
      });
      if (!response.ok) throw new Error(`AniList request failed (${response.status}) on page ${page}`);
      const result = await response.json();
      const pageItems = result?.data?.Page?.media || [];
      if (!pageItems.length && page === 1) throw new Error("AniList returned no anime entries");
      items.push(...pageItems);
      hasNextPage = result?.data?.Page?.pageInfo?.hasNextPage ?? pageItems.length === 50;
      if (pageItems.length < 50) hasNextPage = false;
    }
    if (!items.length) throw new Error("AniList returned no anime entries");

    // The catalogue is fully automatic: remove every manually hard-coded starter card.
    grid.replaceChildren();
    currentAnimePage = 1;

    items.forEach(anime => {
      const title = anime.title?.english || anime.title?.romaji || "Untitled Anime";
      const id = `anilist-${anime.id}`;
      const genres = Array.isArray(anime.genres) ? anime.genres.slice(0, 3) : [];
      const genreText = genres.join(" · ") || "ANIME";
      const posterImage = anime.coverImage?.extraLarge || anime.coverImage?.large || "";
      const description = (anime.description || "Discover this anime on Devan Anime.")
        .replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 420);
      descriptions[id] = {
        title,
        genre: genreText.toUpperCase(),
        symbol: "✦",
        description,
        about: `${anime.format || "Anime"}${anime.seasonYear ? ` · ${anime.seasonYear}` : ""}${anime.episodes ? ` · ${anime.episodes} episodes` : ""}. Anime information and poster supplied by AniList. Video availability depends on authorized viewing sources.`,
        posterImage,
        malId: anime.idMal || null,
        episodeCount: anime.episodes || null,
        dataSource: "anilist"
      };

      const card = document.createElement("article");
      card.className = "anime-card";
      card.dataset.id = id;
      card.dataset.title = title.toLowerCase();
      card.dataset.genre = genres.join(" ").toLowerCase();
      card.tabIndex = 0;
      card.setAttribute("role", "button");

      // Match the existing index.html/style.css card structure exactly.
      const poster = document.createElement("div");
      poster.className = "poster poster-extra";
      poster.style.background = "linear-gradient(145deg, #242044, #10101d)";
      if (posterImage) {
        poster.style.backgroundImage = `linear-gradient(180deg, rgba(8,7,18,.02), rgba(8,7,18,.72)), url("${posterImage}")`;
        poster.style.backgroundSize = "cover";
        poster.style.backgroundPosition = "center";
      }
      const badge = document.createElement("span");
      badge.className = "poster-tag";
      badge.textContent = "TRENDING";
      poster.appendChild(badge);

      const category = document.createElement("span");
      category.className = "card-meta";
      category.textContent = genreText;
      const heading = document.createElement("strong");
      heading.textContent = title;
      const summary = document.createElement("small");
      summary.textContent = [anime.format, anime.seasonYear, anime.episodes ? `${anime.episodes} EPISODES` : ""]
        .filter(Boolean).join(" · ") || "Explore anime details";
      card.append(poster, category, heading, summary);

      const open = () => openDetail(id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          open();
        }
      });
      grid.appendChild(card);
    });

    grid.dataset.automaticLoaded = "yes";
    note.textContent = `${items.length} anime loaded automatically from AniList.`;
    applyAnimeFilters();
    renderMyList();
  } catch (error) {
    console.warn("AniList catalogue request failed; trying backup catalogue:", error);
    try {
      // Backup source: Tenrai public MyAnimeList catalogue API (Jikan public API was discontinued).
      const backupItems = [];
      for (let page = 1; page <= 3; page++) {
        if (page > 1) await new Promise(resolve => setTimeout(resolve, 1100));
        const backupResponse = await fetch(`https://api.tenrai.org/v1/top/anime?page=${page}&limit=25&sfw=true`, {
          headers: { "Accept": "application/json" }
        });
        if (!backupResponse.ok) throw new Error(`Backup catalogue request failed (${backupResponse.status}) on page ${page}`);
        const backupResult = await backupResponse.json();
        const pageItems = Array.isArray(backupResult?.data) ? backupResult.data : [];
        backupItems.push(...pageItems);
        if (!backupResult?.pagination?.has_next_page || pageItems.length === 0) break;
      }
      if (!backupItems.length) throw new Error("Backup catalogue returned no anime entries");

      grid.replaceChildren();
      currentAnimePage = 1;
      backupItems.forEach(anime => {
        const title = anime.title_english || anime.title || "Untitled Anime";
        const id = `jikan-${anime.mal_id}`;
        const genres = Array.isArray(anime.genres) ? anime.genres.map(item => item.name).filter(Boolean).slice(0, 3) : [];
        const genreText = genres.join(" · ") || "ANIME";
        const posterImage = anime.images?.webp?.large_image_url || anime.images?.jpg?.large_image_url || "";
        const description = (anime.synopsis || "Discover this anime on Devan Anime.").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 420);
        descriptions[id] = {
          title,
          genre: genreText.toUpperCase(),
          symbol: "✦",
          description,
          about: `${anime.type || "Anime"}${anime.year ? ` · ${anime.year}` : ""}${anime.episodes ? ` · ${anime.episodes} episodes` : ""}. Catalogue data supplied by MyAnimeList via Tenrai. Video availability depends on authorized viewing sources.`,
          posterImage,
          malId: anime.mal_id || null,
          episodeCount: anime.episodes || null,
          dataSource: "jikan"
        };

        const card = document.createElement("article");
        card.className = "anime-card";
        card.dataset.id = id;
        card.dataset.title = title.toLowerCase();
        card.dataset.genre = genres.join(" ").toLowerCase();
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        const poster = document.createElement("div");
        poster.className = "poster poster-extra";
        poster.style.background = "linear-gradient(145deg, #242044, #10101d)";
        if (posterImage) {
          poster.style.backgroundImage = `linear-gradient(180deg, rgba(8,7,18,.02), rgba(8,7,18,.72)), url("${posterImage}")`;
          poster.style.backgroundSize = "cover";
          poster.style.backgroundPosition = "center";
        }
        const badge = document.createElement("span");
        badge.className = "poster-tag";
        badge.textContent = "POPULAR";
        poster.appendChild(badge);
        const category = document.createElement("span");
        category.className = "card-meta";
        category.textContent = genreText;
        const heading = document.createElement("strong");
        heading.textContent = title;
        const summary = document.createElement("small");
        summary.textContent = [anime.type, anime.year, anime.episodes ? `${anime.episodes} EPISODES` : ""].filter(Boolean).join(" · ") || "Explore anime details";
        card.append(poster, category, heading, summary);
        const open = () => openDetail(id);
        card.addEventListener("click", open);
        card.addEventListener("keydown", event => {
          if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
        });
        grid.appendChild(card);
      });
      grid.dataset.automaticLoaded = "yes";
      note.textContent = `${backupItems.length} anime loaded automatically from backup catalogue.`;
      applyAnimeFilters();
      renderMyList();
      return;
    } catch (backupError) {
      console.warn("Backup anime catalogue could not load:", backupError);
    }

    // Offline safety net: never leave the Trending section completely blank.
    // The live AniList/Jikan catalogues will replace these cards automatically when reachable.
    const offlineAnime = [
      { id: "dragon-ball", title: "Dragon Ball", genres: ["Action", "Adventure"], description: "Goku's journey begins with the search for the Dragon Balls.", about: "Classic action-adventure anime featuring Goku and his friends." },
      { id: "naruto", title: "Naruto", genres: ["Action", "Adventure"], description: "A young ninja dreams of becoming the strongest leader of his village.", about: "Explore Naruto's world, characters and story." },
      { id: "one-piece", title: "One Piece", genres: ["Adventure", "Fantasy"], description: "A pirate crew sets sail in search of the legendary One Piece.", about: "A vast adventure about friendship, freedom and the sea." },
      { id: "attack-on-titan", title: "Attack on Titan", genres: ["Action", "Drama"], description: "Humanity fights for survival behind enormous walls.", about: "A dark fantasy story full of mysteries and difficult choices." },
      { id: "demon-slayer", title: "Demon Slayer", genres: ["Action", "Fantasy"], description: "Tanjiro joins the Demon Slayer Corps to protect humanity.", about: "A fantasy action series about family, courage and perseverance." },
      { id: "jujutsu-kaisen", title: "Jujutsu Kaisen", genres: ["Action", "Fantasy"], description: "Yuji enters a hidden world of curses and sorcerers.", about: "Supernatural action and dark fantasy." },
      { id: "my-hero-academia", title: "My Hero Academia", genres: ["Action", "Sci-Fi"], description: "A boy without powers works toward becoming a great hero.", about: "A superhero adventure about courage and responsibility." },
      { id: "death-note", title: "Death Note", genres: ["Drama", "Fantasy"], description: "A mysterious notebook changes the fate of the world.", about: "A psychological thriller about justice and power." },
      { id: "solo-leveling", title: "Solo Leveling", genres: ["Action", "Fantasy"], description: "The weakest hunter gains a mysterious power to level up.", about: "A fantasy action adventure about growth and survival." },
      { id: "spy-family", title: "Spy x Family", genres: ["Action", "Comedy"], description: "A spy, an assassin and a telepath form an unusual family.", about: "A comedy-action series about a very unusual family." },
      { id: "fullmetal-alchemist", title: "Fullmetal Alchemist: Brotherhood", genres: ["Action", "Adventure"], description: "Two brothers search for the Philosopher's Stone.", about: "A fantasy adventure about sacrifice, family and redemption." },
      { id: "bleach", title: "Bleach", genres: ["Action", "Adventure"], description: "Ichigo gains the powers of a Soul Reaper.", about: "Supernatural action following Ichigo and the Soul Reapers." }
    ];
    grid.replaceChildren();
    currentAnimePage = 1;
    offlineAnime.forEach(anime => {
      descriptions[anime.id] = {
        title: anime.title,
        genre: anime.genres.join(" · ").toUpperCase(),
        symbol: "✦",
        description: anime.description,
        about: anime.about
      };
      const card = document.createElement("article");
      card.className = "anime-card";
      card.dataset.id = anime.id;
      card.dataset.title = anime.title.toLowerCase();
      card.dataset.genre = anime.genres.join(" ").toLowerCase();
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      const poster = document.createElement("div");
      poster.className = "poster poster-extra";
      poster.style.cssText = "background:linear-gradient(145deg,#38265f,#11101f);display:flex;align-items:center;justify-content:center;font-size:42px;color:#d9c4ff;";
      poster.textContent = "✦";
      const category = document.createElement("span");
      category.className = "card-meta";
      category.textContent = anime.genres.join(" · ").toUpperCase();
      const heading = document.createElement("strong");
      heading.textContent = anime.title;
      const summary = document.createElement("small");
      summary.textContent = "Explore anime details";
      card.append(poster, category, heading, summary);
      const open = () => openDetail(anime.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
      });
      grid.appendChild(card);
    });
    grid.dataset.automaticLoaded = "yes";
    note.replaceChildren();
    const message = document.createElement("span");
    message.textContent = "Showing 12 starter titles. Live catalogue will refresh when the data service is reachable.";
    const retry = document.createElement("button");
    retry.type = "button";
    retry.textContent = "RETRY LIVE CATALOGUE";
    retry.style.cssText = "margin-left:10px;padding:9px 16px;border-radius:20px;border:1px solid #8b55d7;background:#211634;color:white;font-weight:700;";
    retry.addEventListener("click", () => loadAutomaticAnimeCatalogue(true));
    note.append(message, retry);
    applyAnimeFilters();
    renderMyList();
  } finally {
    delete grid.dataset.automaticLoading;
  }
}

loadAutomaticAnimeCatalogue();
