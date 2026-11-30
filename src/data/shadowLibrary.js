// The built-in shadow-video library: ready-made YouTube lessons with real
// timed transcripts, levelled A1-C2, that ship inside the app. The learner's
// own added videos (the synced `shadowVideos` store) sit on top of these,
// and once an admin uploads the library to the database (Settings ->
// Content admin -> 'Upload the built-in library'), the published list
// replaces this bundle - the app already prefers the database copy.
//
// The transcripts are the videos' own published English captions, taken
// from YouTube's transcript panel (whole-second starts; each cue ends
// where the next begins). Editorial fixes only: outro cues that run long
// past their spoken line are trimmed to the speech, and speaker labels
// are stripped by the player when scoring. Every video was checked to be
// free to watch and open for embedding (the app never hosts the videos -
// it plays them through YouTube's own player).
// Levels so far: A1 x6, A2 x6, B1 x6, B2 x5, C1 x5 - still growing to 10 each.

export const BUILT_IN_VIDEOS = [
 {
  "id": "builtin-fnmvgyhle-m",
  "builtin": true,
  "youtubeId": "FnMVGYhlE-M",
  "title": "Buying clothes — The London to Edinburgh Challenge Ep. 4",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 2,
    "end": 12,
    "text": "I'm warm. Bob isn't warm. Bob's cold."
   },
   {
    "start": 12,
    "end": 23,
    "text": "London to Edinburgh. Three people. One hundred pounds."
   },
   {
    "start": 23,
    "end": 36,
    "text": "Five days. This is The London to Edinburgh Challenge."
   },
   {
    "start": 36,
    "end": 51,
    "text": "I'm in Edinburgh. Fran is here, Paula is in London, and Bob is in Cambridge."
   },
   {
    "start": 51,
    "end": 62,
    "text": "Bob is in Cambridge. He's cold, and he doesn't have a coat."
   },
   {
    "start": 62,
    "end": 72,
    "text": "I'm in Cambridge. My train leaves in three hours. It's very cold today. I want a coat."
   },
   {
    "start": 72,
    "end": 77,
    "text": "So, Bob wants a coat."
   },
   {
    "start": 77,
    "end": 94,
    "text": "Hi. I want a coat."
   },
   {
    "start": 94,
    "end": 111,
    "text": "I want a warm coat."
   },
   {
    "start": 111,
    "end": 121,
    "text": "It's very cold today."
   },
   {
    "start": 121,
    "end": 136,
    "text": "Black? Yellow?"
   },
   {
    "start": 136,
    "end": 149,
    "text": "Red? Maybe red."
   },
   {
    "start": 149,
    "end": 169,
    "text": "Small? Medium?"
   },
   {
    "start": 169,
    "end": 185,
    "text": "Large?"
   },
   {
    "start": 185,
    "end": 195,
    "text": "Yeah. I want a small, black coat. It's so warm."
   },
   {
    "start": 195,
    "end": 207,
    "text": "But fifty pounds? It's expensive."
   },
   {
    "start": 207,
    "end": 214,
    "text": "Fran is still cycling."
   },
   {
    "start": 214,
    "end": 237,
    "text": "Paula is on the bus, and Bob has a coat."
   },
   {
    "start": 237,
    "end": 248,
    "text": "It's cold. It's very cold today. So, Bob wants a coat."
   },
   {
    "start": 248,
    "end": 258,
    "text": "I want a coat. Small."
   },
   {
    "start": 258,
    "end": 271,
    "text": "Small, medium, large? Black? Black, yellow, red?"
   },
   {
    "start": 271,
    "end": 283,
    "text": "I want a small, black coat. It's a warm coat. It's so warm."
   },
   {
    "start": 283,
    "end": 293,
    "text": "But it's expensive. It's expensive. Oh, Bob."
   },
   {
    "start": 293,
    "end": 303,
    "text": "Next time, on The London to Edinburgh Challenge. Water, please."
   }
  ]
 },
 {
  "id": "builtin-smg4vj6ugss",
  "builtin": true,
  "youtubeId": "sMg4vj6ugSs",
  "title": "Describing the weather where you are — Easy English Conversations Ep. 8",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 3,
    "end": 12,
    "text": "Easy English Conversations. How's the weather? Hello, Buli!"
   },
   {
    "start": 12,
    "end": 21,
    "text": "Where are you? I'm in Mumbai. What are you doing in Mumbai? I'm taking some photos."
   },
   {
    "start": 21,
    "end": 29,
    "text": "How's the weather? Ooh, it's hot and sunny. Where are you? I'm in London. What are you doing in London?"
   },
   {
    "start": 29,
    "end": 37,
    "text": "I'm working. How's the weather? It's raining. Hello!"
   },
   {
    "start": 37,
    "end": 46,
    "text": "— Hi! — Hiya! Where are you? I'm in Japan. What are you doing? I'm skiing. How's the weather?"
   },
   {
    "start": 46,
    "end": 55,
    "text": "It's snowing. Hello! Hi! Hello! Hi. Where are you? I'm in Beijing."
   },
   {
    "start": 55,
    "end": 64,
    "text": "What are you doing? I'm shopping. How's the weather? It's windy and cold. Hello!"
   },
   {
    "start": 64,
    "end": 73,
    "text": "— Hello! — Hi! Hello, where are you? I'm in Argentina. What are you doing? I'm eating lunch."
   },
   {
    "start": 73,
    "end": 80,
    "text": "How's the weather? It's cloudy and cold. How's the weather in Mumbai?"
   },
   {
    "start": 80,
    "end": 88,
    "text": "It's hot and sunny. How's the weather in Japan? It's snowing. How's the weather in London?"
   },
   {
    "start": 88,
    "end": 95,
    "text": "It's raining. How's the weather in Argentina? It's cloudy and cold."
   },
   {
    "start": 95,
    "end": 104,
    "text": "How's the weather in Beijing? It's windy and cold."
   },
   {
    "start": 104,
    "end": 115,
    "text": "What can Sian do? And what can't she do?"
   },
   {
    "start": 115,
    "end": 131,
    "text": "Find out in the next video. How's the weather in this picture?"
   },
   {
    "start": 131,
    "end": 144,
    "text": "It's hot and sunny. And how's the weather in this picture?"
   },
   {
    "start": 144,
    "end": 156,
    "text": "It's snowing. How's the weather in this picture?"
   },
   {
    "start": 156,
    "end": 168,
    "text": "It's windy and cold. How's the weather in this picture?"
   },
   {
    "start": 168,
    "end": 180,
    "text": "It's cloudy. How's the weather in this picture?"
   },
   {
    "start": 180,
    "end": 189,
    "text": "It's raining. How's the weather in your country now?"
   },
   {
    "start": 189,
    "end": 198,
    "text": "Let us know in the comments. — See you! — Bye!"
   }
  ]
 },
 {
  "id": "builtin-wa6himhx5z8",
  "builtin": true,
  "youtubeId": "WA6HIMHX5Z8",
  "title": "Friends and family — The London to Edinburgh Challenge Ep. 7",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 0,
    "end": 9,
    "text": "No, Mum. Yes, Mum. Okay Mum."
   },
   {
    "start": 9,
    "end": 12,
    "text": "Not now, Mum, I'm busy."
   },
   {
    "start": 12,
    "end": 23,
    "text": "Today: Family. London to Edinburgh. Three people."
   },
   {
    "start": 23,
    "end": 47,
    "text": "One hundred pounds. Five days. This is The London to Edinburgh Challenge."
   },
   {
    "start": 47,
    "end": 56,
    "text": "Today: Fran meets a friend."
   },
   {
    "start": 78,
    "end": 93,
    "text": "Hi. Hi. How are you?"
   },
   {
    "start": 93,
    "end": 105,
    "text": "Good. You? I like these family pictures."
   },
   {
    "start": 105,
    "end": 112,
    "text": "Wow! Is that your brother? Yes. He's a doctor."
   },
   {
    "start": 112,
    "end": 127,
    "text": "Oh look - here's my brother! He's a doctor too. How's your sister?"
   },
   {
    "start": 127,
    "end": 135,
    "text": "She's good. She has a son and a daughter."
   },
   {
    "start": 135,
    "end": 143,
    "text": "How are your parents? My mum and dad are good."
   },
   {
    "start": 143,
    "end": 153,
    "text": "How are your parents? Here's my mum and dad. They're very good."
   },
   {
    "start": 153,
    "end": 160,
    "text": "But how are you? I need to go to Edinburgh, but I want to stop."
   },
   {
    "start": 160,
    "end": 182,
    "text": "It's so difficult."
   },
   {
    "start": 182,
    "end": 205,
    "text": "I can't do it."
   },
   {
    "start": 205,
    "end": 215,
    "text": "Fran. So Edinburgh Can you still do it?"
   },
   {
    "start": 215,
    "end": 228,
    "text": "Yes, I can. I can do this. Edinburgh. Let's do it."
   },
   {
    "start": 228,
    "end": 241,
    "text": "So, Fran meets a friend. Here's my brother."
   },
   {
    "start": 241,
    "end": 250,
    "text": "How's your sister?"
   },
   {
    "start": 250,
    "end": 268,
    "text": "She's good. She has a son and a daughter."
   },
   {
    "start": 268,
    "end": 279,
    "text": "How are your parents?"
   },
   {
    "start": 279,
    "end": 288,
    "text": "Next time, on The London to Edinburgh Challenge."
   }
  ]
 },
 {
  "id": "builtin-igl06x0sj44",
  "builtin": true,
  "youtubeId": "Igl06X0Sj44",
  "title": "Get to Holyrood — The London to Edinburgh Challenge Ep. 8",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 0,
    "end": 22,
    "text": "They're here! They're in Edinburgh! Today: directions."
   },
   {
    "start": 22,
    "end": 32,
    "text": "I'm in Edinburgh. Oh."
   },
   {
    "start": 32,
    "end": 41,
    "text": "Go to Hollyrood. It's at the end of the Royal Mile."
   },
   {
    "start": 41,
    "end": 53,
    "text": "I need to go to Hollyrood, at the end of the Royal Mile."
   },
   {
    "start": 53,
    "end": 64,
    "text": "When you come out of the station, turn left."
   },
   {
    "start": 64,
    "end": 78,
    "text": "Go up the hill to the left. At the end of the road, turn left on to the Royal Mile."
   },
   {
    "start": 78,
    "end": 94,
    "text": "Left. Right? Left."
   },
   {
    "start": 94,
    "end": 105,
    "text": "At the end of the Royal Mile is your destination."
   },
   {
    "start": 122,
    "end": 127,
    "text": "Well done, Paula. Welcome to Holyrood."
   },
   {
    "start": 127,
    "end": 140,
    "text": "So, now what? To win, go to Edinburgh Castle. It's at the top of the hill."
   },
   {
    "start": 140,
    "end": 143,
    "text": "What?"
   },
   {
    "start": 143,
    "end": 154,
    "text": "So, I'm at Holyrood. But - Welcome to Holyrood, Fran."
   },
   {
    "start": 154,
    "end": 163,
    "text": "Now, to win, go to Edinburgh Castle. It's at the top of the hill."
   },
   {
    "start": 163,
    "end": 180,
    "text": "What? Bob. Well done. Now, to win, go to Edinburgh Castle. It's at the top of the hill."
   },
   {
    "start": 180,
    "end": 203,
    "text": "That hill? Up there? Yes! Go! Now!"
   },
   {
    "start": 203,
    "end": 214,
    "text": "I need to go to Holyrood."
   },
   {
    "start": 214,
    "end": 225,
    "text": "At the end of the Royal Mile."
   },
   {
    "start": 225,
    "end": 243,
    "text": "When you come out of the station, turn left."
   },
   {
    "start": 243,
    "end": 260,
    "text": "Go up the hill to the left."
   },
   {
    "start": 260,
    "end": 270,
    "text": "Next time, on the London to Edinburgh Challenge."
   }
  ]
 },
 {
  "id": "builtin-wuf33157hyi",
  "builtin": true,
  "youtubeId": "wUF33157hYI",
  "title": "How to talk about likes and dislikes — Easy English Conversations Ep. 7",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 3,
    "end": 14,
    "text": "Easy English Conversations. What do you like? Mmm, let's talk about food today!"
   },
   {
    "start": 14,
    "end": 22,
    "text": "I like pasta. What food do you like, Sian? I like fish."
   },
   {
    "start": 22,
    "end": 30,
    "text": "What food do you like, Buli? I like pizza. What food do you like, Georgie? I like chocolate and fruit."
   },
   {
    "start": 30,
    "end": 39,
    "text": "What fruit do you like, Sian? I like apples. What fruit do you like, Tim?"
   },
   {
    "start": 39,
    "end": 46,
    "text": "I like grapes. What fruit do you like, Buli? I like bananas."
   },
   {
    "start": 46,
    "end": 54,
    "text": "What fruit do you like, Georgie? I like oranges."
   },
   {
    "start": 54,
    "end": 63,
    "text": "Learn how to talk about the weather in the next video. It's raining. It's windy and cold."
   },
   {
    "start": 63,
    "end": 70,
    "text": "It's hot and sunny. What food don't you like, Sian?"
   },
   {
    "start": 70,
    "end": 78,
    "text": "I don't like rice. What food don't you like, Georgie? I don't like nuts."
   },
   {
    "start": 78,
    "end": 86,
    "text": "What food don't you like, Buli? I don't like steak. What food don't you like, Tim?"
   },
   {
    "start": 86,
    "end": 98,
    "text": "I don't like jelly. Hmm. What food do you like?"
   },
   {
    "start": 98,
    "end": 109,
    "text": "I like pizza. What food don't you like?"
   },
   {
    "start": 109,
    "end": 119,
    "text": "I don't like jelly. — Great! — Have you got that? Learn more English at BBC Learning English dot com"
   },
   {
    "start": 119,
    "end": 128,
    "text": "Let's continue. What do you like doing, Sian? I like dancing. What do you like doing, Buli?"
   },
   {
    "start": 128,
    "end": 136,
    "text": "I like playing video games. What do you like doing, Tim? I like hiking."
   },
   {
    "start": 136,
    "end": 149,
    "text": "What do you like doing, Georgie? I like swimming in the sea. What do you like doing?"
   },
   {
    "start": 149,
    "end": 157,
    "text": "I like singing. Nice! Hmm... What food does Sian like?"
   },
   {
    "start": 157,
    "end": 164,
    "text": "She likes fish. What food does Buli like?"
   },
   {
    "start": 164,
    "end": 176,
    "text": "He likes pizza. What food does Georgie like?"
   },
   {
    "start": 176,
    "end": 189,
    "text": "She likes chocolate. That's right! She likes chocolate. What food does Tim like?"
   },
   {
    "start": 189,
    "end": 199,
    "text": "He likes pasta. Correct! He likes pasta. Hmm... What does Sian like doing?"
   },
   {
    "start": 199,
    "end": 206,
    "text": "She likes dancing. What does Buli like doing?"
   },
   {
    "start": 206,
    "end": 218,
    "text": "He likes playing video games. What does Georgie like doing?"
   },
   {
    "start": 218,
    "end": 231,
    "text": "She likes swimming in the sea. That's right. She likes swimming in the sea. What does Tim like doing?"
   },
   {
    "start": 231,
    "end": 240,
    "text": "He likes hiking. Correct! He likes hiking. What food do you like?"
   },
   {
    "start": 240,
    "end": 252,
    "text": "And what do you like doing? Let us know in the comments. Bye!"
   }
  ]
 },
 {
  "id": "builtin-ceohxzjdt-g",
  "builtin": true,
  "youtubeId": "ceOhxZjDt-g",
  "title": "Learn how to describe things — Easy English Conversations Ep. 10",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 3,
    "end": 13,
    "text": "Easy English Conversations. What's this? I'm bored."
   },
   {
    "start": 13,
    "end": 22,
    "text": "Hi, Georgie! Hi, Tim. I'm bored. Oh dear. Let's play a game!"
   },
   {
    "start": 22,
    "end": 26,
    "text": "Sounds great! Can you remember these things?"
   },
   {
    "start": 26,
    "end": 37,
    "text": "We have a big cuddly toy, a small cuddly toy,"
   },
   {
    "start": 37,
    "end": 45,
    "text": "an expensive computer, a cheap computer,"
   },
   {
    "start": 45,
    "end": 53,
    "text": "a heavy box, a light box,"
   },
   {
    "start": 53,
    "end": 64,
    "text": "a new TV, an old TV."
   },
   {
    "start": 64,
    "end": 73,
    "text": "— Hello! — Hi! — Hello! — What are you doing? We're playing a game. Ooh! Can I play?"
   },
   {
    "start": 73,
    "end": 83,
    "text": "Well, you're late. Very late. But OK."
   },
   {
    "start": 83,
    "end": 86,
    "text": "Can you remember these things?"
   },
   {
    "start": 86,
    "end": 94,
    "text": "We have a big cuddly toy, a small cuddly toy,"
   },
   {
    "start": 94,
    "end": 104,
    "text": "an expensive computer, a cheap computer, a heavy box,"
   },
   {
    "start": 104,
    "end": 117,
    "text": "a light box, a new TV, an old TV."
   },
   {
    "start": 117,
    "end": 129,
    "text": "You can watch more episodes of Easy English Conversations with our YouTube playlist."
   },
   {
    "start": 129,
    "end": 136,
    "text": "OK, so there was a big cuddly toy, and a small cuddly toy. That's right!"
   },
   {
    "start": 136,
    "end": 141,
    "text": "An expensive computer, — and a cheap computer. — Yep!"
   },
   {
    "start": 141,
    "end": 146,
    "text": "A heavy box, and a light box. Correct!"
   },
   {
    "start": 146,
    "end": 154,
    "text": "And a new TV, and an old TV. That's right! Well done. What's the prize?"
   },
   {
    "start": 154,
    "end": 162,
    "text": "The prize is... er... this box."
   },
   {
    "start": 162,
    "end": 170,
    "text": "What's in the box? A round of applause. Well done! Well done!"
   },
   {
    "start": 170,
    "end": 178,
    "text": "Hi, guys! — Hello. — Hi! — Hey! — What are you doing? We're playing a game."
   },
   {
    "start": 178,
    "end": 186,
    "text": "Do you want to play? — Yes, please. — OK, can you remember these things?"
   },
   {
    "start": 186,
    "end": 194,
    "text": "We have a big pencil, a small pencil,"
   },
   {
    "start": 194,
    "end": 205,
    "text": "an expensive watch, a cheap watch, a heavy bag,"
   },
   {
    "start": 205,
    "end": 216,
    "text": "a light bag, a new phone, an old phone."
   },
   {
    "start": 216,
    "end": 221,
    "text": "I can't remember! Can I have them one more time, please? Of course."
   },
   {
    "start": 221,
    "end": 229,
    "text": "We have a big pencil, a small pencil,"
   },
   {
    "start": 229,
    "end": 238,
    "text": "an expensive watch, a cheap watch, a heavy bag,"
   },
   {
    "start": 238,
    "end": 249,
    "text": "a light bag, a new phone, an old phone."
   },
   {
    "start": 249,
    "end": 263,
    "text": "Can you help me? A big pencil,"
   },
   {
    "start": 263,
    "end": 273,
    "text": "and a small pencil. A big pencil, and a small pencil."
   },
   {
    "start": 273,
    "end": 284,
    "text": "An expensive watch, and a cheap watch."
   },
   {
    "start": 284,
    "end": 292,
    "text": "Ah, an expensive watch, and a cheap watch."
   },
   {
    "start": 292,
    "end": 303,
    "text": "A heavy bag, and a light bag."
   },
   {
    "start": 303,
    "end": 311,
    "text": "Right! A heavy bag, and a light bag."
   },
   {
    "start": 311,
    "end": 322,
    "text": "A new phone, and an old phone."
   },
   {
    "start": 322,
    "end": 332,
    "text": "A new phone and an old phone. Well done if you answered those correctly! What's this?"
   },
   {
    "start": 332,
    "end": 342,
    "text": "Oh, that's our subscribe button! What's this? That's a playlist for this series."
   },
   {
    "start": 342,
    "end": 349,
    "text": "Click here to watch more videos. — Bye! — Bye!"
   }
  ]
 },
 {
  "id": "builtin-81mmk177k_c",
  "builtin": true,
  "youtubeId": "81MmK177K_c",
  "title": "Learn to talk about the time! — Easy English Conversations Ep. 11",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 2,
    "end": 13,
    "text": "Easy English Conversations. What time is it, Georgie? It's half past eight."
   },
   {
    "start": 13,
    "end": 25,
    "text": "It's time for school. — Yuck! — Can I have some cake? It's only half past eight, Buli."
   },
   {
    "start": 25,
    "end": 32,
    "text": "Mmm, it's delicious. What time is it? It's half past ten."
   },
   {
    "start": 32,
    "end": 42,
    "text": "It's time for football. What's the time? It's quarter past twelve."
   },
   {
    "start": 42,
    "end": 48,
    "text": "It's time for lunch. What time is it? It's quarter to three."
   },
   {
    "start": 48,
    "end": 56,
    "text": "It's time for bed. — Hello! — Hi! — Hi! — Hello!"
   },
   {
    "start": 56,
    "end": 67,
    "text": "What time do you get up? I get up at seven o'clock. — Oh, hey! — Hi! — Hey! — Hello!"
   },
   {
    "start": 67,
    "end": 76,
    "text": "What time is it? It's ten past seven."
   },
   {
    "start": 76,
    "end": 84,
    "text": "It's twenty past seven. It's twenty-five past seven."
   },
   {
    "start": 84,
    "end": 93,
    "text": "It's half past seven. It's twenty-five to eight."
   },
   {
    "start": 93,
    "end": 105,
    "text": "It's twenty to eight. It's ten to eight. It's five to eight."
   },
   {
    "start": 105,
    "end": 116,
    "text": "It's eight o'clock. What time is it?"
   },
   {
    "start": 116,
    "end": 124,
    "text": "It's quarter past one."
   },
   {
    "start": 124,
    "end": 140,
    "text": "It's half past two. It's quarter to three."
   },
   {
    "start": 140,
    "end": 149,
    "text": "Now for the next lesson. — What time is it? — It's half past ten."
   },
   {
    "start": 149,
    "end": 160,
    "text": "It's time for football. Correct. What time is it? It's quarter past twelve."
   },
   {
    "start": 160,
    "end": 172,
    "text": "It's time for lunch. Good. What time is it? It's quarter to three."
   },
   {
    "start": 172,
    "end": 178,
    "text": "It's time for bed. Well done!"
   },
   {
    "start": 178,
    "end": 195,
    "text": "— Ooh!, can I have some? Yes. You can have half. Can I have some? Yes. You can have half. Can I have some? Yes, you can have the whole cake. — Mmm!"
   },
   {
    "start": 195,
    "end": 210,
    "text": "What time is it now? — It's half past nine. — That's right. It's half past nine. What time is it now?"
   },
   {
    "start": 210,
    "end": 219,
    "text": "It's half past two. Correct. It's half past two."
   },
   {
    "start": 219,
    "end": 229,
    "text": "It's quarter past twelve. Correct. It's quarter past twelve."
   },
   {
    "start": 229,
    "end": 243,
    "text": "It's half past nine.. That's right. It's half past nine. What time is it now?"
   },
   {
    "start": 243,
    "end": 254,
    "text": "It's quarter to three. Correct? It's quarter to three."
   },
   {
    "start": 254,
    "end": 263,
    "text": "What time is it now? It's quarter past one. Correct. It's quarter past one."
   },
   {
    "start": 263,
    "end": 273,
    "text": "What time do you get up, Sian? I get up at seven o'clock. What time do you get up, Tim?"
   },
   {
    "start": 273,
    "end": 285,
    "text": "I get up at half past seven. What time do you get up? I get up at seven o'clock."
   },
   {
    "start": 285,
    "end": 293,
    "text": "I get up at seven o'clock. I have breakfast at twenty past seven."
   },
   {
    "start": 293,
    "end": 308,
    "text": "What time do you have breakfast, Buli? I have breakfast at half past six. What time do you have breakfast?"
   },
   {
    "start": 308,
    "end": 320,
    "text": "I have breakfast at half past seven. What time do you have lunch?"
   },
   {
    "start": 320,
    "end": 326,
    "text": "I have lunch at quarter past one. What time do you go to bed, Sian?"
   },
   {
    "start": 326,
    "end": 337,
    "text": "I go to bed at ten o'clock. What time do you go to bed, Georgie? I go to bed at half past ten."
   },
   {
    "start": 337,
    "end": 346,
    "text": "What time do you go to bed? Let us know in the comments. Click here to learn some prepositions of time."
   },
   {
    "start": 346,
    "end": 357,
    "text": "And click here to subscribe to our channel. See you in the next video. Bye!"
   }
  ]
 },
 {
  "id": "builtin-4shgkvbva3i",
  "builtin": true,
  "youtubeId": "4SHGkvbva3I",
  "title": "Paula explores London — The London to Edinburgh Challenge Ep. 3",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 1,
    "end": 10,
    "text": "London to Edinburgh. Three people. One hundred pounds."
   },
   {
    "start": 10,
    "end": 25,
    "text": "Five days. This is The London to Edinburgh Challenge."
   },
   {
    "start": 25,
    "end": 33,
    "text": "I'm in Edinburgh. I'm waiting for Bob, Paula and Fran."
   },
   {
    "start": 33,
    "end": 47,
    "text": "Bob is on the train to Cambridge, Fran is cycling, and Paula is in London. Paula's still in London?"
   },
   {
    "start": 47,
    "end": 56,
    "text": "London is so good. Let's go!"
   },
   {
    "start": 56,
    "end": 71,
    "text": "London is big, very big."
   },
   {
    "start": 71,
    "end": 82,
    "text": "And it's busy, very busy."
   },
   {
    "start": 82,
    "end": 94,
    "text": "And look at the shops!"
   },
   {
    "start": 94,
    "end": 108,
    "text": "I'm in Hyde Park. There are so many parks."
   },
   {
    "start": 108,
    "end": 120,
    "text": "I'm on a bridge over the River Thames!"
   },
   {
    "start": 120,
    "end": 136,
    "text": "The restaurants are amazing."
   },
   {
    "start": 136,
    "end": 141,
    "text": "Paula is having an amazing time."
   },
   {
    "start": 141,
    "end": 151,
    "text": "London is big. London is very big. London is very busy."
   },
   {
    "start": 151,
    "end": 162,
    "text": "She's at the shops. She's in the park. She's on a bridge over the river."
   },
   {
    "start": 162,
    "end": 169,
    "text": "It's Paula! Hi Paula. Hi. Look at my pictures. OK…"
   },
   {
    "start": 169,
    "end": 177,
    "text": "Look! I'm at the shops. I'm in Hyde Park."
   },
   {
    "start": 177,
    "end": 187,
    "text": "I'm on a bridge over the river. Wow. It looks amazing. Where next?"
   },
   {
    "start": 187,
    "end": 197,
    "text": "Manchester. Train? Bus? Cycling?"
   },
   {
    "start": 197,
    "end": 219,
    "text": "Cycling! Ha! No! Bus. When? Now!"
   },
   {
    "start": 219,
    "end": 238,
    "text": "I'm at the shops. I'm in Hyde Park."
   },
   {
    "start": 238,
    "end": 246,
    "text": "The River Thames."
   },
   {
    "start": 246,
    "end": 258,
    "text": "The restaurants are amazing. Next time, on The London to Edinburgh Challenge."
   }
  ]
 },
 {
  "id": "builtin-gcs4knrlnd4",
  "builtin": true,
  "youtubeId": "gCs4knrlnD4",
  "title": "Talk about your habits — Easy English Conversations Ep. 12",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 2,
    "end": 10,
    "text": "Easy English conversations. How often do you go swimming? Hello, Buli."
   },
   {
    "start": 10,
    "end": 19,
    "text": "Hi Sian! What is your daily routine? Well, I always get up at seven o'clock."
   },
   {
    "start": 19,
    "end": 31,
    "text": "I usually have fruit and yogurt for breakfast. I often go jogging."
   },
   {
    "start": 31,
    "end": 43,
    "text": "I sometimes go swimming after work. And I occasionally watch a film."
   },
   {
    "start": 43,
    "end": 50,
    "text": "Do you go clothes shopping? No. I hardly ever go clothes shopping."
   },
   {
    "start": 50,
    "end": 60,
    "text": "How about skateboarding? Do you go skateboarding? No, I never go skateboarding."
   },
   {
    "start": 60,
    "end": 71,
    "text": "How about you, Buli? What is your daily routine? I usually get up at quarter past six."
   },
   {
    "start": 71,
    "end": 80,
    "text": "I often have porridge for breakfast. I sometimes listen to a podcast."
   },
   {
    "start": 80,
    "end": 88,
    "text": "Welcome to Real Easy English. I always cook dinner after work."
   },
   {
    "start": 88,
    "end": 97,
    "text": "And I occasionally play video games. Do you go swimming in the sea?"
   },
   {
    "start": 97,
    "end": 106,
    "text": "No. I hardly ever go swimming in the sea. Do you drink tea?"
   },
   {
    "start": 106,
    "end": 120,
    "text": "No, I never drink tea. Find out what Buli did at the weekend in the next episode."
   },
   {
    "start": 120,
    "end": 128,
    "text": "Now back to the lesson. Hi Georgie."
   },
   {
    "start": 128,
    "end": 137,
    "text": "Hello. What's your daily routine? I usually get up at quarter to eight."
   },
   {
    "start": 137,
    "end": 144,
    "text": "I often eat cereal for breakfast."
   },
   {
    "start": 144,
    "end": 155,
    "text": "I always read the news on the train. I sometimes exercise after work."
   },
   {
    "start": 155,
    "end": 163,
    "text": "And I occasionally watch TV. Do you sometimes go to the gym?"
   },
   {
    "start": 163,
    "end": 172,
    "text": "No. I hardly ever go to the gym. Do you sometimes play video games?"
   },
   {
    "start": 172,
    "end": 182,
    "text": "No, I never play video games. How about you, Tim? What is your daily routine?"
   },
   {
    "start": 182,
    "end": 191,
    "text": "I sometimes get up at half past seven. But sometimes, I get up at half past eight."
   },
   {
    "start": 191,
    "end": 199,
    "text": "I occasionally eat toast for breakfast. I always brush my teeth."
   },
   {
    "start": 199,
    "end": 206,
    "text": "I usually walk to work. I often read a book."
   },
   {
    "start": 206,
    "end": 213,
    "text": "Do you sometimes go camping? No. I hardly ever go camping."
   },
   {
    "start": 213,
    "end": 221,
    "text": "Do you sometimes watch cartoons? No, I never watch cartoons."
   },
   {
    "start": 221,
    "end": 228,
    "text": "Click on the link to download a free worksheet for this episode. Now back to the lesson."
   },
   {
    "start": 228,
    "end": 241,
    "text": "Can you remember our routines? What does Sian occasionally do?"
   },
   {
    "start": 241,
    "end": 249,
    "text": "Sian occasionally watches a film. That's right. I occasionally watch a film."
   },
   {
    "start": 249,
    "end": 261,
    "text": "What does Buli sometimes do? Buli sometimes listens to a podcast."
   },
   {
    "start": 261,
    "end": 277,
    "text": "Correct! I sometimes listen to a podcast. What does Georgie always do?"
   },
   {
    "start": 277,
    "end": 285,
    "text": "Georgie always reads the news on the train. That's right! I always read the news on the train."
   },
   {
    "start": 285,
    "end": 297,
    "text": "What does Tim often do? Tim often reads a book."
   },
   {
    "start": 297,
    "end": 306,
    "text": "Correct! I often read a book. What do you sometimes do? What do you usually do?"
   },
   {
    "start": 306,
    "end": 313,
    "text": "Tell us about your daily routine in the comments. Click here for more practice."
   },
   {
    "start": 313,
    "end": 322,
    "text": "And click here to subscribe to our channel. Bye!"
   }
  ]
 },
 {
  "id": "builtin-1vutq-pd4vs",
  "builtin": true,
  "youtubeId": "1vUTq-Pd4Vs",
  "title": "Talking about ability — Easy English Conversations Ep. 9",
  "channel": "BBC Learning English",
  "level": "A1",
  "cues": [
   {
    "start": 3,
    "end": 12,
    "text": "Easy English Conversations. What can you do? Hi, Buli!"
   },
   {
    "start": 12,
    "end": 21,
    "text": "Hi, Georgie! Wow! What is Tim doing? He's playing the trumpet. Can you play the trumpet?"
   },
   {
    "start": 21,
    "end": 29,
    "text": "No, I can't play the trumpet. But I can sing."
   },
   {
    "start": 29,
    "end": 38,
    "text": "What can you do? Well, I can cook. But I can't rock-climb."
   },
   {
    "start": 38,
    "end": 50,
    "text": "Argh! Hello! — Hi! — Hello! What can you do, Sian? I can snowboard."
   },
   {
    "start": 50,
    "end": 58,
    "text": "But I can't drive. — Hello! — Hiya! — Hi! — Hello. What can you do, Tim?"
   },
   {
    "start": 58,
    "end": 73,
    "text": "I can play the trumpet. But I can't juggle."
   },
   {
    "start": 73,
    "end": 84,
    "text": "— Hello! — Hello. — Hi! — Hey! What can you do, George? I can play guitar."
   },
   {
    "start": 84,
    "end": 93,
    "text": "But I can't sing. Oh, hello!"
   },
   {
    "start": 93,
    "end": 106,
    "text": "What can you do? I can cook."
   },
   {
    "start": 106,
    "end": 111,
    "text": "Learn some simple adjectives in the next episode."
   },
   {
    "start": 111,
    "end": 121,
    "text": "We have a big cuddly toy, a small cuddly toy."
   },
   {
    "start": 121,
    "end": 128,
    "text": "Hmm... What can Georgie do? She can sing."
   },
   {
    "start": 128,
    "end": 138,
    "text": "What can't Georgie do? She can't play the trumpet."
   },
   {
    "start": 138,
    "end": 147,
    "text": "What can Tim do? He can play the trumpet. What can't Tim do?"
   },
   {
    "start": 147,
    "end": 156,
    "text": "He can't juggle. What can Sian do? She can snowboard."
   },
   {
    "start": 156,
    "end": 165,
    "text": "What can't Sian do? She can't drive. What can Buli do?"
   },
   {
    "start": 165,
    "end": 178,
    "text": "Do you know? What can Buli do? He can cook."
   },
   {
    "start": 178,
    "end": 189,
    "text": "Great! He can cook. What can't Buli do?"
   },
   {
    "start": 189,
    "end": 201,
    "text": "He can't rock-climb. Good! What can George do?"
   },
   {
    "start": 201,
    "end": 211,
    "text": "He can play guitar. What can't George do?"
   },
   {
    "start": 211,
    "end": 220,
    "text": "He can't sing. That's right! What can you do? What can't you do?"
   },
   {
    "start": 220,
    "end": 227,
    "text": "Let us know in the comments! Bye!"
   }
  ]
 },
 {
  "id": "builtin-shxppsijtb0",
  "builtin": true,
  "youtubeId": "SHXPpsIJTb0",
  "title": "Asking for and giving directions — Easy English Conversations Ep. 5",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 2,
    "end": 10,
    "text": "Easy English Conversations. Where is the train station? Hello, Buli!"
   },
   {
    "start": 10,
    "end": 17,
    "text": "Hi, Tim! Where is the train station? Go straight on. Then turn left."
   },
   {
    "start": 17,
    "end": 25,
    "text": "Thank you. Hi, Sian! Where is the museum? Go straight on."
   },
   {
    "start": 25,
    "end": 33,
    "text": "Then turn right. Thank you. Hi, Georgie! Where is the park?"
   },
   {
    "start": 33,
    "end": 41,
    "text": "Go straight on. Then turn left. Thank you. Hi, Buli! Hi, Sian!"
   },
   {
    "start": 41,
    "end": 48,
    "text": "Where is the supermarket? Go straight on. Then turn right."
   },
   {
    "start": 48,
    "end": 56,
    "text": "Thank you. Hi, Georgie! Where is the hospital?"
   },
   {
    "start": 56,
    "end": 65,
    "text": "Go straight on. Then turn left. It's on the right."
   },
   {
    "start": 65,
    "end": 74,
    "text": "Thank you. Hi, Sian! Where is the cinema?"
   },
   {
    "start": 74,
    "end": 84,
    "text": "Go straight on. Turn left, then turn right. It's on the left."
   },
   {
    "start": 84,
    "end": 92,
    "text": "Thank you. Hi, Buli! Where is the train station? Go straight on."
   },
   {
    "start": 92,
    "end": 100,
    "text": "Turn left. It's on the left. Thank you."
   },
   {
    "start": 100,
    "end": 105,
    "text": "Go straight on. Turn right. It's on the right."
   },
   {
    "start": 105,
    "end": 113,
    "text": "Thank you. Hi, Sian! Where is the cathedral? Go straight on."
   },
   {
    "start": 113,
    "end": 121,
    "text": "Turn right, then turn left. It's on the right. Thank you."
   },
   {
    "start": 121,
    "end": 124,
    "text": "Hi, Georgie!"
   },
   {
    "start": 124,
    "end": 131,
    "text": "Where is the market? Go straight on. Turn left."
   },
   {
    "start": 131,
    "end": 139,
    "text": "It's on the left. Thank you. Hi, Buli! Where is the bus station?"
   },
   {
    "start": 139,
    "end": 148,
    "text": "Go straight on. Turn left. Then turn right. It's on the left."
   },
   {
    "start": 148,
    "end": 153,
    "text": "Thank you."
   },
   {
    "start": 169,
    "end": 187,
    "text": "All right. Go straight, and turn left."
   },
   {
    "start": 187,
    "end": 199,
    "text": "Turn right, and it's on the left. What's this? It's a museum."
   },
   {
    "start": 199,
    "end": 212,
    "text": "What's this? It's a cathedral. What's this? It's a train station."
   },
   {
    "start": 212,
    "end": 223,
    "text": "What's this? It's a park. What's this? It's a hospital."
   },
   {
    "start": 223,
    "end": 231,
    "text": "Click here for a vocabulary video on places in town. And click here to subscribe to our channel."
   },
   {
    "start": 231,
    "end": 237,
    "text": "Bye!"
   }
  ]
 },
 {
  "id": "builtin-i_trsrpru94",
  "builtin": true,
  "youtubeId": "I_tRSrPru94",
  "title": "How to introduce yourself — Easy English Conversations Ep. 1",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 2,
    "end": 9,
    "text": "Easy English Conversations. Hello, what's your name?"
   },
   {
    "start": 9,
    "end": 14,
    "text": "Hi, I'm Tim. What's your name?"
   },
   {
    "start": 14,
    "end": 22,
    "text": "Hello, I'm Sian. What's your name? My name's Tim. It's nice to meet you. Lovely to meet you too."
   },
   {
    "start": 22,
    "end": 30,
    "text": "Hello, how's it going? Hi. Hey. What are your names? I'm Tim. And I'm Sian."
   },
   {
    "start": 30,
    "end": 39,
    "text": "What's your name? My name's Georgie. Nice to meet you. Yeah, great to meet you too. Hello!"
   },
   {
    "start": 39,
    "end": 47,
    "text": "Hiya. Hey. Hi. What's your name? I'm Buli. What's your name? I'm Georgie."
   },
   {
    "start": 47,
    "end": 56,
    "text": "Nice to meet you, Georgie! Where are they from? I'm from..."
   },
   {
    "start": 56,
    "end": 67,
    "text": "And where do they live? I live... Find out in the next video! What's his name?"
   },
   {
    "start": 67,
    "end": 75,
    "text": "His name's Tim. Lovely to meet you, Tim. Now, what's her name? Her name's Sian."
   },
   {
    "start": 75,
    "end": 81,
    "text": "Oh, she's Sian. Hello, Sian. Hello. Nice to meet you. Great to meet you too."
   },
   {
    "start": 81,
    "end": 91,
    "text": "So, I'm Buli, her name's Sian, her name's Georgie, and his name's Tim."
   },
   {
    "start": 91,
    "end": 107,
    "text": "That's right. Oh, hello! What's your name? I'm Sian. Nice to meet you."
   },
   {
    "start": 107,
    "end": 115,
    "text": "Her name's Georgie. His name's Tim."
   },
   {
    "start": 115,
    "end": 127,
    "text": "But what's his name? That's right."
   },
   {
    "start": 127,
    "end": 139,
    "text": "Bye, Buli! Goodbye! Bye! Bye! Oh, bye!"
   },
   {
    "start": 139,
    "end": 150,
    "text": "Click here to learn eight different ways to say 'How are you?' And click here to subscribe to our channel."
   },
   {
    "start": 150,
    "end": 158,
    "text": "Bye!"
   }
  ]
 },
 {
  "id": "builtin-aiugn3tdvw4",
  "builtin": true,
  "youtubeId": "aiUGN3TDvw4",
  "title": "How to talk about activities — Easy English Conversations Ep. 6",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 3,
    "end": 13,
    "text": "Easy English Conversations. What are you doing? Hello, Buli!"
   },
   {
    "start": 13,
    "end": 21,
    "text": "Hi, Tim! What are you doing? I'm exercising. Hi, Sian!"
   },
   {
    "start": 21,
    "end": 30,
    "text": "Hi, Buli. What are you doing? I'm eating breakfast. Hi, Georgie! Hi, Sian."
   },
   {
    "start": 30,
    "end": 39,
    "text": "What are you doing? I'm going to work. What are you doing, Tim? I'm cooking."
   },
   {
    "start": 39,
    "end": 48,
    "text": "What are you doing now, Buli? I'm reading a book. What are you doing, Sian? I'm snowboarding."
   },
   {
    "start": 48,
    "end": 61,
    "text": "What are you doing, Georgie? I'm studying Spanish. What are you doing?"
   },
   {
    "start": 61,
    "end": 72,
    "text": "I'm studying English. What are you doing now?"
   },
   {
    "start": 72,
    "end": 82,
    "text": "I'm reading a book. Great! Learn what we like."
   },
   {
    "start": 82,
    "end": 91,
    "text": "I like... And don't like. I don't like... In the next video."
   },
   {
    "start": 91,
    "end": 98,
    "text": "Hmm... What is Tim doing? He's watching TV."
   },
   {
    "start": 98,
    "end": 109,
    "text": "What is Buli doing? He's playing video games. What is Georgie doing?"
   },
   {
    "start": 109,
    "end": 118,
    "text": "She's sleeping. What's Sian doing? She's listening to music."
   },
   {
    "start": 118,
    "end": 129,
    "text": "What are you doing? I'm watching TV."
   },
   {
    "start": 129,
    "end": 137,
    "text": "What's Tim doing? He's cooking."
   },
   {
    "start": 137,
    "end": 148,
    "text": "Well done! What is Georgie doing? She's eating lunch."
   },
   {
    "start": 148,
    "end": 157,
    "text": "That's right! What is Tim doing now? Write a comment."
   },
   {
    "start": 157,
    "end": 164,
    "text": "And see you in the next video. Bye!"
   }
  ]
 },
 {
  "id": "builtin-bq6gbbh3uhu",
  "builtin": true,
  "youtubeId": "bq6GBbh3uhU",
  "title": "How to talk about your daily routine — Easy English Conversations Ep. 4",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 2,
    "end": 11,
    "text": "Easy English Conversations. What do you do every day? Hello, Sian."
   },
   {
    "start": 11,
    "end": 21,
    "text": "Hi, Buli. How are you? I'm well, thanks. — How are you? — I'm good too. What do you do every day?"
   },
   {
    "start": 21,
    "end": 30,
    "text": "I wake up. I eat breakfast. I go jogging."
   },
   {
    "start": 30,
    "end": 40,
    "text": "I get the bus to work. I read a book on the bus."
   },
   {
    "start": 40,
    "end": 49,
    "text": "I eat lunch. After I finish work, I swim in the sea."
   },
   {
    "start": 49,
    "end": 59,
    "text": "I eat dinner. I have a shower. Then I go to sleep."
   },
   {
    "start": 59,
    "end": 69,
    "text": "How about you? What do you do every day? I wake up. I have a shower."
   },
   {
    "start": 69,
    "end": 78,
    "text": "I eat breakfast. I drive to work. I listen to a podcast."
   },
   {
    "start": 78,
    "end": 85,
    "text": "Welcome to Real Easy English. — I'm Beth. — And I'm Neil. I eat lunch."
   },
   {
    "start": 85,
    "end": 94,
    "text": "After work, I go to the park. I go home and cook dinner."
   },
   {
    "start": 94,
    "end": 102,
    "text": "After dinner, I play video games. Lastly, I go to sleep."
   },
   {
    "start": 102,
    "end": 110,
    "text": "What do you do every day? I wake up at 6:30. What do you do, Georgie?"
   },
   {
    "start": 110,
    "end": 118,
    "text": "I wake up at 7:30. And what do you do after you wake up, Georgie?"
   },
   {
    "start": 118,
    "end": 126,
    "text": "I have a shower. Then I eat breakfast. What do you do in the morning, Sian?"
   },
   {
    "start": 126,
    "end": 136,
    "text": "What do I do in the morning? I go swimming. What do you do in the afternoon, Buli?"
   },
   {
    "start": 136,
    "end": 143,
    "text": "I play video games. What do you do in the evening, Georgie?"
   },
   {
    "start": 143,
    "end": 150,
    "text": "I read a book. What do you do in the evening, Sian?"
   },
   {
    "start": 150,
    "end": 158,
    "text": "I go for a walk with my dog. What do you do every day, Sian?"
   },
   {
    "start": 158,
    "end": 166,
    "text": "I get the bus to work. And what do you do every day, Georgie?"
   },
   {
    "start": 166,
    "end": 173,
    "text": "I drive to work. And what do you do every day, Buli?"
   },
   {
    "start": 173,
    "end": 181,
    "text": "I walk to work. What do you do after work, Georgie?"
   },
   {
    "start": 181,
    "end": 189,
    "text": "What do you do after work? I watch TV. What do you do after work, Sian?"
   },
   {
    "start": 189,
    "end": 197,
    "text": "What do you do after work? I cook dinner. What do you do after work, Buli?"
   },
   {
    "start": 197,
    "end": 205,
    "text": "I go running. What do you do before you go to sleep, Sian?"
   },
   {
    "start": 205,
    "end": 213,
    "text": "What do you do before you go to sleep? I read a book. What do you do before you go to sleep, Georgie?"
   },
   {
    "start": 213,
    "end": 221,
    "text": "I brush my teeth. What do you do before you go to sleep, Buli?"
   },
   {
    "start": 221,
    "end": 230,
    "text": "I play video games."
   },
   {
    "start": 230,
    "end": 238,
    "text": "What do you do every day? I wake up. I eat breakfast."
   },
   {
    "start": 238,
    "end": 248,
    "text": "I have a shower. I get dressed. I go to work. Then I go home."
   },
   {
    "start": 248,
    "end": 256,
    "text": "I eat toast for breakfast. What about you, Georgie? What do you eat for breakfast?"
   },
   {
    "start": 256,
    "end": 265,
    "text": "I eat cereal for breakfast. What do you eat for breakfast, Sian? I eat fruit and yoghurt for breakfast."
   },
   {
    "start": 265,
    "end": 280,
    "text": "What do you eat for breakfast, Buli? I eat porridge for breakfast. What do you eat for breakfast?"
   },
   {
    "start": 280,
    "end": 289,
    "text": "What do you do every day? Write your answer in the comments. Click this subscribe button and see you in the next video."
   },
   {
    "start": 289,
    "end": 296,
    "text": "Bye!"
   }
  ]
 },
 {
  "id": "builtin-on_1ss6ii8m",
  "builtin": true,
  "youtubeId": "on_1sS6Ii8M",
  "title": "How to talk about your home town — Easy English Conversations Ep. 3",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 2,
    "end": 11,
    "text": "Easy English Conversations. What is in your town? Hello!"
   },
   {
    "start": 11,
    "end": 19,
    "text": "Hi! How are you? I'm good, thanks. How about you? I'm very well, thank you. Where do you live?"
   },
   {
    "start": 19,
    "end": 23,
    "text": "I live in Brighton. What is there in Brighton?"
   },
   {
    "start": 23,
    "end": 32,
    "text": "Well, there's a beach, a university,"
   },
   {
    "start": 32,
    "end": 42,
    "text": "a train station and a football stadium. What else is there?"
   },
   {
    "start": 42,
    "end": 52,
    "text": "There's a cinema. Actually, no, there are two — three cinemas!"
   },
   {
    "start": 52,
    "end": 61,
    "text": "And there are lots of shops and restaurants. There are some schools and gyms too."
   },
   {
    "start": 61,
    "end": 71,
    "text": "Is there an airport in Brighton? No, there isn't. Where are you from?"
   },
   {
    "start": 71,
    "end": 74,
    "text": "I'm from Petworth. What is there in Petworth?"
   },
   {
    "start": 74,
    "end": 81,
    "text": "Well, there's a school, a park and a market. What else is there?"
   },
   {
    "start": 81,
    "end": 91,
    "text": "There's a museum. Actually, there are two museums! And there's a church."
   },
   {
    "start": 91,
    "end": 100,
    "text": "Is there a swimming pool in Petworth? Yes, there is. It's in a hotel."
   },
   {
    "start": 100,
    "end": 110,
    "text": "Is there a gym in Petworth? No, there isn't. Is there a cinema in Petworth? No."
   },
   {
    "start": 110,
    "end": 118,
    "text": "Actually, there is — a big cinema! Actually, no, there isn't a cinema in Petworth!"
   },
   {
    "start": 118,
    "end": 128,
    "text": "Aah! So, there's a swimming pool in Petworth. Is there a train station in Petworth?"
   },
   {
    "start": 128,
    "end": 138,
    "text": "No, there isn't a train station in Petworth. But there is a bus station."
   },
   {
    "start": 138,
    "end": 146,
    "text": "Are there any shops in Petworth? Yes, there are! Lots of shops!"
   },
   {
    "start": 146,
    "end": 153,
    "text": "And there are lots of cafés too."
   },
   {
    "start": 153,
    "end": 162,
    "text": "Ah, look! So, where is Tim from? He's from London. And Sian? She's from Brighton."
   },
   {
    "start": 162,
    "end": 171,
    "text": "And Georgie? She's from Petworth. Tim lives in London. Sian lives in Brighton."
   },
   {
    "start": 171,
    "end": 180,
    "text": "And Georgie lives in Petworth. And what is there in London, Sian?"
   },
   {
    "start": 180,
    "end": 188,
    "text": "Remember, you can improve your English at BBC Learning English dot com. See you there soon!"
   },
   {
    "start": 188,
    "end": 196,
    "text": "So, where are you from? I'm from..."
   },
   {
    "start": 196,
    "end": 202,
    "text": "And where do you live? I live..."
   },
   {
    "start": 202,
    "end": 211,
    "text": "What is there in your town? Well, there's..."
   },
   {
    "start": 211,
    "end": 223,
    "text": "Is there a university in your town? Yes, there is. Or: No, there isn't."
   },
   {
    "start": 223,
    "end": 235,
    "text": "Is there a university in your town, Georgie? No, there isn't. Is there a cathedral in Brighton, Sian?"
   },
   {
    "start": 235,
    "end": 242,
    "text": "Yes, there is! Now, is there a hospital in Brighton, Sian?"
   },
   {
    "start": 242,
    "end": 250,
    "text": "Yes, there is! Is there a library in your town, Tim?"
   },
   {
    "start": 250,
    "end": 255,
    "text": "Yes, there is! Is there a market in Petworth, Georgie?"
   },
   {
    "start": 255,
    "end": 262,
    "text": "Yes, there is! Is there a swimming pool in Petworth, Georgie?"
   },
   {
    "start": 262,
    "end": 273,
    "text": "Yes, there is! But is there a cinema in Petworth, Georgie?"
   },
   {
    "start": 273,
    "end": 290,
    "text": "Hmm, there isn't a cinema in Petworth! Goodbye! Bye! See you soon!"
   },
   {
    "start": 290,
    "end": 299,
    "text": "Click here for a vocabulary video on transport. And click here to subscribe to our channel."
   },
   {
    "start": 299,
    "end": 305,
    "text": "Bye!"
   }
  ]
 },
 {
  "id": "builtin-lmtpf7zqqga",
  "builtin": true,
  "youtubeId": "LMtpF7ZQqGA",
  "title": "Octopuses or dolphins? — Real Easy English",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 0,
    "end": 9,
    "text": "Hi Becca. How are you? I'm well, thank you, Neil. How are you? I'm very well, thanks. We're talking about the ocean today, and I know you live near the sea."
   },
   {
    "start": 9,
    "end": 15,
    "text": "Is that because you like oceans? Yes, I do live near the seaside and I love oceans."
   },
   {
    "start": 15,
    "end": 34,
    "text": "Well, we're going to be talking about the ocean in this episode, but people need to know that they can find a worksheet and a transcript to help them understand everything on our website, at bbclearningenglish.com."
   },
   {
    "start": 34,
    "end": 37,
    "text": "OK Becca. So, why do you love the ocean?"
   },
   {
    "start": 37,
    "end": 46,
    "text": "Ooh, I love the ocean because it's very big and in there live lots of really cool sea creatures."
   },
   {
    "start": 46,
    "end": 55,
    "text": "Yeah. Have you got a favourite sea creature? Difficult question for me to answer, Neil. I love them all, but I really like octopuses."
   },
   {
    "start": 55,
    "end": 63,
    "text": "Octopuses? Why do you like octopuses? They're very intelligent, very smart creatures."
   },
   {
    "start": 63,
    "end": 71,
    "text": "And I also really like the way that they move through the water. They swim with their tentacles. Tentacles? That's the name for their legs."
   },
   {
    "start": 71,
    "end": 72,
    "text": "Yes. Yeah."
   },
   {
    "start": 72,
    "end": 80,
    "text": "And they can use their tentacles to also pick things up, which I think is really cool. There aren't many sea creatures that can do that."
   },
   {
    "start": 80,
    "end": 86,
    "text": "Do you know what my favourite sea creature is, Becca? I don't know, Neil. What is it? I really like dolphins."
   },
   {
    "start": 86,
    "end": 98,
    "text": "And I like dolphins for the same reason that you like your octopuses – because they're very intelligent, they're very clever, and they're very beautiful, I think – very... they're very pretty to look at."
   },
   {
    "start": 98,
    "end": 105,
    "text": "I think they're much more beautiful than octopuses. Ooh, hold on now, Neil. I don't think I agree with you there."
   },
   {
    "start": 105,
    "end": 109,
    "text": "Well, it doesn't matter if you prefer octopuses or dolphins."
   },
   {
    "start": 109,
    "end": 116,
    "text": "There's lots of amazing creatures living in the sea, but there is actually a danger with the oceans."
   },
   {
    "start": 116,
    "end": 122,
    "text": "They're not really in a good condition. No. There are lots of threats to the oceans right now."
   },
   {
    "start": 122,
    "end": 128,
    "text": "So, a threat is a danger, and one of those threats is pollution."
   },
   {
    "start": 128,
    "end": 136,
    "text": "Yeah. Plastic is a real problem, isn't it? So, the material that lots of bottles are made from that isn't glass."
   },
   {
    "start": 136,
    "end": 142,
    "text": "That plastic ends up in the ocean, and then it's really bad for the sea creatures."
   },
   {
    "start": 142,
    "end": 152,
    "text": "It is, yeah. I've seen lots of videos of sea creatures maybe getting stuck in plastic bottles, and it's really sad."
   },
   {
    "start": 152,
    "end": 161,
    "text": "Pollution and single-use plastic are major, major threats to the ocean. Yes, there are lots of threats to the ocean."
   },
   {
    "start": 161,
    "end": 165,
    "text": "For example, the plastic pollution that you are talking about."
   },
   {
    "start": 165,
    "end": 175,
    "text": "Also, the oceans are getting warmer and that's a real threat because it can cause all kinds of environmental problems."
   },
   {
    "start": 175,
    "end": 181,
    "text": "You're right, Neil. There are lots of threats to the oceans. Do you do anything to protect the ocean?"
   },
   {
    "start": 181,
    "end": 189,
    "text": "Well, I don't go near the ocean very often, so I don't do anything directly."
   },
   {
    "start": 189,
    "end": 193,
    "text": "But I try not to use single-use plastic."
   },
   {
    "start": 193,
    "end": 200,
    "text": "So, single-use plastic is plastic that you use just once and then you throw it away."
   },
   {
    "start": 200,
    "end": 219,
    "text": "So, for example, single-use plastic straws for drinks – in the UK there are lots of places that don't give you a straw anymore and I think that's a good way to help protect the oceans."
   },
   {
    "start": 219,
    "end": 227,
    "text": "OK. Neil, let's recap some of the vocabulary that we used in this conversation. We'll start with my favourite sea creature – that's an octopus."
   },
   {
    "start": 227,
    "end": 235,
    "text": "So, 'octo-' means eight and octopuses have eight tentacles, and those are the arms of the octopus."
   },
   {
    "start": 235,
    "end": 245,
    "text": "Or legs. Or legs, yeah! We also heard 'threat'. Now, a threat is something that is a danger to something."
   },
   {
    "start": 245,
    "end": 250,
    "text": "For example, the oceans getting warmer is a threat to the environment."
   },
   {
    "start": 250,
    "end": 259,
    "text": "And another example of a threat that we mentioned was pollution. And that is the things there that shouldn't be there."
   },
   {
    "start": 259,
    "end": 267,
    "text": "They could be chemicals or rubbish, and pollution is very harmful to whatever lives in that environment."
   },
   {
    "start": 267,
    "end": 273,
    "text": "Yes. And a big problem – a big part of that pollution is single-use plastic."
   },
   {
    "start": 273,
    "end": 278,
    "text": "'Single-use' means it's something that you use just once and then throw it away."
   },
   {
    "start": 278,
    "end": 288,
    "text": "That's it for this episode of Real Easy English, but if you want to test yourself with a worksheet, you can find one on our website."
   },
   {
    "start": 288,
    "end": 296,
    "text": "And we'll be back next week with another episode of Real Easy English. Bye for now. Goodbye."
   }
  ]
 },
 {
  "id": "builtin-31y2bq1ryqa",
  "builtin": true,
  "youtubeId": "31y2Bq1RYQA",
  "title": "Saying where you're from — Easy English Conversations Ep. 2",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 2,
    "end": 7,
    "text": "Easy English Conversations."
   },
   {
    "start": 7,
    "end": 20,
    "text": "Where are you from? Hi, I'm Tim. I'm from Oxford."
   },
   {
    "start": 20,
    "end": 32,
    "text": "Where are you from, Sian? I'm from Swansea."
   },
   {
    "start": 32,
    "end": 46,
    "text": "Hello! Where are you from, Buli? I'm from Beijing."
   },
   {
    "start": 46,
    "end": 61,
    "text": "Hi! Where are you from, Georgie? I'm from Petworth."
   },
   {
    "start": 61,
    "end": 66,
    "text": "Watch our next episode to find out what is in our hometowns."
   },
   {
    "start": 66,
    "end": 76,
    "text": "There are some cinemas and theatres."
   },
   {
    "start": 76,
    "end": 95,
    "text": "Who is from Swansea? Who is from Petworth?"
   },
   {
    "start": 95,
    "end": 114,
    "text": "Who is from Beijing? Who is from Oxford?"
   },
   {
    "start": 114,
    "end": 123,
    "text": "Where are you from? Okay so far?"
   },
   {
    "start": 123,
    "end": 135,
    "text": "Visit BBC Learning English dot com for more English lessons. Now, back to the lesson."
   },
   {
    "start": 135,
    "end": 139,
    "text": "Where does everybody live?"
   },
   {
    "start": 139,
    "end": 150,
    "text": "I live in a house in London. And I live with my housemates."
   },
   {
    "start": 150,
    "end": 158,
    "text": "Where do you live, Sian? I live in a house in Brighton."
   },
   {
    "start": 158,
    "end": 166,
    "text": "Who do you live with? I live with my family. Where do you live, Buli?"
   },
   {
    "start": 166,
    "end": 175,
    "text": "I live in a flat in Cambridge. Who do you live with? I live on my own."
   },
   {
    "start": 175,
    "end": 182,
    "text": "Where do you live, Georgie? I live in a flat in London."
   },
   {
    "start": 182,
    "end": 197,
    "text": "Who do you live with? I live with my flatmates. Who lives in London?"
   },
   {
    "start": 197,
    "end": 210,
    "text": "Tim and Georgie live in London. Who lives in Brighton?"
   },
   {
    "start": 210,
    "end": 221,
    "text": "Sian lives in Brighton. Who lives in Cambridge?"
   },
   {
    "start": 221,
    "end": 241,
    "text": "Buli lives in Cambridge. Who lives in a house?"
   },
   {
    "start": 241,
    "end": 261,
    "text": "Sian lives in a house, and Tim lives in a house. Who lives in a flat?"
   },
   {
    "start": 261,
    "end": 270,
    "text": "Buli lives in a flat, and Georgie lives in a flat. Where do you live?"
   },
   {
    "start": 270,
    "end": 283,
    "text": "And who do you live with? Write your answer in the comments."
   },
   {
    "start": 283,
    "end": 288,
    "text": "Click here to learn some furniture vocabulary."
   },
   {
    "start": 288,
    "end": 296,
    "text": "And click here to listen to people from London talk about where they live. Goodbye."
   },
   {
    "start": 296,
    "end": 302,
    "text": "Bye!"
   }
  ]
 },
 {
  "id": "builtin-m_hgq2smydm",
  "builtin": true,
  "youtubeId": "M_HGq2smydM",
  "title": "Talking about brothers and sisters — Real Easy English",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 0,
    "end": 7,
    "text": "Hello and welcome to Real Easy English, the podcast where we have real conversations in easy English to help you learn."
   },
   {
    "start": 7,
    "end": 9,
    "text": "I'm Georgie. And I'm Neil."
   },
   {
    "start": 9,
    "end": 23,
    "text": "And you can watch a video version of this podcast and get a free worksheet at bbclearningenglish.com."
   },
   {
    "start": 23,
    "end": 31,
    "text": "Hi, Neil. How are you? Hi, Georgie. Yeah, I'm very good. I'm excited. Why? I'm going to a birthday party. Whose birthday party?"
   },
   {
    "start": 31,
    "end": 33,
    "text": "My sister's. Your sister."
   },
   {
    "start": 33,
    "end": 41,
    "text": "Well, that's funny, because today we are talking about brothers and sisters, or siblings. Yeah. Do you have any siblings, Georgie?"
   },
   {
    "start": 41,
    "end": 52,
    "text": "I do. I have one sister. She is younger, but she is taller and more mature and more sensible than I am."
   },
   {
    "start": 52,
    "end": 59,
    "text": "How about you? Exactly the same. Yes, I have a younger sister, but she's a bit more grown-up than me. A better version of you?"
   },
   {
    "start": 59,
    "end": 67,
    "text": "Yeah, definitely. Are you similar? Well, are there any similarities between you and your sister?"
   },
   {
    "start": 67,
    "end": 75,
    "text": "Well, I mean, physically we don't look similar, but some people say we do. I can't really see it."
   },
   {
    "start": 75,
    "end": 83,
    "text": "But I think some aspects of our personality are similar. We like some of the same things."
   },
   {
    "start": 83,
    "end": 92,
    "text": "It's, you know... it's good when we meet, but we don't meet very often. How often? Every few months."
   },
   {
    "start": 92,
    "end": 98,
    "text": "Yeah."
   },
   {
    "start": 98,
    "end": 104,
    "text": "Because, you know, she lives in a different city and has her family and life's busy."
   },
   {
    "start": 104,
    "end": 114,
    "text": "Yeah. I'm lucky because my sister lives in London, so we are able to see each other quite regularly."
   },
   {
    "start": 114,
    "end": 124,
    "text": "So, Georgie, are you close to your sister? Yes. I would say that we are close. Growing up, we weren't so close, I would say."
   },
   {
    "start": 124,
    "end": 126,
    "text": "Although I think she disagrees."
   },
   {
    "start": 126,
    "end": 136,
    "text": "But since we went travelling together, we became closer, because we had this kind of special experience together."
   },
   {
    "start": 136,
    "end": 144,
    "text": "We were very far away from home. We had to do lots of difficult things, you know, organising."
   },
   {
    "start": 144,
    "end": 154,
    "text": "We were, yeah, together against the world so we became close. How about you? Are you close with your sister?"
   },
   {
    "start": 154,
    "end": 162,
    "text": "I think when we're together, we get on well."
   },
   {
    "start": 162,
    "end": 174,
    "text": "But then we can go a long period of time where we don't really talk, and that's... and that's OK. It's life. So you have a sister and you get on well."
   },
   {
    "start": 174,
    "end": 182,
    "text": "But do you wish that you had more siblings. Yes, I wish I had a brother."
   },
   {
    "start": 182,
    "end": 189,
    "text": "It might sound strange, but I've always wanted to know what a boy in my family would look like."
   },
   {
    "start": 189,
    "end": 197,
    "text": "Yeah, it might change the dynamic a little bit, though. What about you? Yeah, when I was younger, I wanted an older brother."
   },
   {
    "start": 197,
    "end": 201,
    "text": "An older brother to kind of show you the way. Yeah?"
   },
   {
    "start": 201,
    "end": 211,
    "text": "Because probably, you know, as the older sibling, you're kind of... you get to do everything first, and you kind of set the rules for everyone else."
   },
   {
    "start": 211,
    "end": 216,
    "text": "But it's funny because the stereotype of older siblings is usually"
   },
   {
    "start": 216,
    "end": 224,
    "text": "that they are more responsible and sensible because they had, you know, the more rules growing up."
   },
   {
    "start": 224,
    "end": 242,
    "text": "And then when the younger sibling comes, they have less rules, or fewer rules. But I think that my sister is the more serious and better behaved one."
   },
   {
    "start": 222,
    "end": 229,
    "text": "Let's recap the vocabulary we heard in the conversation. We had 'siblings', which means brothers and sisters."
   },
   {
    "start": 229,
    "end": 238,
    "text": "We heard 'similar', which means almost, but not exactly the same. We had 'get on with', which means to have a good relationship with someone."
   },
   {
    "start": 238,
    "end": 248,
    "text": "For example, I get on well with my sister. We heard the adjective 'close'. If two people are close, they like each other and they talk to each other often."
   },
   {
    "start": 248,
    "end": 251,
    "text": "And that's it for this episode of Real Easy English."
   },
   {
    "start": 251,
    "end": 259,
    "text": "You can find a worksheet on our website and lots more episodes to help you practise – bbclearningenglish.com. See you then."
   },
   {
    "start": 259,
    "end": 265,
    "text": "Goodbye!"
   }
  ]
 },
 {
  "id": "builtin-0uicwcyrpek",
  "builtin": true,
  "youtubeId": "0UIcwcYrPek",
  "title": "Talking about pets — Real Easy English",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 0,
    "end": 6,
    "text": "Hello and welcome to Real Easy English from BBC Learning English. I'm Neil."
   },
   {
    "start": 6,
    "end": 14,
    "text": "And I'm Georgie. In this podcast we have real conversations in easy English about a different topic each week."
   },
   {
    "start": 14,
    "end": 27,
    "text": "And you can read along with the podcast using the script on our website: BBC Learning English dot com."
   },
   {
    "start": 27,
    "end": 34,
    "text": "Hi, Neil. How are things? Very good, thank you. How are you, Georgie? Yes, I'm pretty good, thank you, as well."
   },
   {
    "start": 34,
    "end": 43,
    "text": "So, Neil, what are we talking about today? We are talking about animals. We'll be talking about pets."
   },
   {
    "start": 43,
    "end": 50,
    "text": "OK, Neil. So do you have any pets? No, I don't have any pets, but I know you do, Georgie."
   },
   {
    "start": 50,
    "end": 56,
    "text": "Yes, I do. I have a black dog called Rafi. — Rafi? — Yeah. Did you choose the name?"
   },
   {
    "start": 56,
    "end": 64,
    "text": "Partly, but it was a decision we made as a family. Mm. Did you have pets as a child?"
   },
   {
    "start": 64,
    "end": 65,
    "text": "Yes, I did."
   },
   {
    "start": 65,
    "end": 74,
    "text": "We used to have cats, actually, we started with cats and then we got a dog and then we also had hamsters."
   },
   {
    "start": 74,
    "end": 83,
    "text": "What about you, Neil? Did you have pets? No, we didn't have pets when I was young. Oh, I did have a goldfish called Gilbert."
   },
   {
    "start": 83,
    "end": 91,
    "text": "But then, later on, when I was a teenager, my parents got a cat and a dog. — Wow. — Mm."
   },
   {
    "start": 91,
    "end": 97,
    "text": "Did you have a good relationship with Gilbert? I don't remember Gilbert, sadly."
   },
   {
    "start": 97,
    "end": 104,
    "text": "But we had a cat that I liked very much and I've never really liked dogs, I'm afraid."
   },
   {
    "start": 104,
    "end": 113,
    "text": "So, Neil, you don't have any pets now and you said you don't like dogs, but will you ever get one?"
   },
   {
    "start": 113,
    "end": 121,
    "text": "No, Georgie, I don't think so. I will never get a dog. That's OK. I mean, they're not for everyone. What was your cat like?"
   },
   {
    "start": 121,
    "end": 128,
    "text": "The cat made me feel very calm, because she sat on my lap and purred."
   },
   {
    "start": 128,
    "end": 137,
    "text": "You just used the word purr. Can you explain what that is? Yeah. 'Purring' is 'the noise that cats make'."
   },
   {
    "start": 137,
    "end": 143,
    "text": "Not miaow. Miaow is... Purring is..."
   },
   {
    "start": 143,
    "end": 153,
    "text": "And the cat made that noise and made me feel calm. Neil, that was a really good purr sound. I would say it was purr-fect!"
   },
   {
    "start": 153,
    "end": 160,
    "text": "So, Georgie, what was your first dog like? My first dog was really lovely."
   },
   {
    "start": 160,
    "end": 164,
    "text": "I actually used to say that she was my best friend."
   },
   {
    "start": 164,
    "end": 173,
    "text": "And we actually have a common expression to describe dogs, which is man's best friend. 'Man' here means 'human', so human's best friend."
   },
   {
    "start": 173,
    "end": 178,
    "text": "That's because dogs are usually quite loyal."
   },
   {
    "start": 178,
    "end": 187,
    "text": "OK, so, Georgie, we've talked about dogs and cats, those kind of pets, and hamsters and goldfish."
   },
   {
    "start": 187,
    "end": 195,
    "text": "But have you ever thought about getting an exotic pet like a snake?"
   },
   {
    "start": 195,
    "end": 203,
    "text": "Erm, no, not really. When I think of pets, I think of fluffy animals with fur."
   },
   {
    "start": 203,
    "end": 212,
    "text": "But I do have a friend that got a scorpion recently, which I really don't understand. Would you ever get an exotic pet?"
   },
   {
    "start": 212,
    "end": 222,
    "text": "No, absolutely not. I think I would be scared of an exotic pet, — to be honest. — Yes. Yeah."
   },
   {
    "start": 222,
    "end": 230,
    "text": "— They just seem dangerous. — Mm."
   },
   {
    "start": 230,
    "end": 240,
    "text": "Let's recap the vocabulary we learned during the conversation. We had 'ever', which means 'at any time'."
   },
   {
    "start": 240,
    "end": 248,
    "text": "And you asked me Georgie, will I ever get a dog? We've had 'never', which means 'not at any time'."
   },
   {
    "start": 248,
    "end": 258,
    "text": "So, Neil, you said you will never get a dog. We heard 'man's best friend', which is 'a common expression to describe dogs'."
   },
   {
    "start": 258,
    "end": 264,
    "text": "And 'purring', 'the noise a cat makes when it's happy'."
   },
   {
    "start": 264,
    "end": 272,
    "text": "That's it for this episode of Real Easy English."
   },
   {
    "start": 276,
    "end": 282,
    "text": "Bye!"
   }
  ]
 },
 {
  "id": "builtin-lrtrnbc3bdq",
  "builtin": true,
  "youtubeId": "lrTRNbC3BDQ",
  "title": "Talking about weekend plans — Real Easy English",
  "channel": "BBC Learning English",
  "level": "A2",
  "cues": [
   {
    "start": 0,
    "end": 6,
    "text": "Hello, I'm Georgie. And I'm Neil. Welcome to Real Easy English from BBC Learning English."
   },
   {
    "start": 6,
    "end": 11,
    "text": "Every week, we have a real conversation in easy English to help you learn."
   },
   {
    "start": 11,
    "end": 26,
    "text": "You can find the vocabulary from this episode and a text version to read along on our website: BBC Learning English dot com."
   },
   {
    "start": 26,
    "end": 34,
    "text": "How are you, Neil? I'm well, thank you, Georgie. How are you? I am pretty good too, thank you. I'm very excited for the weekend."
   },
   {
    "start": 34,
    "end": 43,
    "text": "Oh, really? Well, today we're talking all about the weekend. We're going to talk about what we plan to do at the weekend."
   },
   {
    "start": 43,
    "end": 49,
    "text": "Great! Let's start. So, Georgie, do you have any weekend plans?"
   },
   {
    "start": 49,
    "end": 58,
    "text": "Yes, I do have plans. I'm going to visit my parents at the weekend. So I'm gonna get the train to my home town. What about you?"
   },
   {
    "start": 58,
    "end": 66,
    "text": "I don't really have any special plans, but I might spend lots of time doing sport with my kids."
   },
   {
    "start": 66,
    "end": 75,
    "text": "Mm-hm, nice, which sports? Erm, cricket in the summer and football as well. Nice. So that's what you usually do?"
   },
   {
    "start": 75,
    "end": 83,
    "text": "That's what I usually do. I usually spend most of the weekend taking my kids to sport. Do you like it?"
   },
   {
    "start": 83,
    "end": 90,
    "text": "Actually, I really do. I really do like it. It's fun to watch them trying their hardest."
   },
   {
    "start": 90,
    "end": 94,
    "text": "Ahh, nice. Is there anything else you'd like to do this weekend?"
   },
   {
    "start": 94,
    "end": 106,
    "text": "Well, I might meet up with a friend and we might go for some food or maybe just a drink or we might go to the cinema."
   },
   {
    "start": 106,
    "end": 115,
    "text": "Mm, nice! And how about you, Georgie? What do you plan to do when you get home? Well, we have a lunch with the family."
   },
   {
    "start": 115,
    "end": 124,
    "text": "And we live in the countryside, so we'll probably go for a walk with the dogs and we're likely to go to the pub as well."
   },
   {
    "start": 124,
    "end": 132,
    "text": "Mm. Is this a typical weekend for you? It's not because I don't usually go home to see my parents."
   },
   {
    "start": 132,
    "end": 139,
    "text": "Most weekends I stay in London. I meet some friends. Yeah. So this is not a typical weekend, but it's nice to visit my parents."
   },
   {
    "start": 139,
    "end": 149,
    "text": "Mm. What are you looking forward to? — This weekend? — Yeah. I'm really looking forward to spending time in the countryside."
   },
   {
    "start": 149,
    "end": 156,
    "text": "When I'm in London, I really miss the peace and quiet. And I miss my dog, so I'm looking forward to seeing my dog."
   },
   {
    "start": 156,
    "end": 166,
    "text": "And it's good to get some fresh air. Yes, exactly, exactly. So, Georgie, you said you are looking forward to being in the countryside."
   },
   {
    "start": 166,
    "end": 167,
    "text": "I did."
   },
   {
    "start": 167,
    "end": 174,
    "text": "And 'looking forward to' means that you're 'excited about something you're going to do in the future' or something that you're going to see."
   },
   {
    "start": 174,
    "end": 181,
    "text": "Exactly, yes. Like I'm looking forward to seeing my dog. Is your dog looking forward to seeing you?"
   },
   {
    "start": 181,
    "end": 188,
    "text": "Yes, I'm sure he is. So, Neil, I have quite clear plans. I know what I'm going to do this weekend."
   },
   {
    "start": 188,
    "end": 195,
    "text": "And to talk about plans like that, we usually use 'be going to' or the present continuous."
   },
   {
    "start": 195,
    "end": 204,
    "text": "So I said, \"I'm going to visit my parents at the weekend\". And sometimes we shorten 'going to' to 'gonna' when we're speaking quickly."
   },
   {
    "start": 204,
    "end": 212,
    "text": "Yeah, now, your plans are certain. Mine are not so certain, so I used 'might' and 'may'."
   },
   {
    "start": 212,
    "end": 219,
    "text": "I said I might meet my friend. I may go for a meal or I may go for a drink."
   },
   {
    "start": 219,
    "end": 228,
    "text": "It means I'm not completely sure."
   },
   {
    "start": 228,
    "end": 236,
    "text": "Well, Neil, I'm sure whatever you do this weekend, you'll have a nice time. OK, let's look at the vocabulary we learned during the conversation."
   },
   {
    "start": 236,
    "end": 243,
    "text": "We learned 'might', which we use to talk about possible plans. I might meet my friend."
   },
   {
    "start": 243,
    "end": 251,
    "text": "'Going to' which we use to talk about future plans that are a little bit more certain. So I'm going to visit my parents this weekend."
   },
   {
    "start": 251,
    "end": 265,
    "text": "And 'looking forward to' which means 'to be pleased or excited that something is going to happen'."
   },
   {
    "start": 265,
    "end": 278,
    "text": "Find programmes and activities on our website: BBC Learning English dot com. Bye for now. Goodbye."
   }
  ]
 },
 {
  "id": "builtin-xrzmljrqhvw",
  "builtin": true,
  "youtubeId": "XRZMlJRqhvw",
  "title": "A walk in the park — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 7,
    "end": 11,
    "text": "Feifei: Hello and welcome to The English We Speak. I'm Feifei."
   },
   {
    "start": 11,
    "end": 14,
    "text": "Neil: And I'm Neil. Hey thanks for joining me today, Feifei."
   },
   {
    "start": 14,
    "end": 19,
    "text": "Feifei: No problem, Neil. I wanted to give you my support for your first run in the park."
   },
   {
    "start": 19,
    "end": 22,
    "text": "Neil: Well, this run in the park is only five kilometres."
   },
   {
    "start": 22,
    "end": 26,
    "text": "Feifei: I know, but you're not particularly fit and you haven't done much training."
   },
   {
    "start": 26,
    "end": 30,
    "text": "Neil: Oh don't worry about that - this will be a walk in the park!"
   },
   {
    "start": 30,
    "end": 37,
    "text": "Feifei: Err Neil - I hope you're not thinking of walking around the park - this is a run, a run in the park!"
   },
   {
    "start": 37,
    "end": 45,
    "text": "Neil: I have no intention of walking - it's just an expression that means it's easy to do, especially compared to other activities."
   },
   {
    "start": 45,
    "end": 50,
    "text": "Feifei: I'm glad to hear that because it's just about to start - let's hope you really do find it easy!"
   },
   {
    "start": 50,
    "end": 58,
    "text": "Neil: Don't worry, I will have finished by the time you hear these examples..."
   },
   {
    "start": 58,
    "end": 64,
    "text": "I've been studying for so long, this exam should be a walk in the park."
   },
   {
    "start": 64,
    "end": 72,
    "text": "Oh don't worry about me, I've trekked in the Himalayas, this hill will be a walk in the park!"
   },
   {
    "start": 72,
    "end": 83,
    "text": "The job at the bank will be a walk in the park - you studied economics at university!"
   },
   {
    "start": 83,
    "end": 90,
    "text": "Feifei: You're listening to The English We Speak from BBC Learning English - and Neil has been using the phrase 'a walk in"
   },
   {
    "start": 90,
    "end": 99,
    "text": "the park' to explain that a run in the park is easy, especially when compared to other activities - like running a full marathon, for example."
   },
   {
    "start": 99,
    "end": 109,
    "text": "But where is Neil now? Neil: ...here I am. Oh, that was hard."
   },
   {
    "start": 109,
    "end": 117,
    "text": "Feifei: So that run wasn't a walk in the park then? That's a shame. Neil: Why's that?"
   },
   {
    "start": 117,
    "end": 125,
    "text": "Feifei: Well, I thought that if running in the park was too easy, you could train for next year's London Marathon. It's over"
   },
   {
    "start": 125,
    "end": 131,
    "text": "42 kilometres - that would be no walk in the park."
   },
   {
    "start": 131,
    "end": 139,
    "text": "Neil: Err, could we just park that idea, please?! I'm going to do another activity to keep fit and healthy. Feifei: Oh yes, what's that?"
   },
   {
    "start": 139,
    "end": 148,
    "text": "Neil: Walking. In the park! Feifei: Good idea. Bye! Neil: Bye."
   }
  ]
 },
 {
  "id": "builtin-s_1kb4pbgh0",
  "builtin": true,
  "youtubeId": "S_1KB4PbGh0",
  "title": "Digital detox — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 7,
    "end": 15,
    "text": "Feifei: Hello and welcome to The English We Speak. I'm Feifei. Neil: And I'm Neil. Feifei: Ooo. You don't sound too good, Neil."
   },
   {
    "start": 15,
    "end": 20,
    "text": "What's up? Are you sick? Neil: I feel sick. Feifei: What are the symptoms?"
   },
   {
    "start": 20,
    "end": 28,
    "text": "Neil: OK, Dr Feifei. Here we go: I can't sleep, I feel anxious all the time, I can't concentrate on anything,"
   },
   {
    "start": 28,
    "end": 33,
    "text": "I have itchy eyes, I'm tired, my neck hurts... I've terrible headaches."
   },
   {
    "start": 33,
    "end": 40,
    "text": "Feifei: Ah, I know what the problem is. Do you happen to spend a lot of time online?"
   },
   {
    "start": 40,
    "end": 43,
    "text": "Neil: Yes - all the time."
   },
   {
    "start": 43,
    "end": 48,
    "text": "Feifei: Do you keep your phone with you in bed, at dinner, in the toilet?"
   },
   {
    "start": 48,
    "end": 55,
    "text": "Neil: Yes, yes, yes, of course - what's this got to do with how awful I feel? Feifei: You need a detox."
   },
   {
    "start": 55,
    "end": 62,
    "text": "Neil: A detox? But I haven't drunk any alcohol for months, I exercise every day and I only eat organic food."
   },
   {
    "start": 62,
    "end": 65,
    "text": "Feifei: No - you need a digital detox."
   },
   {
    "start": 65,
    "end": 72,
    "text": "A digital detox is a period of time away from all devices that can connect to the internet."
   },
   {
    "start": 72,
    "end": 79,
    "text": "Neil: I can't do that! It's impossible! It'll get even worse! What if someone likes my status at 4am and I miss it!?"
   },
   {
    "start": 79,
    "end": 83,
    "text": "Feifei: Now that IS a sign you're addicted."
   },
   {
    "start": 83,
    "end": 90,
    "text": "You really do need a digital detox. Let's hear some examples."
   },
   {
    "start": 90,
    "end": 99,
    "text": "My phone broke the day I went on holiday which forced me to have a digital detox. I felt so relaxed."
   },
   {
    "start": 99,
    "end": 110,
    "text": "I spend all day and night on Saturdays on social media so I need a digital detox every Sunday or I'm too tired to go to work on Monday."
   },
   {
    "start": 110,
    "end": 122,
    "text": "Right. Here's the key to the safe I've locked all my gadgets in. I'm going to do this digital detox even if it kills me!"
   },
   {
    "start": 122,
    "end": 132,
    "text": "Feifei: This is The English We Speak from BBC Learning English. And I'm with Neil, who uses his smartphone, tablet and laptop so much, he's made himself ill."
   },
   {
    "start": 132,
    "end": 136,
    "text": "Neil: And Dr Feifei here has prescribed a strict digital detox."
   },
   {
    "start": 136,
    "end": 146,
    "text": "Feifei: We use the word 'detox' more generally to describe a period when you stop doing something harmful - like drinking too much alcohol or eating junk food."
   },
   {
    "start": 146,
    "end": 154,
    "text": "Neil: And so a digital detox is a break from all electronic gadgets. OK, well here's my phone, Feifei."
   },
   {
    "start": 154,
    "end": 164,
    "text": "Feifei: I'll deal with that. Neil: Oh no! I suppose it's for the best. Goodbye."
   },
   {
    "start": 164,
    "end": 172,
    "text": "Feifei: Dr Feifei always knows best."
   }
  ]
 },
 {
  "id": "builtin-cbrn1o6ku7s",
  "builtin": true,
  "youtubeId": "cBrN1O6Ku7s",
  "title": "FOMO — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 8,
    "end": 13,
    "text": "Rob: Hello and welcome to The English We Speak from BBC Learning English. I'm Rob..."
   },
   {
    "start": 13,
    "end": 21,
    "text": "Feifei: And hello, I'm Feifei. We're here to teach you a real English phrase... Rob, what's that you're holding there?"
   },
   {
    "start": 21,
    "end": 28,
    "text": "Rob: Oh this... just a ticket to see one of my favourite rock bands in concert - The Rolling Thrones."
   },
   {
    "start": 28,
    "end": 31,
    "text": "Feifei: Oh great - and I see you've got more than one ticket."
   },
   {
    "start": 31,
    "end": 36,
    "text": "Rob: Yes, that's right, a few of us from the office are going - it's tonight! I'm very excited."
   },
   {
    "start": 36,
    "end": 41,
    "text": "Feifei: Oh right - Rob, it sounds fun - maybe I could get a ticket and join you?"
   },
   {
    "start": 41,
    "end": 49,
    "text": "Rob: Why? You don't like rock music and you always stay in and wash your hair on a Thursday - or so you tell me anyway."
   },
   {
    "start": 49,
    "end": 56,
    "text": "Oh Feifei, I think you've got FOMO. Feifei: I've got 'FOMO'? Is that bad? Is that why you didn't invite me?"
   },
   {
    "start": 56,
    "end": 59,
    "text": "Oh dear, should I go and see a doctor?"
   },
   {
    "start": 59,
    "end": 65,
    "text": "Rob: No, don't see a doctor. FOMO is an acronym for 'fear of missing out'."
   },
   {
    "start": 65,
    "end": 71,
    "text": "It's a worried feeling you have that other people are doing fun things when you are not - you're missing out!"
   },
   {
    "start": 71,
    "end": 78,
    "text": "Feifei: Oh, we'd better hear some examples of other people with FOMO..."
   },
   {
    "start": 78,
    "end": 88,
    "text": "Examples: I know Martha's got FOMO, she's been moaning about not being invited to Wang's karaoke party - but she doesn't even like karaoke!"
   },
   {
    "start": 88,
    "end": 95,
    "text": "All my friends are going on holiday together but I can't afford it so I've got FOMO."
   },
   {
    "start": 95,
    "end": 106,
    "text": "There's a message on Facebook that all the tickets to that gig are sold out - now I have a feeling of FOMO!"
   },
   {
    "start": 106,
    "end": 113,
    "text": "Feifei: So that's FOMO - fear of missing out - which describes a feeling you might have when you feel other people are doing something"
   },
   {
    "start": 113,
    "end": 120,
    "text": "fun, when you are not. Well Rob, now I know what it means, I know I haven't got it."
   },
   {
    "start": 120,
    "end": 124,
    "text": "I just wanted to be sociable, and have some fun with you all."
   },
   {
    "start": 124,
    "end": 130,
    "text": "Rob: Sorry Feifei, even if you could get a ticket, it's boys only I'm afraid."
   },
   {
    "start": 130,
    "end": 138,
    "text": "Feifei: Oh look, I've got a message on my social media feed... is the lead singer of your band called Mick Dagger?"
   },
   {
    "start": 138,
    "end": 142,
    "text": "Rob: Yes, that's him - the finest rock singer around - why?"
   },
   {
    "start": 142,
    "end": 150,
    "text": "Feifei: It says here, he's fallen down the stairs and broken his leg. The rock concert is cancelled!"
   },
   {
    "start": 150,
    "end": 158,
    "text": "Rob: Cancelled? Oh no. Err, what did you say you were doing tonight? Feifei: Washing my hair."
   },
   {
    "start": 158,
    "end": 166,
    "text": "Rob: Any chance I could come round... watch a movie, get a takeaway? Feifei: Oh dear Rob. Have you got FOMO now? Bye."
   },
   {
    "start": 166,
    "end": 172,
    "text": "Rob: Bye."
   }
  ]
 },
 {
  "id": "builtin-kzl4ipbsfew",
  "builtin": true,
  "youtubeId": "KZL4iPBSfEw",
  "title": "Oomph — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 1,
    "end": 5,
    "text": "Hello and welcome to The English We Speak with me, Feifei..."
   },
   {
    "start": 5,
    "end": 10,
    "text": "And me, Roy. Have you seen Rob's new video on social media?"
   },
   {
    "start": 10,
    "end": 19,
    "text": "Yes, it's amazing! He has charm and style - he just has... Ooof!!!"
   },
   {
    "start": 19,
    "end": 32,
    "text": "Yes! Oomph! Rob has oomph and charm - not as much as me of course, but he has some! Wow, Roy! For once you actually got the correct word! Oomph!"
   },
   {
    "start": 32,
    "end": 37,
    "text": "I didn't say oomph - I said ooof!"
   },
   {
    "start": 37,
    "end": 44,
    "text": "I was complaining because I hurt my back earlier putting your cases in your car for you to go on your workcation."
   },
   {
    "start": 44,
    "end": 56,
    "text": "Well, one can never be too prepared when going to the beach. Besides, I need lots of different outfits for when I take pictures. My photos have to have real..."
   },
   {
    "start": 56,
    "end": 63,
    "text": "Oomph - yes, I get it. Your photos need to have energy and be exciting."
   },
   {
    "start": 63,
    "end": 71,
    "text": "Exactly! Well, let's talk more about my oomph right after these examples."
   },
   {
    "start": 71,
    "end": 77,
    "text": "The business owner showed real oomph in her presentation when she was pitching the idea."
   },
   {
    "start": 77,
    "end": 83,
    "text": "I really like the way Eric speaks - he has real energy and oomph."
   },
   {
    "start": 83,
    "end": 90,
    "text": "The dancer showed real oomph in his performance - an energy I haven't seen in a long time!"
   },
   {
    "start": 90,
    "end": 97,
    "text": "You're listening to The English We Speak from BBC Learning English, and we re talking about the word 'oomph'."
   },
   {
    "start": 97,
    "end": 104,
    "text": "If someone or something has 'oomph', they have real energy and excitement."
   },
   {
    "start": 104,
    "end": 116,
    "text": "Some people argue that it is important to have real oomph when making presentations. I'm really good at talking to a room full of people, which means I must have real oomph!"
   },
   {
    "start": 116,
    "end": 125,
    "text": "You're clearly mistaken! I am the one with the oomph! I could sell anything to anyone."
   },
   {
    "start": 125,
    "end": 133,
    "text": "Well, if I bought what you were selling, I could resell it for double the price - that's how much oomph I've got!"
   },
   {
    "start": 133,
    "end": 136,
    "text": "No, Roy. You don't have oomph."
   },
   {
    "start": 136,
    "end": 142,
    "text": "You have a puppy-like charm. It's OK to be envious of my oomph!"
   },
   {
    "start": 142,
    "end": 148,
    "text": "Puppy-like?! I don't chew slippers or chase sticks! I have oomph! Energy!"
   },
   {
    "start": 148,
    "end": 154,
    "text": "Excitement! People have told me that! And who said that?"
   },
   {
    "start": 154,
    "end": 164,
    "text": "Rob. But ironically, he said it when he hurt his back helping me with your cases. Well, I think we all know what he really said!"
   },
   {
    "start": 164,
    "end": 170,
    "text": "Bye, Roy. Bye."
   }
  ]
 },
 {
  "id": "builtin-bplvynhlcvw",
  "builtin": true,
  "youtubeId": "bPlvYNhlcVw",
  "title": "Shout it from the rooftops — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 8,
    "end": 9,
    "text": "Neil: Hello, I'm Neil..."
   },
   {
    "start": 9,
    "end": 19,
    "text": "Feifei: ...and hello, I'm Feifei and welcome to The English We Speak. Neil: Now Feifei, here's a question for you. If you had some news what would you do?"
   },
   {
    "start": 19,
    "end": 21,
    "text": "Feifei: Hmm, I would tell someone of course."
   },
   {
    "start": 21,
    "end": 29,
    "text": "Neil: Yes but some good news, some amazing, incredible news about yourself - like for example, I'm having a baby."
   },
   {
    "start": 29,
    "end": 31,
    "text": "Feifei: Are you really?"
   },
   {
    "start": 31,
    "end": 40,
    "text": "Neil: Of course not - but if you had exciting news like that, how would you tell people? Feifei: I'd use social media... tell all my friends..."
   },
   {
    "start": 40,
    "end": 44,
    "text": "tell everyone in the office... I would shout about it - but not literally."
   },
   {
    "start": 44,
    "end": 54,
    "text": "Neil: Exactly! Which is why, in English, we say we would 'shout it from the rooftops' which means we would share some information publicly so everyone knows."
   },
   {
    "start": 54,
    "end": 61,
    "text": "Feifei: I guess this is how people shared important news before TV, radio and the internet had been invented."
   },
   {
    "start": 61,
    "end": 68,
    "text": "Neil: Exactly. They would climb up somewhere high and shout it out! Let's hear some examples..."
   },
   {
    "start": 68,
    "end": 75,
    "text": "Examples: Congratulations for getting a first in your degree, you should go and shout it from the rooftops!"
   },
   {
    "start": 75,
    "end": 82,
    "text": "I know you won the lottery but don't shout it from the rooftops; otherwise everyone will be after your money!"
   },
   {
    "start": 82,
    "end": 90,
    "text": "We all know Ming is in love with JiYuen, he's been shouting it from the rooftops!"
   },
   {
    "start": 90,
    "end": 100,
    "text": "Feifei: So to shout something from the rooftops means to tell everyone your good news. Hold on a minute Neil, I do have some good news..."
   },
   {
    "start": 100,
    "end": 106,
    "text": "I am getting a pay rise! Neil: Sorry, what did you say? Feifei: I am getting a pay rise!"
   },
   {
    "start": 106,
    "end": 114,
    "text": "Neil: OK, no need to shout. Feifei, be careful, there are some things you don't want to shout from the rooftops - that news will just upset people. Feifei: Like who?"
   },
   {
    "start": 114,
    "end": 124,
    "text": "Neil: Like me. I didn't get one. But congratulations anyway. Both: Bye."
   }
  ]
 },
 {
  "id": "builtin-u5vti-nrmni",
  "builtin": true,
  "youtubeId": "u5vTi-nrMnI",
  "title": "Step on it — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 8,
    "end": 11,
    "text": "Feifei: Welcome to The English We Speak."
   },
   {
    "start": 11,
    "end": 14,
    "text": "It's Feifei here with Rob, and we're in a bit of a rush…"
   },
   {
    "start": 14,
    "end": 19,
    "text": "Rob: …yes yes, I've hurt my foot and we've got to get to hospital. Ouch!"
   },
   {
    "start": 19,
    "end": 27,
    "text": "Feifei: Ooo, it looks nasty Rob – all red and swollen. It was a good job I was driving by when you hurt it."
   },
   {
    "start": 27,
    "end": 35,
    "text": "Rob: Yes yes, thanks for the lift, Feifei. But it really is hurting, so could you step on it, please? Feifei: What? Rob: Step on it!"
   },
   {
    "start": 35,
    "end": 39,
    "text": "Feifei: Oh, OK. If you say so."
   },
   {
    "start": 39,
    "end": 44,
    "text": "Rob: Ow! That was painful – what did you do that for?"
   },
   {
    "start": 44,
    "end": 49,
    "text": "Feifei: You said 'step on it' – I thought that was an odd request, but I did."
   },
   {
    "start": 49,
    "end": 58,
    "text": "Rob: No, Feifei! I meant drive faster – that's what 'step on it' means. It's what you say to someone to ask them to hurry."
   },
   {
    "start": 58,
    "end": 60,
    "text": "That hurt so much."
   },
   {
    "start": 60,
    "end": 72,
    "text": "Feifei: Oops, sorry! Right, well hold on tight, Rob. I will step on it while we hear some examples…"
   },
   {
    "start": 72,
    "end": 77,
    "text": "Taxi! Could you take me to the station, please? And could step on it? I'm late!"
   },
   {
    "start": 77,
    "end": 82,
    "text": "Our coach told us to step on it if we wanted to get to the match on time."
   },
   {
    "start": 82,
    "end": 89,
    "text": "Please step on it, otherwise we're going to miss the plane."
   },
   {
    "start": 89,
    "end": 98,
    "text": "Feifei: This is The English We Speak from BBC Learning English. And we're finding out about the phrase 'step on it', which means 'go faster' or 'hurry up'."
   },
   {
    "start": 98,
    "end": 101,
    "text": "Well, we're nearly at the hospital, Rob."
   },
   {
    "start": 101,
    "end": 110,
    "text": "Rob: Good good, because my foot hurts so much – I need urgent medical attention. Feifei: How exactly did you hurt it?"
   },
   {
    "start": 110,
    "end": 116,
    "text": "Rob: I was playing football and another player stepped on my big toe. It was so painful."
   },
   {
    "start": 116,
    "end": 123,
    "text": "Feifei: What! So you've got me to 'step on it' – and drive at high speed – because someone stepped on your big toe?"
   },
   {
    "start": 123,
    "end": 129,
    "text": "This isn't an emergency, Rob - you can get out and walk. Rob: That's not very nice."
   },
   {
    "start": 129,
    "end": 140,
    "text": "Feifei: You had better step on it, Rob – the casualty department shuts in five minutes. Bye. Rob: Bye."
   }
  ]
 },
 {
  "id": "builtin-7g09els_2-a",
  "builtin": true,
  "youtubeId": "7G09ElS_2-A",
  "title": "That'll teach you! — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 7,
    "end": 16,
    "text": "Neil: Hello, and welcome to The English We Speak with me, Neil and errr... where's Feifei? Feifei: ... sorry I'm late. Hello!"
   },
   {
    "start": 16,
    "end": 18,
    "text": "Neil: Goodness, it's not like you to be late."
   },
   {
    "start": 18,
    "end": 24,
    "text": "You're always so punctual and... smartly dressed. But today you look a mess - If you don't mind me saying."
   },
   {
    "start": 24,
    "end": 33,
    "text": "Feifei: I do mind you saying, Neil. It's been a very stressful morning. I didn't have time to shower, iron my clothes or even have breakfast."
   },
   {
    "start": 33,
    "end": 35,
    "text": "Neil: Hmm. Did you get up late by any chance?"
   },
   {
    "start": 35,
    "end": 40,
    "text": "Feifei: Yes, you're right. I forgot to set my alarm last night. So I overslept!"
   },
   {
    "start": 40,
    "end": 48,
    "text": "Neil: Has this got anything to do with you going out last night? I suppose you're going to tell me you had such a great time, you stayed out later than expected?"
   },
   {
    "start": 48,
    "end": 55,
    "text": "Feifei: Yes, how did you guess? I had one of the best nights out for a long time - but I'm regretting it now!"
   },
   {
    "start": 55,
    "end": 59,
    "text": "Neil: Ah well, that'll teach you for staying out late - enjoying yourself!"
   },
   {
    "start": 59,
    "end": 66,
    "text": "Feifei: 'That'll teach me'? I'm not going to school - nobody is going to 'teach me' not to stay out late."
   },
   {
    "start": 66,
    "end": 75,
    "text": "Neil: It's just a saying, Feifei. You might say it to someone to suggest that they should learn the bad effects of doing something and not repeat it in the future."
   },
   {
    "start": 75,
    "end": 83,
    "text": "In other words, your stress this morning is a suitable punishment for staying out late last night - you won't do it again. Feifei: You sound like my parents!"
   },
   {
    "start": 83,
    "end": 89,
    "text": "Neil: These examples might explain the phrase better..."
   },
   {
    "start": 89,
    "end": 95,
    "text": "You lent some money to Dan and he didn't pay you back - that'll teach you!"
   },
   {
    "start": 95,
    "end": 103,
    "text": "My brother got a speeding ticket for driving too fast down the High Street - that'll teach him!"
   },
   {
    "start": 103,
    "end": 114,
    "text": "The footballer got a red card for his bad tackle and now he'll miss playing in the final - that'll teach him!"
   },
   {
    "start": 114,
    "end": 123,
    "text": "Feifei: This is The English We Speak from BBC Learning English and we're hearing about the phrase 'that'll teach you' which is said to someone to mean they should"
   },
   {
    "start": 123,
    "end": 130,
    "text": "learn from the bad effects of what they've done. I guess we could also say 'it serves you right!'?"
   },
   {
    "start": 130,
    "end": 136,
    "text": "Neil: Yes, it's a very informal but blunt way of saying 'your suffering is your own fault'. And for you it's true."
   },
   {
    "start": 136,
    "end": 142,
    "text": "Feifei: But do you know what, Neil - despite my suffering, I had a really good night out."
   },
   {
    "start": 142,
    "end": 145,
    "text": "Neil: Oh did you? And who did you have this 'great night out' with?"
   },
   {
    "start": 145,
    "end": 155,
    "text": "Feifei: Everyone from the office. We all went to the pub and then onto a nightclub. That'll teach you for leaving the office early, Neil. You left too early and you missed out!"
   },
   {
    "start": 155,
    "end": 166,
    "text": "Neil: Hmm. That's enough teaching for one day. I'm off. Feifei: Bye!"
   }
  ]
 },
 {
  "id": "builtin-tzayt9n6j2i",
  "builtin": true,
  "youtubeId": "tzaYt9N6J2I",
  "title": "The best of both worlds — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 8,
    "end": 13,
    "text": "Feifei: Hello and welcome to The English We Speak, with you Rob... Rob: ...and you, Feifei."
   },
   {
    "start": 13,
    "end": 17,
    "text": "Feifei: Hey Rob, how are you enjoying your new life in the countryside?"
   },
   {
    "start": 17,
    "end": 24,
    "text": "Rob: It's great Feifei. When I get home at night, I get to smell the fresh air and look out on green fields."
   },
   {
    "start": 24,
    "end": 27,
    "text": "Yes, the country life is for me."
   },
   {
    "start": 27,
    "end": 33,
    "text": "Feifei: But come on Rob, you must miss the bright lights and the excitement of living in the city?"
   },
   {
    "start": 33,
    "end": 42,
    "text": "Rob: Well, I get that by coming to work right here in the centre of London. I have a great night out and then slip off to the peace and quiet of the country."
   },
   {
    "start": 42,
    "end": 43,
    "text": "Perfect!"
   },
   {
    "start": 43,
    "end": 50,
    "text": "Feifei: Perfect? I don't think so - the countryside is too quiet. The city is the only place for me."
   },
   {
    "start": 50,
    "end": 57,
    "text": "Rob: No way. I've got the best of both worlds - excitement in the city, relaxation in the country."
   },
   {
    "start": 57,
    "end": 64,
    "text": "Feifei: The best of the both worlds - you think you get the advantages of two very different things at the same time."
   },
   {
    "start": 64,
    "end": 72,
    "text": "Rob: Yes that's right. Let's hear some examples of the phrase 'the best of both worlds' in action..."
   },
   {
    "start": 72,
    "end": 78,
    "text": "Examples: Working part-time means I get the best of both worlds: time with the kids and a steady income."
   },
   {
    "start": 78,
    "end": 86,
    "text": "Our hotel is by the beach and just a short train ride away from the city, so we get the best of both worlds."
   },
   {
    "start": 86,
    "end": 96,
    "text": "We get the best of both worlds with our new car: excellent fuel efficiency and great acceleration and speed."
   },
   {
    "start": 96,
    "end": 104,
    "text": "Feifei: So the phrase 'the best of both worlds' means you have the benefits of two different things and none of the disadvantages."
   },
   {
    "start": 104,
    "end": 111,
    "text": "But surely Rob there must be some negative things about living in the country? Rob: Such as?"
   },
   {
    "start": 111,
    "end": 116,
    "text": "Feifei: No shops, no pubs or clubs, having a long commute to work every day."
   },
   {
    "start": 116,
    "end": 123,
    "text": "Rob: I can cope - anyway, commuting by train is fine - time to relax and shake off the stress of the city."
   },
   {
    "start": 123,
    "end": 126,
    "text": "Feifei: Maybe not today Rob. Rob: Why?"
   },
   {
    "start": 126,
    "end": 133,
    "text": "Feifei: My news feed says there's been a major signal failure - all trains to your village are cancelled!"
   },
   {
    "start": 133,
    "end": 141,
    "text": "Rob: Cancelled? Grrr. So I can't get home! Err, any chance I could sleep on your sofa tonight?"
   },
   {
    "start": 141,
    "end": 150,
    "text": "Feifei: Ha, so maybe it's not always possible to have the best of BOTH worlds Rob? Rob: Maybe! Feifei: Bye. Rob: Bye."
   }
  ]
 },
 {
  "id": "builtin-ehlxowob-qq",
  "builtin": true,
  "youtubeId": "EHLXowOB-QQ",
  "title": "What does 'big deal' mean? — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 7,
    "end": 12,
    "text": "Feifei: Hello and welcome to The English We Speak. I'm Feifei... Rob: And hello, I'm Rob!"
   },
   {
    "start": 12,
    "end": 17,
    "text": "Feifei: You're looking pleased with yourself today, Rob. Rob: I am. Look - biscuits!"
   },
   {
    "start": 17,
    "end": 22,
    "text": "Feifei: Hmm, are biscuits really that exciting?"
   },
   {
    "start": 22,
    "end": 29,
    "text": "Rob: Well, it's not actually the biscuits, it's the price. I got five pence off the packet - a great discount, hey?"
   },
   {
    "start": 29,
    "end": 33,
    "text": "Feifei: Five pence! Big deal!"
   },
   {
    "start": 33,
    "end": 39,
    "text": "Rob: Well, yes it is a big deal, Feifei - a big, big deal. By my calculations it's a five"
   },
   {
    "start": 39,
    "end": 49,
    "text": "per cent discount. So every bite tastes better because it's cheaper! Oh hold on - you're being sarcastic, aren't you?"
   },
   {
    "start": 49,
    "end": 58,
    "text": "Feifei: I am. It's a sarcastic phrase. When we say 'big deal' to someone, we're telling them that we don't think what they've told"
   },
   {
    "start": 58,
    "end": 66,
    "text": "us is very special or impressive. So sorry, Rob - I'm not impressed! Rob: It takes a lot to impress you, Feifei."
   },
   {
    "start": 66,
    "end": 71,
    "text": "How about some impressive examples?"
   },
   {
    "start": 71,
    "end": 78,
    "text": "A: Have you heard - we're getting a 1 per cent pay rise? B: Big deal!"
   },
   {
    "start": 78,
    "end": 88,
    "text": "My brother said he completed the marathon in four hours. Big deal - I did it in three!"
   },
   {
    "start": 88,
    "end": 97,
    "text": "Feifei: This is The English We Speak from BBC Learning English and we're talking about the expression 'big deal', which can be said to someone to show"
   },
   {
    "start": 97,
    "end": 110,
    "text": "you're not impressed by what they've told you. You can also say something is 'no big deal' to mean it's not a serious problem, like this..."
   },
   {
    "start": 110,
    "end": 118,
    "text": "Failing your driving test is no big deal - it happens to people all the time. You can try again next month."
   },
   {
    "start": 118,
    "end": 128,
    "text": "Rob: So that's 'no big deal', but I think saving five pence off a packet of biscuits is a great deal. You know what people say - every penny counts."
   },
   {
    "start": 128,
    "end": 139,
    "text": "Feifei: Rob, you're making a big deal about this - that's another use of 'big deal'. When you make a big deal about something, it means you make a big fuss."
   },
   {
    "start": 139,
    "end": 147,
    "text": "Rob: A big fuss? I bought 100 packets, Feifei, saving five pounds - that's quite a deal don't you think?"
   },
   {
    "start": 147,
    "end": 155,
    "text": "Feifei: 100 packets! That's a bit extreme - you must really love biscuits. What sort are they?"
   },
   {
    "start": 155,
    "end": 160,
    "text": "Rob: They are chocolate digestives. Feifei: Oh chocolate digestives!"
   },
   {
    "start": 160,
    "end": 167,
    "text": "My favourite - OK then, Rob, open them up and let's start munching."
   },
   {
    "start": 167,
    "end": 176,
    "text": "Rob: Ha! I can see you are impressed with my 'big deal'. Bye. Feifei: Bye."
   }
  ]
 },
 {
  "id": "builtin-sov0ztexba0",
  "builtin": true,
  "youtubeId": "sOV0ztexBA0",
  "title": "What does 'lowkey' mean? — The English We Speak",
  "channel": "BBC Learning English",
  "level": "B1",
  "cues": [
   {
    "start": 8,
    "end": 15,
    "text": "Hello and welcome to The English We Speak with me, Feifei... ...and me, Roy."
   },
   {
    "start": 15,
    "end": 22,
    "text": "We may sound a little different - that's because we are not able to record in our normal studios during the coronavirus outbreak."
   },
   {
    "start": 22,
    "end": 30,
    "text": "Now Roy, stop using your phone! We're trying to talk! Ahhh I know what game you're playing!"
   },
   {
    "start": 30,
    "end": 42,
    "text": "You're probably too embarrassed to tell people which game it is - and in this programme we have a word to use when you want to be discreet, or not let people know something."
   },
   {
    "start": 42,
    "end": 49,
    "text": "Well I absolutely love this new app game - it's the one where you play as a dog that has to"
   },
   {
    "start": 49,
    "end": 54,
    "text": "catch bananas and throw them through a hoop! Have you played it?"
   },
   {
    "start": 54,
    "end": 64,
    "text": "I know the one! It's called 'Banana catching dog hoop challenge - the game'. I am lowkey addicted to playing it."
   },
   {
    "start": 64,
    "end": 67,
    "text": "What? Why did you say 'lowkey'?"
   },
   {
    "start": 67,
    "end": 76,
    "text": "Ahh, I used that word because I don't want everyone to know what I'm doing. Surely you have some self-respect and don't want"
   },
   {
    "start": 76,
    "end": 80,
    "text": "people to know that you're playing a game for 8 year olds?"
   },
   {
    "start": 80,
    "end": 90,
    "text": "No, I don't care what people think of me. I still watch cartoons, play video games and read comics."
   },
   {
    "start": 90,
    "end": 101,
    "text": "Well, I'm sure there's something you want to be discreet about. We'll find out right after these examples."
   },
   {
    "start": 101,
    "end": 110,
    "text": "I lowkey love watching romantic comedies. I tell my girlfriend I don't, but secretly I do. He is lowkey in love with Eric!"
   },
   {
    "start": 110,
    "end": 117,
    "text": "He talks about him all the time, but he won't admit it. I lowkey fell over walking to the shops."
   },
   {
    "start": 117,
    "end": 125,
    "text": "I'm so embarrassed. This is The English We Speak from BBC"
   },
   {
    "start": 125,
    "end": 133,
    "text": "Learning English and we're talking about the word 'lowkey', which is used when you don't want to admit to something."
   },
   {
    "start": 133,
    "end": 140,
    "text": "Most people know 'low-key' as an adjective which describes things - such as events - that are quiet."
   },
   {
    "start": 140,
    "end": 146,
    "text": "Like a low-key wedding - one without many guests held in a modest venue."
   },
   {
    "start": 146,
    "end": 154,
    "text": "In the use in this programme, lowkey is used as an adverb to mean 'secretly' or 'moderately'."
   },
   {
    "start": 154,
    "end": 160,
    "text": "It's also spelt as one word. You know the opposite to 'lowkey' is 'high key'?"
   },
   {
    "start": 160,
    "end": 167,
    "text": "When you're proud about something and you want everyone to know, you use the term 'high key'."
   },
   {
    "start": 167,
    "end": 171,
    "text": "Roy. I'm more subtle and discreet than you."
   },
   {
    "start": 171,
    "end": 176,
    "text": "Well, I high key love playing video games - even that app game."
   },
   {
    "start": 176,
    "end": 182,
    "text": "Yes, I know it's meant for young children, but it's still really cool."
   },
   {
    "start": 182,
    "end": 186,
    "text": "I lowkey enjoy them too, - I don't want to tell anyone."
   },
   {
    "start": 186,
    "end": 196,
    "text": "Well, I lowkey have about twenty other games like 'Banana catching dog hoop challenge - the game' on my phone!"
   },
   {
    "start": 196,
    "end": 204,
    "text": "I knew it! I knew you'd want to be low-key about something. Do you want to play one? Of course, I do! Bye, Roy."
   },
   {
    "start": 204,
    "end": 212,
    "text": "Bye."
   }
  ]
 },
 {
  "id": "builtin-d-2p86fvqf4",
  "builtin": true,
  "youtubeId": "D-2p86FvqF4",
  "title": "Are all of your memories real? — Daniel L. Schacter",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 6,
    "end": 13,
    "text": "In a study in the 1990s, participants recalled getting lost in a shopping mall as children."
   },
   {
    "start": 13,
    "end": 23,
    "text": "Some shared these memories in vivid detail— one even remembered that the old man who rescued him was wearing a flannel shirt."
   },
   {
    "start": 23,
    "end": 28,
    "text": "But none of these people had actually gotten lost in a mall."
   },
   {
    "start": 28,
    "end": 35,
    "text": "They produced these false memories when the psychologists conducting the study told them they’d gotten lost,"
   },
   {
    "start": 35,
    "end": 40,
    "text": "and although they might not remember the incident, their parents had confirmed it."
   },
   {
    "start": 40,
    "end": 48,
    "text": "And it wasn’t just one or two people who thought they remembered getting lost— a quarter of the participants did."
   },
   {
    "start": 48,
    "end": 54,
    "text": "These findings may sound unbelievable, but they actually reflect a very common experience."
   },
   {
    "start": 54,
    "end": 57,
    "text": "Our memories are sometimes unreliable."
   },
   {
    "start": 57,
    "end": 70,
    "text": "And though we still don’t know precisely what causes this fallibility on a neurological level, research has highlighted some of the most common ways our memories diverge from what actually happened."
   },
   {
    "start": 70,
    "end": 82,
    "text": "The mall study highlights how we can incorporate information from outside sources, like other people or the news, into our personal recollections without realizing it."
   },
   {
    "start": 82,
    "end": 87,
    "text": "This kind of suggestibility is just one influence on our memories."
   },
   {
    "start": 87,
    "end": 99,
    "text": "Take another study, in which researchers briefly showed a random collection of photographs to a group of participants, including images of a university campus none of them had ever visited."
   },
   {
    "start": 99,
    "end": 110,
    "text": "When shown the images three weeks later, a majority of participants said that they had probably or definitely visited the campus in the past."
   },
   {
    "start": 110,
    "end": 121,
    "text": "The participants misattributed information from one context— an image they’d seen— onto another— a memory of something they believed they actually experienced."
   },
   {
    "start": 121,
    "end": 129,
    "text": "In another experiment, people were shown an image of a magnifying glass, and then told to imagine a lollipop."
   },
   {
    "start": 129,
    "end": 133,
    "text": "They frequently recalled that they saw the magnifying glass and the lollipop."
   },
   {
    "start": 133,
    "end": 141,
    "text": "They struggled to link the objects to the correct context— whether they actually saw them, or simply imagined them."
   },
   {
    "start": 141,
    "end": 152,
    "text": "Another study, where a psychologist questioned over 2,000 people on their views about the legalization of marijuana, highlights yet another kind of influence on memory."
   },
   {
    "start": 152,
    "end": 158,
    "text": "Participants answered questions in 1973 and 1982."
   },
   {
    "start": 158,
    "end": 166,
    "text": "Those who said they had supported marijuana legalization in 1973, but reported they were against it in 1982,"
   },
   {
    "start": 166,
    "end": 177,
    "text": "were more likely to recall that they were actually against legalization in 1973— bringing their old views in line with their current ones."
   },
   {
    "start": 177,
    "end": 184,
    "text": "Our current opinions, feelings, and experiences can bias our memories of how we felt in the past."
   },
   {
    "start": 184,
    "end": 196,
    "text": "In another study, researchers gave two groups of participants background information on a historical war and asked them to rate the likelihood that each side would win."
   },
   {
    "start": 196,
    "end": 207,
    "text": "They gave each group the same information, except that they only told one group who had actually won the war— the other group didn’t know the real world outcome."
   },
   {
    "start": 207,
    "end": 215,
    "text": "In theory, both groups’ answers should be similar, because the likelihood of each side winning isn’t effected by who actually won—"
   },
   {
    "start": 215,
    "end": 224,
    "text": "if there’s a 20% chance of thunderstorms, and a thunderstorm happens, the chance of thunderstorms doesn’t retroactively go up to 100%."
   },
   {
    "start": 224,
    "end": 233,
    "text": "Still, the group that knew how the war ended rated the winning side as more likely to win than the group who did not."
   },
   {
    "start": 233,
    "end": 238,
    "text": "All of these fallibilities of memory can have real-world impacts."
   },
   {
    "start": 238,
    "end": 250,
    "text": "If police interrogations use leading questions with eye witnesses or suspects, suggestibility could result in incorrect identifications or unreliable confessions."
   },
   {
    "start": 250,
    "end": 257,
    "text": "Even in the absence of leading questions, misattribution can lead to inaccurate eyewitness testimony."
   },
   {
    "start": 257,
    "end": 266,
    "text": "In a courtroom, if a judge rules a piece of evidence inadmissible and tells jurors to disregard it, they may not be able to do so."
   },
   {
    "start": 266,
    "end": 277,
    "text": "In a medical setting, if a patient seeks a second opinion and the second physician is aware of the first one’s diagnosis, that knowledge may bias their conclusion."
   },
   {
    "start": 277,
    "end": 283,
    "text": "Our memories are not ironclad representations of reality, but subjective perceptions."
   },
   {
    "start": 283,
    "end": 290,
    "text": "And there’s not necessarily anything wrong with that— the problems arise when we treat memory as fact,"
   },
   {
    "start": 290,
    "end": 300,
    "text": "rather than accepting this fundamental truth about the nature of our recollections."
   }
  ]
 },
 {
  "id": "builtin-v-t1z5-optu",
  "builtin": true,
  "youtubeId": "v-t1Z5-oPtU",
  "title": "How stress affects your body",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 8,
    "end": 14,
    "text": "Cramming for a test? Trying to get more done than you have time to do?"
   },
   {
    "start": 14,
    "end": 20,
    "text": "Stress is a feeling we all experience when we are challenged or overwhelmed."
   },
   {
    "start": 20,
    "end": 29,
    "text": "But more than just an emotion, stress is a hardwired physical response that travels throughout your entire body."
   },
   {
    "start": 29,
    "end": 38,
    "text": "In the short term, stress can be advantageous, but when activated too often or too long, your primitive fight or flight stress response"
   },
   {
    "start": 38,
    "end": 46,
    "text": "not only changes your brain but also damages many of the other organs and cells throughout your body."
   },
   {
    "start": 46,
    "end": 55,
    "text": "Your adrenal gland releases the stress hormones cortisol, epinephrine, also known as adrenaline, and norepinephrine."
   },
   {
    "start": 55,
    "end": 61,
    "text": "As these hormones travel through your blood stream, they easily reach your blood vessels and heart."
   },
   {
    "start": 61,
    "end": 69,
    "text": "Adrenaline causes your heart to beat faster and raises your blood pressure, over time causing hypertension."
   },
   {
    "start": 69,
    "end": 76,
    "text": "Cortisol can also cause the endothelium, or inner lining of blood vessels, to not function normally."
   },
   {
    "start": 76,
    "end": 85,
    "text": "Scientists now know that this is an early step in triggering the process of atherosclerosis or cholesterol plaque build up in your arteries."
   },
   {
    "start": 85,
    "end": 91,
    "text": "Together, these changes increase your chances of a heart attack or stroke."
   },
   {
    "start": 91,
    "end": 96,
    "text": "When your brain senses stress, it activates your autonomic nervous system."
   },
   {
    "start": 96,
    "end": 107,
    "text": "Through this network of nerve connections, your big brain communicates stress to your enteric, or intestinal nervous system."
   },
   {
    "start": 107,
    "end": 114,
    "text": "Besides causing butterflies in your stomach, this brain-gut connection can disturb the natural rhythmic contractions"
   },
   {
    "start": 114,
    "end": 125,
    "text": "that move food through your gut, leading to irritable bowel syndrome, and can increase your gut sensitivity to acid, making you more likely to feel heartburn."
   },
   {
    "start": 125,
    "end": 136,
    "text": "Via the gut’s nervous system, stress can also change the composition and function of your gut bacteria, which may affect your digestive and overall health."
   },
   {
    "start": 136,
    "end": 144,
    "text": "Speaking of digestion, does chronic stress affect your waistline? Well, yes. Cortisol can increase your appetite."
   },
   {
    "start": 144,
    "end": 153,
    "text": "It tells your body to replenish your energy stores with energy dense foods and carbs, causing you to crave comfort foods."
   },
   {
    "start": 153,
    "end": 161,
    "text": "High levels of cortisol can also cause you to put on those extra calories as visceral or deep belly fat."
   },
   {
    "start": 161,
    "end": 164,
    "text": "This type of fat doesn’t just make it harder to button your pants."
   },
   {
    "start": 164,
    "end": 173,
    "text": "It is an organ that actively releases hormones and immune system chemicals called cytokines that can increase your risk of developing chronic diseases, such as heart disease and insulin resistance."
   },
   {
    "start": 173,
    "end": 181,
    "text": "Meanwhile, stress hormones affect immune cells in a variety of ways."
   },
   {
    "start": 181,
    "end": 187,
    "text": "Initially, they help prepare to fight invaders and heal after injury, but chronic stress can dampen function of some immune cells, make you more susceptible to infections, and slow the rate you heal."
   },
   {
    "start": 187,
    "end": 195,
    "text": "Want to live a long life? You may have to curb your chronic stress."
   },
   {
    "start": 195,
    "end": 199,
    "text": "That’s because it has even been associated with shortened telomeres, the shoelace tip ends of chromosomes that measure a cell’s age."
   },
   {
    "start": 199,
    "end": 208,
    "text": "Telomeres cap chromosomes to allow DNA to get copied every time a cell divides without damaging the cell’s genetic code, and they shorten with each cell division."
   },
   {
    "start": 208,
    "end": 219,
    "text": "When telomeres become too short, a cell can no longer divide and it dies."
   },
   {
    "start": 219,
    "end": 224,
    "text": "As if all that weren’t enough, chronic stress has even more ways it can sabotage your health, including acne, hair loss,"
   },
   {
    "start": 224,
    "end": 233,
    "text": "sexual dysfunction, headaches, muscle tension, difficulty concentrating, fatigue, and irritability."
   },
   {
    "start": 233,
    "end": 241,
    "text": "So, what does all this mean for you? Your life will always be filled with stressful situations."
   },
   {
    "start": 241,
    "end": 247,
    "text": "But what matters to your brain and entire body is how you respond to that stress."
   },
   {
    "start": 247,
    "end": 260,
    "text": "If you can view those situations as challenges you can control and master, rather than as threats that are insurmountable, you will perform better in the short run and stay healthy in the long run."
   }
  ]
 },
 {
  "id": "builtin-qytj-dbxmkq",
  "builtin": true,
  "youtubeId": "Qytj-DbXMKQ",
  "title": "How Thor got his hammer",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 8,
    "end": 13,
    "text": "Loki the mischief-maker, was writhing uncomfortably in Thor’s iron grip."
   },
   {
    "start": 13,
    "end": 21,
    "text": "The previous night, while the rest of the gods slept, he’d snuck up on Thor’s wife Sif and shorn off her beautiful hair."
   },
   {
    "start": 21,
    "end": 28,
    "text": "It’d seemed like a funny prank at the time, but now Thor was about to break every bone in his body."
   },
   {
    "start": 28,
    "end": 36,
    "text": "Loki had to think of some way to fix what he’d done. Yet who could replace Sif’s matchless hair, golden like a field of summer wheat?"
   },
   {
    "start": 36,
    "end": 45,
    "text": "The dwarves! – their legendary smiths could make anything. So Loki rushed to their realm, deep within the mountains of the earth."
   },
   {
    "start": 45,
    "end": 52,
    "text": "Even before he arrived, the wily Loki was already scheming how he would get the dwarves to do his bidding."
   },
   {
    "start": 52,
    "end": 57,
    "text": "He decided that his best bet was to pit two families against each other."
   },
   {
    "start": 57,
    "end": 65,
    "text": "He first visited the masterful sons of Ivaldi. He told them that their rivals, a pair of brothers named Brokk and Eitri,"
   },
   {
    "start": 65,
    "end": 72,
    "text": "had claimed that they were the best craftsmen in the world and were determined to prove it in a competition."
   },
   {
    "start": 72,
    "end": 80,
    "text": "The rules were that each family had to create three gifts for the gods, including, for the Ivaldis, golden hair."
   },
   {
    "start": 80,
    "end": 89,
    "text": "Then Loki visited Brokk and Eitri, and told them the same thing, only now claiming that the sons of Ivaldi had issued the challenge."
   },
   {
    "start": 89,
    "end": 98,
    "text": "But Brokk and Eitri couldn’t be fooled so easily, and only agreed to participate if Loki put his own head on the line."
   },
   {
    "start": 98,
    "end": 105,
    "text": "Literally—if Brokk and Eitri won, Loki would forfeit his head to them."
   },
   {
    "start": 105,
    "end": 114,
    "text": "Loki had no choice but to agree, and to save himself had to find a way to make sure the sons of Ivaldi emerged victorious."
   },
   {
    "start": 114,
    "end": 124,
    "text": "Both sets of dwarves got to work. Eitri set Brokk to man the bellows and told him not to stop for any reason, or the treasures would be ruined."
   },
   {
    "start": 124,
    "end": 127,
    "text": "Soon a strange black fly flew into the room."
   },
   {
    "start": 127,
    "end": 133,
    "text": "As a piece of pigskin was placed in the forge, the fly stung Brokk’s hand, but he didn’t flinch."
   },
   {
    "start": 133,
    "end": 140,
    "text": "Next, while Eitri worked a block of gold, the fly bit Brokk on the neck. The dwarf carried on."
   },
   {
    "start": 140,
    "end": 150,
    "text": "Finally, Eitri placed a piece of iron in the furnace. This time the fly landed right on Brokk’s eyelid and bit as hard as it could."
   },
   {
    "start": 150,
    "end": 159,
    "text": "The pain was so intense Brokk flinched."
   },
   {
    "start": 159,
    "end": 168,
    "text": "And for just a split second, Brokk’s hand left the bellows. That’s all it took; their final treasure hadn’t stayed in the fire long enough."
   },
   {
    "start": 168,
    "end": 172,
    "text": "Loki now reappeared in his normal form, overjoyed by their failure, and accompanied the dwarves to present their treasures to the gods."
   },
   {
    "start": 172,
    "end": 179,
    "text": "First, Loki presented the treasures from the sons of Ivaldi."
   },
   {
    "start": 179,
    "end": 185,
    "text": "Their golden hair bound to Sif’s head and continued to grow, leaving her even more radiant than before."
   },
   {
    "start": 185,
    "end": 193,
    "text": "Next, for Odin the all-father, a magnificent spear that could pierce through anything."
   },
   {
    "start": 193,
    "end": 197,
    "text": "And finally a small cloth that unfolded into a mighty ship built for Freyr, god of the harvest."
   },
   {
    "start": 197,
    "end": 205,
    "text": "Then Brokk presented their treasures."
   },
   {
    "start": 205,
    "end": 212,
    "text": "For Freyr they’d forged a golden-bristled boar who’d pull Freyr’s chariot across the sky faster than any horse."
   },
   {
    "start": 212,
    "end": 219,
    "text": "For Odin, a golden arm ring which would make eight more identical rings on every ninth night."
   },
   {
    "start": 219,
    "end": 223,
    "text": "And for Thor, a hammer called Mjolnir. Its handle was too short, and Loki smirked at the obvious defect."
   },
   {
    "start": 223,
    "end": 230,
    "text": "But then Brokk revealed its abilities."
   },
   {
    "start": 230,
    "end": 240,
    "text": "Mjolnir would never shatter, never miss its mark and always return to Thor’s hand when thrown."
   },
   {
    "start": 240,
    "end": 250,
    "text": "Despite the short handle, the gods all agreed this was the finest gift of all. Remembering what was at stake, Loki tried to flee, but Thor reached him first."
   },
   {
    "start": 250,
    "end": 255,
    "text": "But before the dwarves could have their due, clever Loki pointed out that they had won the rights to his head, but not his neck, and thus had no right to cut it."
   },
   {
    "start": 255,
    "end": 267,
    "text": "All begrudgingly admitted the truth in that, but Brokk would have the last laugh. Taking his brother’s awl, he pierced it through Loki’s lips and sewed his mouth shut, so the trickster god could no longer spread his malicious deceit."
   },
   {
    "start": 267,
    "end": 270,
    "text": "Yet the irony was not lost on the gods."
   },
   {
    "start": 270,
    "end": 282,
    "text": "For it was Loki’s deceit that had brought them these fine treasures and given Thor the hammer for which he’s still known today."
   }
  ]
 },
 {
  "id": "builtin-idbdxtmnome",
  "builtin": true,
  "youtubeId": "iDbdXTMnOmE",
  "title": "How to manage your time more effectively (according to machines) — Brian Christian",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 13,
    "end": 25,
    "text": "In the summer of 1997, NASA's Pathfinder spacecraft landed on the surface of Mars, and began transmitting incredible, iconic images back to Earth."
   },
   {
    "start": 25,
    "end": 30,
    "text": "But several days in, something went terribly wrong. The transmissions stopped."
   },
   {
    "start": 30,
    "end": 39,
    "text": "Pathfinder was, in effect, procrastinating: keeping itself fully occupied but failing to do its most important work."
   },
   {
    "start": 39,
    "end": 44,
    "text": "What was going on? There was a bug, it turned out, in its scheduler."
   },
   {
    "start": 44,
    "end": 54,
    "text": "Every operating system has something called the scheduler that tells the CPU how long to work on each task before switching, and what to switch to."
   },
   {
    "start": 54,
    "end": 62,
    "text": "Done right, computers move so fluidly between their various responsibilities, they give the illusion of doing everything simultaneously."
   },
   {
    "start": 62,
    "end": 70,
    "text": "But we all know what happens when things go wrong. This should give us, if nothing else, some measure of consolation."
   },
   {
    "start": 70,
    "end": 73,
    "text": "Even computers get overwhelmed sometimes."
   },
   {
    "start": 73,
    "end": 81,
    "text": "Maybe learning about the computer science of scheduling can give us some ideas about our own human struggles with time."
   },
   {
    "start": 81,
    "end": 88,
    "text": "One of the first insights is that all the time you spend prioritizing your work is time you aren't spending doing it."
   },
   {
    "start": 88,
    "end": 97,
    "text": "For instance, let's say when you check your inbox, you scan all the messages, choosing which is the most important. Once you've dealt with that one, you repeat."
   },
   {
    "start": 97,
    "end": 103,
    "text": "Seems sensible, but there's a problem here. This is what's known as a quadratic-time algorithm."
   },
   {
    "start": 103,
    "end": 111,
    "text": "With an inbox that's twice as full, these passes will take twice as long and you'll need to do twice as many of them!"
   },
   {
    "start": 111,
    "end": 115,
    "text": "This means four times the work."
   },
   {
    "start": 115,
    "end": 121,
    "text": "The programmers of the operating system Linux encountered a similar problem in 2003."
   },
   {
    "start": 121,
    "end": 130,
    "text": "Linux would rank every single one of its tasks in order of importance, and sometimes spent more time ranking tasks than doing them."
   },
   {
    "start": 130,
    "end": 138,
    "text": "The programmers’ counterintuitive solution was to replace this full ranking with a limited number of priority “buckets.”"
   },
   {
    "start": 138,
    "end": 146,
    "text": "The system was less precise about what to do next but more than made up for it by spending more time making progress."
   },
   {
    "start": 146,
    "end": 152,
    "text": "So with your emails, insisting on always doing the very most important thing first could lead to a meltdown."
   },
   {
    "start": 152,
    "end": 158,
    "text": "Waking up to an inbox three times fuller than normal could take nine times longer to clear."
   },
   {
    "start": 158,
    "end": 163,
    "text": "You’d be better off replying in chronological order, or even at random!"
   },
   {
    "start": 163,
    "end": 171,
    "text": "Surprisingly, sometimes giving up on doing things in the perfect order may be the key to getting them done."
   },
   {
    "start": 171,
    "end": 178,
    "text": "Another insight that emerges from computer scheduling has to do with one of the most prevalent features of modern life: interruptions."
   },
   {
    "start": 178,
    "end": 191,
    "text": "When a computer goes from one task to another, it has to do what's called a context switch, bookmarking its place in one task, moving old data out of its memory and new data in."
   },
   {
    "start": 191,
    "end": 194,
    "text": "Each of these actions comes at a cost."
   },
   {
    "start": 194,
    "end": 203,
    "text": "The insight here is that there’s a fundamental tradeoff between productivity and responsiveness. Getting serious work done means minimizing context switches."
   },
   {
    "start": 203,
    "end": 212,
    "text": "But being responsive means reacting anytime something comes up. These two principles are fundamentally in tension."
   },
   {
    "start": 212,
    "end": 221,
    "text": "Recognizing this tension allows us to decide where we want to strike that balance. The obvious solution is to minimize interruptions."
   },
   {
    "start": 221,
    "end": 225,
    "text": "The less obvious one is to group them."
   },
   {
    "start": 225,
    "end": 236,
    "text": "If no notification or email requires a response more urgently than once an hour, say, then that’s exactly how often you should check them. No more."
   },
   {
    "start": 236,
    "end": 242,
    "text": "In computer science, this idea goes by the name of interrupt coalescing."
   },
   {
    "start": 242,
    "end": 247,
    "text": "Rather than dealing with things as they come up – Oh, the mouse was moved? A key was pressed?"
   },
   {
    "start": 247,
    "end": 254,
    "text": "More of that file downloaded? – the system groups these interruptions together based on how long they can afford to wait."
   },
   {
    "start": 254,
    "end": 261,
    "text": "In 2013, interrupt coalescing triggered a massive improvement in laptop battery life."
   },
   {
    "start": 261,
    "end": 270,
    "text": "This is because deferring interruptions lets a system check everything at once, then quickly re-enter a low-power state."
   },
   {
    "start": 270,
    "end": 273,
    "text": "As with computers, so it is with us."
   },
   {
    "start": 273,
    "end": 286,
    "text": "Perhaps adopting a similar approach might allow us users to reclaim our own attention, and give us back one of the things that feels so rare in modern life: rest."
   }
  ]
 },
 {
  "id": "builtin-cqgmozfr_gm",
  "builtin": true,
  "youtubeId": "CqgmozFr_GM",
  "title": "How to stay calm under pressure — Noa Kageyama and Pen-Pen Chen",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 6,
    "end": 10,
    "text": "Your favorite athlete closes in for a victorious win."
   },
   {
    "start": 10,
    "end": 15,
    "text": "The crowd holds its breath, and, at the crucial moment, she misses the shot."
   },
   {
    "start": 15,
    "end": 24,
    "text": "That competitor just experienced the phenomenon known as \"choking,\" where despite months, even years, of practice, a person fails right when it matters most."
   },
   {
    "start": 24,
    "end": 31,
    "text": "Choking is common in sports, where performance often occurs under intense pressure and depends on key moments."
   },
   {
    "start": 31,
    "end": 39,
    "text": "And yet, performance anxiety also haunts public speakers, contestants in spelling bees, and even world-famous musicians."
   },
   {
    "start": 39,
    "end": 46,
    "text": "Most people intuitively blame it on their nerves, but why does being nervous undermine expert performance?"
   },
   {
    "start": 46,
    "end": 54,
    "text": "There are two sets of theories, which both say that primarily, choking under pressure boils down to focus."
   },
   {
    "start": 54,
    "end": 57,
    "text": "First, there are the distraction theories."
   },
   {
    "start": 57,
    "end": 67,
    "text": "These suggest that performance suffers when the mind is preoccupied with worries, doubts, or fears, instead of focusing its attention on performing the task at hand."
   },
   {
    "start": 67,
    "end": 76,
    "text": "When relevant and irrelevant thoughts compete for the same attention, something has to give. The brain can only process so much information at once."
   },
   {
    "start": 76,
    "end": 86,
    "text": "Tasks that challenge working memory, the mental “scratch pad” we use to temporarily store phone numbers and grocery lists, are especially vulnerable to pressure."
   },
   {
    "start": 86,
    "end": 96,
    "text": "In a 2004 study, a group of university students were asked to perform math problems, some easy, others more complex and memory-intensive."
   },
   {
    "start": 96,
    "end": 104,
    "text": "Half the students completed both problem types with nothing at stake, while the others completed them when calm and under pressure."
   },
   {
    "start": 104,
    "end": 112,
    "text": "While everyone did well on the easy problems, those who were stressed performed worse on the more difficult, memory-intensive tasks."
   },
   {
    "start": 112,
    "end": 118,
    "text": "Explicit monitoring theories make up the second group of explanations for choking under pressure."
   },
   {
    "start": 118,
    "end": 123,
    "text": "They’re concerned with how pressure can cause people to overanalyze the task at hand."
   },
   {
    "start": 123,
    "end": 131,
    "text": "Here, the logic goes that once a skill becomes automatic, thinking about its precise mechanics interferes with your ability to do it."
   },
   {
    "start": 131,
    "end": 136,
    "text": "Tasks we do unconsciously seem to be most vulnerable to this kind of choking."
   },
   {
    "start": 136,
    "end": 143,
    "text": "A study on competitive golfers compared their performance when instructed to simply focus on putting as accurately as possible,"
   },
   {
    "start": 143,
    "end": 149,
    "text": "versus when they were primed to be acutely aware of the mechanics of their putting stroke."
   },
   {
    "start": 149,
    "end": 159,
    "text": "Golfers usually perform this action subconsciously, so those who suddenly tuned in to the precise details of their own moves also became worse at making accurate shots."
   },
   {
    "start": 159,
    "end": 162,
    "text": "Choking may not be inevitable for everyone though."
   },
   {
    "start": 162,
    "end": 172,
    "text": "Research suggests that some are more susceptible than others, especially those who are self-conscious, anxious, and afraid of being judged negatively by others."
   },
   {
    "start": 172,
    "end": 178,
    "text": "So, how can we avoid choking when it really counts? First, it helps to practice under stressful conditions."
   },
   {
    "start": 178,
    "end": 190,
    "text": "In a study on expert dart players, researchers found that those who hadn’t practiced under stress performed worse when anxious, compared to those who had become accustomed to pressure."
   },
   {
    "start": 190,
    "end": 197,
    "text": "Secondly, many performers extol the virtues of a pre-performance routine, whether it’s taking a few deep breaths,"
   },
   {
    "start": 197,
    "end": 201,
    "text": "repeating a cue word, or doing a rhythmic sequence of movements."
   },
   {
    "start": 201,
    "end": 210,
    "text": "Studies on golfing, bowling, and water polo find that short rituals can lead to more consistent and accurate performance under pressure."
   },
   {
    "start": 210,
    "end": 221,
    "text": "And thirdly, researchers have shown that having an external focus on the ultimate goal works better than an internal focus, where someone is tuned into the mechanics of what they’re doing."
   },
   {
    "start": 221,
    "end": 231,
    "text": "A study of experienced golfers revealed that those who hit chip shots while focused on the flight of the ball performed significantly better than those who focused on the motion of their arms."
   },
   {
    "start": 231,
    "end": 241,
    "text": "So, perhaps we can modify that age-old saying: practice, under pressure, with focus, and with that glorious end goal in sight, makes perfect."
   }
  ]
 },
 {
  "id": "builtin-mmmoln5zbly",
  "builtin": true,
  "youtubeId": "MMmOLN5zBLY",
  "title": "The benefits of a bilingual brain",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 12,
    "end": 23,
    "text": "If you answered, \"sí,\" \"oui,\" or \"会\" and you're watching this in English, chances are you belong to the world's bilingual and multilingual majority."
   },
   {
    "start": 23,
    "end": 34,
    "text": "And besides having an easier time traveling or watching movies without subtitles, knowing two or more languages means that your brain may actually look and work differently than those of your monolingual friends."
   },
   {
    "start": 34,
    "end": 38,
    "text": "So what does it really mean to know a language?"
   },
   {
    "start": 38,
    "end": 46,
    "text": "Language ability is typically measured in two active parts, speaking and writing, and two passive parts, listening and reading."
   },
   {
    "start": 46,
    "end": 57,
    "text": "While a balanced bilingual has near equal abilities across the board in two languages, most bilinguals around the world know and use their languages in varying proportions."
   },
   {
    "start": 57,
    "end": 64,
    "text": "And depending on their situation and how they acquired each language, they can be classified into three general types."
   },
   {
    "start": 64,
    "end": 72,
    "text": "For example, let's take Gabriella, whose family immigrates to the US from Peru when she's two-years-old."
   },
   {
    "start": 72,
    "end": 80,
    "text": "As a compound bilingual, Gabriella develops two linguistic codes simultaneously, with a single set of concepts,"
   },
   {
    "start": 80,
    "end": 85,
    "text": "learning both English and Spanish as she begins to process the world around her."
   },
   {
    "start": 85,
    "end": 96,
    "text": "Her teenage brother, on the other hand, might be a coordinate bilingual, working with two sets of concepts, learning English in school, while continuing to speak Spanish at home and with friends."
   },
   {
    "start": 96,
    "end": 106,
    "text": "Finally, Gabriella's parents are likely to be subordinate bilinguals who learn a secondary language by filtering it through their primary language."
   },
   {
    "start": 106,
    "end": 115,
    "text": "Because all types of bilingual people can become fully proficient in a language regardless of accent or pronunciation, the difference may not be apparent to a casual observer."
   },
   {
    "start": 115,
    "end": 125,
    "text": "But recent advances in brain imaging technology have given neurolinguists a glimpse into how specific aspects of language learning affect the bilingual brain."
   },
   {
    "start": 125,
    "end": 131,
    "text": "It's well known that the brain's left hemisphere is more dominant and analytical in logical processes,"
   },
   {
    "start": 131,
    "end": 140,
    "text": "while the right hemisphere is more active in emotional and social ones, though this is a matter of degree, not an absolute split."
   },
   {
    "start": 140,
    "end": 148,
    "text": "The fact that language involves both types of functions while lateralization develops gradually with age, has lead to the critical period hypothesis."
   },
   {
    "start": 148,
    "end": 155,
    "text": "According to this theory, children learn languages more easily because the plasticity of their developing brains"
   },
   {
    "start": 155,
    "end": 164,
    "text": "lets them use both hemispheres in language acquisition, while in most adults, language is lateralized to one hemisphere, usually the left."
   },
   {
    "start": 164,
    "end": 172,
    "text": "If this is true, learning a language in childhood may give you a more holistic grasp of its social and emotional contexts."
   },
   {
    "start": 172,
    "end": 181,
    "text": "Conversely, recent research showed that people who learned a second language in adulthood exhibit less emotional bias and a more rational approach"
   },
   {
    "start": 181,
    "end": 185,
    "text": "when confronting problems in the second language than in their native one."
   },
   {
    "start": 185,
    "end": 192,
    "text": "But regardless of when you acquire additional languages, being multilingual gives your brain some remarkable advantages."
   },
   {
    "start": 192,
    "end": 203,
    "text": "Some of these are even visible, such as higher density of the grey matter that contains most of your brain's neurons and synapses, and more activity in certain regions when engaging a second language."
   },
   {
    "start": 203,
    "end": 213,
    "text": "The heightened workout a bilingual brain receives throughout its life can also help delay the onset of diseases, like Alzheimer's and dementia by as much as five years."
   },
   {
    "start": 213,
    "end": 220,
    "text": "The idea of major cognitive benefits to bilingualism may seem intuitive now, but it would have surprised earlier experts."
   },
   {
    "start": 220,
    "end": 234,
    "text": "Before the 1960s, bilingualism was considered a handicap that slowed a child's development by forcing them to spend more time understanding a foreign language rather than their own native tongue."
   },
   {
    "start": 234,
    "end": 241,
    "text": "And while a more recent study did show that reaction times and errors increase for some bilingual students in cross-language tests,"
   },
   {
    "start": 241,
    "end": 251,
    "text": "it also showed that the effort and attention needed to switch between languages triggered more activity in, and potentially strengthened, the dorsolateral prefrontal cortex."
   },
   {
    "start": 251,
    "end": 262,
    "text": "This is the part of the brain that plays a large role in executive function, problem solving, switching between tasks, and focusing while filtering out irrelevant information."
   },
   {
    "start": 262,
    "end": 270,
    "text": "So, while bilingualism may not necessarily make you smarter, it does make your brain more healthy, complex and actively engaged,"
   },
   {
    "start": 270,
    "end": 277,
    "text": "and even if you didn't have the good fortune of learning a second language as a child, it's never too late to do yourself a favor"
   },
   {
    "start": 277,
    "end": 291,
    "text": "and make the linguistic leap from, \"Hello,\" to, \"Hola,\" \"Bonjour\" or \"你好\" because when it comes to our brains a little exercise can go a long way."
   }
  ]
 },
 {
  "id": "builtin-txv085ttthw",
  "builtin": true,
  "youtubeId": "TXv085TttHw",
  "title": "The Greek myth of Demeter's revenge — Iseult Gillespie",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 6,
    "end": 11,
    "text": "Mestra, Princess of Thessaly, was far from home."
   },
   {
    "start": 11,
    "end": 18,
    "text": "She had watched her father, King Erysichthon, plunge into a ruin of his own making."
   },
   {
    "start": 18,
    "end": 28,
    "text": "Now, to save himself, he sold his own daughter to the highest bidder. But Mestra refused to accept this fate."
   },
   {
    "start": 28,
    "end": 34,
    "text": "Finding herself momentarily alone, she began to plan her escape."
   },
   {
    "start": 34,
    "end": 44,
    "text": "Months earlier, Erysichthon had decided to build himself a gleaming new hall, declaring that only the finest wood would suffice."
   },
   {
    "start": 44,
    "end": 51,
    "text": "The king was well known for spurning the gods, as he was more interested in honoring himself."
   },
   {
    "start": 51,
    "end": 62,
    "text": "But in an unprecedented act of disrespect, he marched his men into the sacred grove of Demeter, goddess of food and agriculture."
   },
   {
    "start": 62,
    "end": 71,
    "text": "Ignoring the prayer offerings that hung from the trees, Erysichthon headed straight for the most magnificent oak."
   },
   {
    "start": 71,
    "end": 82,
    "text": "As he swung his axe, the tree trembled and turned pale. Blood gushed from the wound, and a strangled cry rung out."
   },
   {
    "start": 82,
    "end": 92,
    "text": "It was the voice of one of Demeter’s wood nymphs who resided in the tree. With her last breaths, she called out to her patron for revenge."
   },
   {
    "start": 92,
    "end": 101,
    "text": "Erysichthon, though, was unfazed. He decimated the rest of the forest and dragged the wood back to his palace."
   },
   {
    "start": 101,
    "end": 107,
    "text": "Upon learning of the loss and destruction, Demeter quaked the earth with her anger."
   },
   {
    "start": 107,
    "end": 115,
    "text": "Swiftly, she ordered a mountain nymph to go and enlist the help of another fearsome goddess."
   },
   {
    "start": 115,
    "end": 122,
    "text": "In a dragon-drawn chariot, the mountain nymph soared over barren lands and icy seas."
   },
   {
    "start": 122,
    "end": 128,
    "text": "At last, she reached the remote lair of Hunger, goddess of famine."
   },
   {
    "start": 128,
    "end": 138,
    "text": "She found her picking through weeds with her rotten nails and teeth, clutching her hollow stomach and twisting her knotted limbs."
   },
   {
    "start": 138,
    "end": 146,
    "text": "Not daring to come too close, the nymph called for Hunger and shared Demeter’s vengeful plan."
   },
   {
    "start": 146,
    "end": 152,
    "text": "Hunger usually kept to her lair— but she relished this gruesome mission."
   },
   {
    "start": 152,
    "end": 161,
    "text": "Under the cover of night, she crept into the palace and released her famished breath into the sleeping king."
   },
   {
    "start": 161,
    "end": 170,
    "text": "Erysichthon immediately began to dream of a lavish feast, gulping air and grinding his teeth."
   },
   {
    "start": 170,
    "end": 176,
    "text": "He awoke to a ravenous hunger, which only seemed to increase as he ate."
   },
   {
    "start": 176,
    "end": 187,
    "text": "As Mestra looked on in horror, her father devoured all the food in the palace, before calling for the city’s crops and goods."
   },
   {
    "start": 187,
    "end": 192,
    "text": "But no matter how many feasts he devoured, he felt empty and weak."
   },
   {
    "start": 192,
    "end": 200,
    "text": "Before long, Erysichthon had sold his entire estate for food— with only Mestra left by his side."
   },
   {
    "start": 200,
    "end": 208,
    "text": "But not even his loyal daughter could escape the depths of his greed, and he shamelessly sold her into slavery."
   },
   {
    "start": 208,
    "end": 213,
    "text": "As she set sail with her captor, Mestra stared at the sea."
   },
   {
    "start": 213,
    "end": 224,
    "text": "This wasn’t the first time she’d suffered at the hands of men— years before, she’d been violently pursued and assaulted by the god Poseidon."
   },
   {
    "start": 224,
    "end": 227,
    "text": "Now, she demanded his help."
   },
   {
    "start": 227,
    "end": 234,
    "text": "As an act of repentance, Poseidon granted her the power to change her shape at will."
   },
   {
    "start": 234,
    "end": 243,
    "text": "With this, Mestra immediately transformed into a fisherman. And distracting her captor with a bounty of fish, she escaped."
   },
   {
    "start": 243,
    "end": 252,
    "text": "For the first time, Mestra was in control, able to freely adapt and slip away from any situation."
   },
   {
    "start": 252,
    "end": 257,
    "text": "But she felt compelled to return to her tortured father."
   },
   {
    "start": 257,
    "end": 266,
    "text": "However, when Erysichthon discovered Mestra’s new powers, he only saw an opportunity for himself."
   },
   {
    "start": 266,
    "end": 272,
    "text": "He exploited his talented daughter, selling her again and again for food."
   },
   {
    "start": 272,
    "end": 286,
    "text": "Each time, she gracefully transformed herself— morphing into a swift-footed mare, a soaring bird, or an elusive deer to steal more meals while evading capture."
   },
   {
    "start": 286,
    "end": 294,
    "text": "But as her father continued to sell her at higher and higher prices, Mestra was left with little hope."
   },
   {
    "start": 294,
    "end": 304,
    "text": "One day, when arriving home in one of her many forms, Mestra entered the hollow palace only to discover the king’s lifeless body—"
   },
   {
    "start": 304,
    "end": 311,
    "text": "Erysichthon’s hunger had grown so great that he had consumed his own limbs."
   },
   {
    "start": 311,
    "end": 317,
    "text": "Gazing upon her wasted father, Mestra’s hope returned."
   },
   {
    "start": 317,
    "end": 324,
    "text": "She was no longer unfairly burdened with the wrath of the gods that the king had courted."
   },
   {
    "start": 324,
    "end": 336,
    "text": "Untethered from her father’s selfish agenda and buoyed by her ability to transform herself at will, Mestra was finally free."
   }
  ]
 },
 {
  "id": "builtin-1ivlildetaw",
  "builtin": true,
  "youtubeId": "1IVlILdETAw",
  "title": "What happens if you accidentally eat moldy food?",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 7,
    "end": 12,
    "text": "You open your fridge to grab a snack and recoil at the scene before you."
   },
   {
    "start": 12,
    "end": 21,
    "text": "Strawberries coated in fuzz, green islands floating on your yogurt, and bread growing a patchy, white beard."
   },
   {
    "start": 21,
    "end": 31,
    "text": "But as your stomach growls, a question pops into your head: surely you could eat around these masses of mold, right?"
   },
   {
    "start": 31,
    "end": 39,
    "text": "Molds are a diverse group of fungi containing hundreds of thousands of species, only a fraction of which have been identified."
   },
   {
    "start": 39,
    "end": 42,
    "text": "They’re also everywhere."
   },
   {
    "start": 42,
    "end": 49,
    "text": "Mold spores are all around you, constantly drifting through the air in search of the right landing place."
   },
   {
    "start": 49,
    "end": 58,
    "text": "Specifically, they’re looking for a particular combination of temperature, moisture, and nutrients, most often found in soil, plants, and food."
   },
   {
    "start": 58,
    "end": 63,
    "text": "This makes the produce aisle one of their favorite spots to settle down."
   },
   {
    "start": 63,
    "end": 69,
    "text": "After landing, they sprout a tube that becomes a network of branches called hyphae."
   },
   {
    "start": 69,
    "end": 79,
    "text": "These sprawl out through the food, releasing enzymes that break down their new host into easily digestible fats, sugars, and amino acids."
   },
   {
    "start": 79,
    "end": 88,
    "text": "As the mold spreads, it builds structures that make and release fresh spores to start the cycle all over again."
   },
   {
    "start": 88,
    "end": 96,
    "text": "Most food molds complete this process in 1 to 3 days, but the exact timeline varies from mold to mold."
   },
   {
    "start": 96,
    "end": 102,
    "text": "And differences between hosts determine what species can take root in the first place."
   },
   {
    "start": 102,
    "end": 112,
    "text": "Every food has a specific mix of carbohydrates, proteins, fats, vitamins, and minerals that make it compatible with different molds."
   },
   {
    "start": 112,
    "end": 126,
    "text": "For example, berries’ high moisture and sugar levels suit the needs of Botrytis cinerea, Penicillium, and Cladosporium which are often found on berry plants, fruits, and nearby soil."
   },
   {
    "start": 126,
    "end": 138,
    "text": "Acidic foods like tomatoes are commonly colonized by Alternaria alternata, which have pumps in their cell walls that push acid out of their systems."
   },
   {
    "start": 138,
    "end": 142,
    "text": "And bread is beloved by Rhizopus stolonifer."
   },
   {
    "start": 142,
    "end": 149,
    "text": "This mold is well-suited to the food’s high starch content, which it breaks down with the help of a specialized enzyme."
   },
   {
    "start": 149,
    "end": 154,
    "text": "Whatever mold a food attracts, it doesn’t just grow on the surface."
   },
   {
    "start": 154,
    "end": 162,
    "text": "Like most fungi, mold develops a root-like structure called mycelium, that spreads deep into the host."
   },
   {
    "start": 162,
    "end": 173,
    "text": "This is why food safety experts recommend tossing moldy items altogether, since removing visible mold doesn’t get rid of the mycelium inside."
   },
   {
    "start": 173,
    "end": 184,
    "text": "Even if you use high temperatures to kill a mold’s body, its spores can still survive— going dormant until the conditions are right to resurface."
   },
   {
    "start": 184,
    "end": 189,
    "text": "And while cold can kill some molds, others can survive subzero temperatures."
   },
   {
    "start": 189,
    "end": 197,
    "text": "The cold generally slows their growth, so putting produce in the fridge can stretch its lifespan for a few extra days."
   },
   {
    "start": 197,
    "end": 207,
    "text": "But other molds thrive in the damp darkness of a condensation-filled crisper. So if moldy food is unavoidable, is it at least edible?"
   },
   {
    "start": 207,
    "end": 218,
    "text": "Well, molds exist in a spectrum from harmful to helpful, and the so-called spoilage molds on your aging groceries are mostly harmless."
   },
   {
    "start": 218,
    "end": 225,
    "text": "They can trigger allergic reactions like any other food, and eating large quantities can cause vomiting and diarrhea."
   },
   {
    "start": 225,
    "end": 231,
    "text": "But for most people, accidentally taking a bite of something moldy won’t make them seriously sick."
   },
   {
    "start": 231,
    "end": 236,
    "text": "And they’re unlikely to take a second bite since mold tastes bad."
   },
   {
    "start": 236,
    "end": 246,
    "text": "Our sense of taste likely evolved as a survival mechanism, helping early humans identify tasty, nutritious food and avoid deadly toxins."
   },
   {
    "start": 246,
    "end": 256,
    "text": "In fact, this same evolutionary trait might be why some do enjoy the molds in blue cheese, soy sauce, miso, and many cured foods."
   },
   {
    "start": 256,
    "end": 264,
    "text": "Over generations, humans have essentially domesticated these molds, breeding them for flavor and other culinary purposes."
   },
   {
    "start": 264,
    "end": 269,
    "text": "Outside your kitchen, there is a tiny group of molds worth worrying about."
   },
   {
    "start": 269,
    "end": 282,
    "text": "When competing for space on a host, some species will engage in chemical warfare— producing colorful pigments, strong aromas, and dangerous compounds called mycotoxins."
   },
   {
    "start": 282,
    "end": 294,
    "text": "For example, a small group of molds that can grow on crops like barley, wheat, corn, and peanuts can produce aflatoxin, which is known to cause liver and lung cancer."
   },
   {
    "start": 294,
    "end": 303,
    "text": "Fortunately, most countries perform rigorous food safety testing to ensure aflatoxin never reaches the public."
   },
   {
    "start": 303,
    "end": 309,
    "text": "Despite these malevolent mycotoxins, most of the molds you encounter aren’t something to fear."
   },
   {
    "start": 309,
    "end": 322,
    "text": "And with this mindset, your fridge might feel a little less frightening and a lot more... alive."
   }
  ]
 },
 {
  "id": "builtin-zarll9bx6fi",
  "builtin": true,
  "youtubeId": "zarll9bx6FI",
  "title": "What happens if you cut down all of a city's trees? — Stefan Al",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 7,
    "end": 14,
    "text": "This is the tale of two ancient cities and the trees that determined their destinies."
   },
   {
    "start": 14,
    "end": 19,
    "text": "In 3,000 BC Uruk was more densely populated than modern day New York City."
   },
   {
    "start": 19,
    "end": 26,
    "text": "This crowded capital had to continually expand their irrigation system to feed its growing population."
   },
   {
    "start": 26,
    "end": 33,
    "text": "2,500 years later in Sri Lanka, the city of Anuradhapura had a similar problem."
   },
   {
    "start": 33,
    "end": 42,
    "text": "They were also growing constantly, and like Uruk, their city relied heavily on an elaborate irrigation system."
   },
   {
    "start": 42,
    "end": 51,
    "text": "As Uruk grew, its farmers began chopping down trees to make space for more crops. In Anuradhapura, however, trees were sacred."
   },
   {
    "start": 51,
    "end": 59,
    "text": "Their city housed an offshoot of the Bodhi tree under which Buddha himself was said to have attained enlightenment."
   },
   {
    "start": 59,
    "end": 66,
    "text": "Religious reverence slowed farmer’s axes and even led the city to plant additional trees in urban parks."
   },
   {
    "start": 66,
    "end": 70,
    "text": "Initially, Uruk’s expansion worked well."
   },
   {
    "start": 70,
    "end": 76,
    "text": "But without trees to filter their water supply, Uruk’s irrigation system became contaminated."
   },
   {
    "start": 76,
    "end": 83,
    "text": "Evaporating water left mineral deposits, which rendered the soil too salty for agriculture."
   },
   {
    "start": 83,
    "end": 89,
    "text": "Conversely, Anuradhapura’s irrigation system was designed to work in concert with the surrounding forest."
   },
   {
    "start": 89,
    "end": 100,
    "text": "Their city eventually grew to more than twice Uruk’s population, and today, Anuradhapura still cares for a tree planted over 2,000 years ago."
   },
   {
    "start": 100,
    "end": 109,
    "text": "We may think of nature as being unconnected to our urban spaces, but trees have always been an essential part of successful cities."
   },
   {
    "start": 109,
    "end": 116,
    "text": "Trees act like a natural sponge, absorbing storm water runoff before releasing it back into the atmosphere."
   },
   {
    "start": 116,
    "end": 123,
    "text": "The webs of their roots protect against mudslides while allowing soil to retain water and filter out toxins."
   },
   {
    "start": 123,
    "end": 129,
    "text": "Roots help prevent floods, while reducing the need for storm drains and water treatment plants."
   },
   {
    "start": 129,
    "end": 138,
    "text": "Their porous leaves purify the air by trapping carbon and other pollutants, making them essential in the fight against climate change."
   },
   {
    "start": 138,
    "end": 143,
    "text": "Humanity has been uncovering these arboreal benefits for centuries."
   },
   {
    "start": 143,
    "end": 150,
    "text": "But trees aren’t just crucial to the health of a city’s infrastructure; they play a vital role in the health of its citizens as well."
   },
   {
    "start": 150,
    "end": 156,
    "text": "In the 1870’s, Manhattan had few trees outside the island’s parks."
   },
   {
    "start": 156,
    "end": 164,
    "text": "Without trees to provide shade, buildings absorbed up to nine times more solar radiation during deadly summer heat waves."
   },
   {
    "start": 164,
    "end": 173,
    "text": "Combined with the period’s poor sanitation standards, the oppressive heat made the city a breeding ground for bacteria like cholera."
   },
   {
    "start": 173,
    "end": 180,
    "text": "In modern day Hong Kong, tall skyscrapers and underground infrastructure make it difficult for trees to grow."
   },
   {
    "start": 180,
    "end": 187,
    "text": "This contributes to the city’s dangerously poor air quality, which can cause bronchitis and diminished lung function."
   },
   {
    "start": 187,
    "end": 197,
    "text": "Trees affect our mental health as well. Research indicates that the presence of green foliage increases attention spans and decreases stress levels."
   },
   {
    "start": 197,
    "end": 206,
    "text": "It’s even been shown that hospital patients with views of brick walls recover more slowly than those with views of trees."
   },
   {
    "start": 206,
    "end": 210,
    "text": "Fortunately, many cities are full of views like this— and that’s no accident."
   },
   {
    "start": 210,
    "end": 217,
    "text": "As early as the 18th century, city planners began to embrace the importance of urban trees."
   },
   {
    "start": 217,
    "end": 228,
    "text": "In 1733, Colonel James Oglethorpe planned the city of Savannah, Georgia to ensure that no neighborhood was more than a 2-minute walk from a park."
   },
   {
    "start": 228,
    "end": 236,
    "text": "After World War II, Copenhagen directed all new development along five arteries— each sandwiched between a park."
   },
   {
    "start": 236,
    "end": 244,
    "text": "This layout increased the city’s resilience to pollution and natural disasters. And urban trees don’t just benefit people."
   },
   {
    "start": 244,
    "end": 256,
    "text": "Portland’s Forest Park preserves the region’s natural biodiversity, making the city home to various local plants, 112 bird species, and 62 species of mammals."
   },
   {
    "start": 256,
    "end": 260,
    "text": "No city is more committed to trees than Singapore."
   },
   {
    "start": 260,
    "end": 272,
    "text": "Since 1967, Singapore’s government has planted over 1.2 million trees, including those within 50-meter tall vertical gardens called supertrees."
   },
   {
    "start": 272,
    "end": 279,
    "text": "These structures sustain themselves and nearby conservatories with solar energy and collected rainwater."
   },
   {
    "start": 279,
    "end": 289,
    "text": "Trees and vegetation currently cover over 50% of Singapore’s landmass, reducing the need for air conditioning and encouraging low-pollution transportation."
   },
   {
    "start": 289,
    "end": 295,
    "text": "By 2050, it’s estimated that over 65% of the world will be living in cities."
   },
   {
    "start": 295,
    "end": 306,
    "text": "City planners can lay an eco-friendly foundation, but it’s up to the people who live in these urban forests to make them homes for more than humans."
   }
  ]
 },
 {
  "id": "builtin-witgn5qh_hu",
  "builtin": true,
  "youtubeId": "WiTgn5QH_HU",
  "title": "Why do we feel nostalgia?",
  "channel": "TED-Ed",
  "level": "B2",
  "cues": [
   {
    "start": 6,
    "end": 15,
    "text": "In the late 17th century, a medical student named Johannes Hofer noticed a strange illness affecting Swiss mercenaries serving abroad."
   },
   {
    "start": 15,
    "end": 26,
    "text": "Its symptoms, including fatigue, insomnia, irregular heartbeat, indigestion, and fever were so strong, the soldiers often had to be discharged."
   },
   {
    "start": 26,
    "end": 34,
    "text": "As Hofer discovered, the cause was not some physical disturbance, but an intense yearning for their mountain homeland."
   },
   {
    "start": 34,
    "end": 41,
    "text": "He dubbed the condition nostalgia, from the Greek “nostos” for homecoming and “algos” for pain or longing."
   },
   {
    "start": 41,
    "end": 46,
    "text": "At first, nostalgia was considered a particularly Swiss affliction."
   },
   {
    "start": 46,
    "end": 55,
    "text": "Some doctors proposed that the constant sound of cowbells in the Alps caused trauma to the ear drums and brain."
   },
   {
    "start": 55,
    "end": 64,
    "text": "Commanders even forbade their soldiers from singing traditional Swiss songs for fear that they’d lead to desertion or suicide."
   },
   {
    "start": 64,
    "end": 69,
    "text": "But as migration increased worldwide, nostalgia was observed in various groups."
   },
   {
    "start": 69,
    "end": 76,
    "text": "It turned out that anyone separated from their native place for a long time was vulnerable to nostalgia."
   },
   {
    "start": 76,
    "end": 85,
    "text": "And by the early 20th century, professionals no longer viewed it as a neurological disease, but as a mental condition similar to depression."
   },
   {
    "start": 85,
    "end": 95,
    "text": "Psychologists of the time speculated that it represented difficulties letting go of childhood, or even a longing to return to one’s fetal state."
   },
   {
    "start": 95,
    "end": 100,
    "text": "But over the next few decades, the understanding of nostalgia changed in two important ways."
   },
   {
    "start": 100,
    "end": 107,
    "text": "Its meaning expanded from indicating homesickness to a general longing for the past."
   },
   {
    "start": 107,
    "end": 113,
    "text": "And rather than an awful disease, it began to be seen as a poignant and pleasant experience."
   },
   {
    "start": 113,
    "end": 119,
    "text": "Perhaps the most famous example of this was captured by French author Marcel Proust."
   },
   {
    "start": 119,
    "end": 129,
    "text": "He described how tasting a madeleine cake he had not eaten since childhood triggered a cascade of warm and powerful sensory associations."
   },
   {
    "start": 129,
    "end": 136,
    "text": "So what caused such a major reversal in our view of nostalgia? Part of it has to do with science."
   },
   {
    "start": 136,
    "end": 144,
    "text": "Psychology shifted away from pure theory and towards more careful and systematic empirical observation."
   },
   {
    "start": 144,
    "end": 152,
    "text": "So professionals realized that many of the negative symptoms may have been simply correlated with nostalgia rather than caused by it."
   },
   {
    "start": 152,
    "end": 164,
    "text": "And, in fact, despite being a complex emotional state that can include feelings of loss and sadness, nostalgia doesn’t generally put people in a negative mood."
   },
   {
    "start": 164,
    "end": 175,
    "text": "Instead, by allowing individuals to remember personally meaningful and rewarding experiences they shared with others, nostalgia can boost psychological well-being."
   },
   {
    "start": 175,
    "end": 182,
    "text": "Studies have shown that inducing nostalgia in people can help increase their feelings of self-esteem and social belonging,"
   },
   {
    "start": 182,
    "end": 187,
    "text": "encourage psychological growth, and even make them act more charitably."
   },
   {
    "start": 187,
    "end": 195,
    "text": "So rather than being a cause of mental distress, nostalgia can be a restorative way of coping with it."
   },
   {
    "start": 195,
    "end": 205,
    "text": "For instance, when people experience negative emotional states, they tend to naturally use nostalgia to reduce distress and restore well-being."
   },
   {
    "start": 205,
    "end": 214,
    "text": "Today, it seems that nostalgia is everywhere, partially because advertisers have discovered how powerful it is as a marketing technique."
   },
   {
    "start": 214,
    "end": 222,
    "text": "It’s tempting to think of this as a sign of us being stuck in the past, but that’s not really how nostalgia works."
   },
   {
    "start": 222,
    "end": 240,
    "text": "Instead, nostalgia helps us remember that our lives can have meaning and value, helping us find the confidence and motivation to face the challenges of the future."
   }
  ]
 },
 {
  "id": "builtin-inyumbmqqzg",
  "builtin": true,
  "youtubeId": "iNyUmbmQQZg",
  "title": "Is it normal to talk to yourself?",
  "channel": "TED-Ed",
  "level": "C1",
  "cues": [
   {
    "start": 7,
    "end": 15,
    "text": "As your morning alarm blares, you mutter to yourself, “Why did I set it so early?” While brushing your teeth, you think,"
   },
   {
    "start": 15,
    "end": 23,
    "text": "“I need a haircut... unless?” Rushing out the front door, you reach for your keys and realize they’re not there."
   },
   {
    "start": 23,
    "end": 30,
    "text": "Frustrated you shout, “I can’t do anything right!” just in time to notice your neighbor."
   },
   {
    "start": 30,
    "end": 39,
    "text": "Being caught talking to yourself can feel embarrassing, and some people even stigmatize this behavior as a sign of mental instability."
   },
   {
    "start": 39,
    "end": 45,
    "text": "But decades of psychology research show that talking to yourself is completely normal."
   },
   {
    "start": 45,
    "end": 55,
    "text": "In fact, most, if not all, of us engage in some form of self-talk every single day. So why do we talk to ourselves?"
   },
   {
    "start": 55,
    "end": 58,
    "text": "And does what we say matter?"
   },
   {
    "start": 58,
    "end": 68,
    "text": "Self-talk refers to the narration inside your head, sometimes called inner speech. It differs from mental imagery or recalling facts and figures."
   },
   {
    "start": 68,
    "end": 77,
    "text": "Specifically, psychologists define self-talk as verbalized thoughts directed toward yourself or some facet of your life."
   },
   {
    "start": 77,
    "end": 84,
    "text": "This includes personal conversations like “I need to work on my free throw.” But it also includes reflections you have throughout the day,"
   },
   {
    "start": 84,
    "end": 95,
    "text": "like “The gym is crowded tonight. I’ll come back tomorrow.” And while most self-talk in adults tends to be silent, speaking to yourself out loud also falls into this category."
   },
   {
    "start": 95,
    "end": 105,
    "text": "In fact, psychologists believe our first experiences with self-talk are mostly vocal, as children often speak to themselves out loud as they play."
   },
   {
    "start": 105,
    "end": 113,
    "text": "In the 1930s, Russian psychologist Lev Vygotsky hypothesized that this kind of speech was actually key to development."
   },
   {
    "start": 113,
    "end": 121,
    "text": "By repeating conversations they’ve had with adults, children practice managing their behaviors and emotions on their own."
   },
   {
    "start": 121,
    "end": 129,
    "text": "Then, as they grow older, this outward self-talk tends to become internalized, morphing into a private inner dialogue."
   },
   {
    "start": 129,
    "end": 137,
    "text": "We know this internal self-talk is important, and can help you plan, work through difficult situations, and even motivate you throughout the day."
   },
   {
    "start": 137,
    "end": 140,
    "text": "But studying self-talk can be difficult."
   },
   {
    "start": 140,
    "end": 147,
    "text": "It relies on study subjects clearly tracking a behavior that’s spontaneous and often done without conscious control."
   },
   {
    "start": 147,
    "end": 154,
    "text": "For this reason, scientists are still working to answer basic questions, like, why do some people self-talk more than others?"
   },
   {
    "start": 154,
    "end": 162,
    "text": "What areas of the brain are activated during self-talk? And how does this activation differ from normal conversation?"
   },
   {
    "start": 162,
    "end": 173,
    "text": "One thing we know for certain, however, is that what you say in these conversations can have real impacts on your attitude and performance."
   },
   {
    "start": 173,
    "end": 183,
    "text": "Engaging in self-talk that’s instructional or motivational has been shown to increase focus, boost self-esteem, and help tackle everyday tasks."
   },
   {
    "start": 183,
    "end": 195,
    "text": "For example, one study of collegiate tennis players found that incorporating instructional self-talk into practice increased their concentration and accuracy."
   },
   {
    "start": 195,
    "end": 204,
    "text": "And just as chatting to a friend can help decrease stress, speaking directly to yourself may also help you regulate your emotions."
   },
   {
    "start": 204,
    "end": 210,
    "text": "Distanced self-talk is when you talk to yourself, as if in conversation with another person."
   },
   {
    "start": 210,
    "end": 218,
    "text": "So, rather than “I’m going to crush this exam,” you might think, “Caleb, you are prepared for this test!”"
   },
   {
    "start": 218,
    "end": 230,
    "text": "One study found that this kind of self-talk was especially beneficial for reducing stress when engaging in anxiety-inducing tasks, such as meeting new people or public speaking."
   },
   {
    "start": 230,
    "end": 235,
    "text": "But where positive self-talk can help you, negative self-talk can harm you."
   },
   {
    "start": 235,
    "end": 244,
    "text": "Most people are critical of themselves occasionally, but when this behavior gets too frequent or excessively negative, it can become toxic."
   },
   {
    "start": 244,
    "end": 250,
    "text": "High levels of negative self-talk are often predictive of anxiety in children and adults."
   },
   {
    "start": 250,
    "end": 260,
    "text": "And those who constantly blame themselves for their problems and ruminate on those situations typically experience more intense feelings of depression."
   },
   {
    "start": 260,
    "end": 271,
    "text": "Today, there’s a field of psychological treatment called cognitive behavioral therapy, or CBT, which is partially focused on regulating the tone of self-talk."
   },
   {
    "start": 271,
    "end": 282,
    "text": "Cognitive behavioral therapists often teach strategies to identify cycles of negative thoughts and replace them with neutral or more compassionate reflections."
   },
   {
    "start": 282,
    "end": 287,
    "text": "Over time, these tools can improve one's mental health."
   },
   {
    "start": 287,
    "end": 300,
    "text": "So the next time you find yourself chatting with yourself, remember to be kind. That inner voice is a partner you’ll be talking to for many years to come."
   }
  ]
 },
 {
  "id": "builtin-mbrqu0yoh14",
  "builtin": true,
  "youtubeId": "MBRqu0YOH14",
  "title": "Optimistic Nihilism",
  "channel": "Kurzgesagt – In a Nutshell",
  "level": "C1",
  "cues": [
   {
    "start": 0,
    "end": 9,
    "text": "Human existence is not a great adventure."
   },
   {
    "start": 9,
    "end": 19,
    "text": "It was filled with suffering and struggle."
   },
   {
    "start": 19,
    "end": 28,
    "text": "The daytime sky is blue because light from the sun is scattered by the particles in our atmosphere."
   },
   {
    "start": 28,
    "end": 35,
    "text": "Something was watching us from far away, judging us."
   },
   {
    "start": 35,
    "end": 43,
    "text": "But the older we got, the more we realized that we are not special. Our planet is not in the centre of the solar system."
   },
   {
    "start": 43,
    "end": 49,
    "text": "We learned that we're not at center of the galaxy."
   },
   {
    "start": 49,
    "end": 61,
    "text": "We learned that we're made of many little dead things, and that we live on a rock floating through the vast emptiness of space."
   },
   {
    "start": 61,
    "end": 71,
    "text": "We learned, in awe, that we live on a moist speck of dust, a blue dot, in a vast, uncaring universe."
   },
   {
    "start": 71,
    "end": 82,
    "text": "And this group is only one of thousands of galaxy clusters in a group that has about 4 billion times more galaxies than the Milky Way."
   },
   {
    "start": 82,
    "end": 87,
    "text": "The universe might be a million times bigger than what we observe."
   },
   {
    "start": 87,
    "end": 98,
    "text": "We can throw words around like 'trillion' and 'billions of light-years', but they are too big for our minds to grasp."
   },
   {
    "start": 98,
    "end": 105,
    "text": "The universe is too big. It's time to stop pretending it is about us."
   },
   {
    "start": 105,
    "end": 109,
    "text": "It's time to stop being dynamic. It's time to focus on ourselves."
   },
   {
    "start": 109,
    "end": 119,
    "text": "If you're lucky enough, you'll get about 80 years of life. That's less than 30,000 days."
   },
   {
    "start": 119,
    "end": 129,
    "text": "If you're going to die at seventy, which you may well, you've got 25,550 days left."
   },
   {
    "start": 129,
    "end": 130,
    "text": "And then what?"
   },
   {
    "start": 130,
    "end": 140,
    "text": "Your biological processes stop being dynamic. All your organs stop working."
   },
   {
    "start": 140,
    "end": 150,
    "text": "You go from being to not being."
   },
   {
    "start": 150,
    "end": 153,
    "text": "Some believe there's an afterlife."
   },
   {
    "start": 153,
    "end": 163,
    "text": "This is less scary, if you think about it. If you don't remember the 13.75 billion years before you were born, you won't miss the 13.75 billion years after you die."
   },
   {
    "start": 163,
    "end": 169,
    "text": "Close your eyes. Count to 1. That's how long forever feels."
   },
   {
    "start": 169,
    "end": 176,
    "text": "And as far as we know, in the end, the universe itself will die."
   },
   {
    "start": 176,
    "end": 181,
    "text": "Our videos induce existential dread, so we need to change things up a bit."
   },
   {
    "start": 181,
    "end": 190,
    "text": "So, for once, we want to offer you a little existential relief. Something nice to ease your pain."
   },
   {
    "start": 190,
    "end": 199,
    "text": "Please take it with a grain of salt; we don't know any more about human existence than you do. We counter existential dread with optimistic nihilism."
   },
   {
    "start": 199,
    "end": 208,
    "text": "What do we mean by that? Well, to summarize, it seems very unlikely that 200 trillion trillion stars have been made for us."
   },
   {
    "start": 208,
    "end": 216,
    "text": "In a way, it feels like the cruelest joke, for them to have made us out of nothing."
   },
   {
    "start": 216,
    "end": 225,
    "text": "While it is great to know about electrons and the powerhouse of the cell, Science doesn't do a lot to make this less depressing. Okay, but so what?"
   },
   {
    "start": 225,
    "end": 235,
    "text": "You only get one shot at life, and this is it. So, why not make the most of it?"
   },
   {
    "start": 235,
    "end": 241,
    "text": "Every mistake, every mistake, is a lesson in disguise."
   },
   {
    "start": 241,
    "end": 251,
    "text": "If our life is all we get, then we should make it a good one."
   },
   {
    "start": 251,
    "end": 256,
    "text": "If the universe has no purpose, then we get to dictate what that purpose is."
   },
   {
    "start": 256,
    "end": 264,
    "text": "Humans will most certainly cease to exist after we die."
   },
   {
    "start": 264,
    "end": 270,
    "text": "We get to experience feelings, joy and love, the beauty of a sunset, the wind, the rain, the taste of chocolate."
   },
   {
    "start": 270,
    "end": 280,
    "text": "The fact that we're even able to think about these things at all is kind of incredible, if you think about it."
   },
   {
    "start": 280,
    "end": 285,
    "text": "We are as much the universe as a neutron star or a black hole."
   },
   {
    "start": 285,
    "end": 292,
    "text": "Even better, actually, we are its thinking and feeling part: the centre organs of the universe."
   },
   {
    "start": 292,
    "end": 300,
    "text": "We are truly free to do whatever we want, to think whatever we want."
   },
   {
    "start": 300,
    "end": 309,
    "text": "It's not as if we've found out everything there is to know We don't know why the rules of the universe are the way they are."
   },
   {
    "start": 309,
    "end": 317,
    "text": "We have no idea what consciousness is, or what life is, or if there is a god."
   },
   {
    "start": 317,
    "end": 325,
    "text": "There are billions of stars, billions of galaxies, billions of possibilities."
   },
   {
    "start": 325,
    "end": 332,
    "text": "There is so much to do. So, wrapping up, you've probably used up a good chunk of the time available to you."
   },
   {
    "start": 332,
    "end": 342,
    "text": "If this is our one shot at life, there's no reason not to try to live the best possible life you can."
   },
   {
    "start": 342,
    "end": 349,
    "text": "More bonus points if you make it a little better for others too."
   },
   {
    "start": 349,
    "end": 358,
    "text": "You get to decide whatever this means for you."
   }
  ]
 },
 {
  "id": "builtin-hecsba8w57a",
  "builtin": true,
  "youtubeId": "heCSbA8w57A",
  "title": "Should you trust unanimous decisions? — Derek Abbott",
  "channel": "TED-Ed",
  "level": "C1",
  "cues": [
   {
    "start": 6,
    "end": 15,
    "text": "Imagine a police lineup where ten witnesses are asked to identify a bank robber they glimpsed fleeing the crime scene."
   },
   {
    "start": 15,
    "end": 23,
    "text": "If six of them pick out the same person, there's a good chance that's the real culprit, and if all ten make the same choice,"
   },
   {
    "start": 23,
    "end": 29,
    "text": "you might think the case is rock solid, but you'd be wrong. For most of us, this sounds pretty strange."
   },
   {
    "start": 29,
    "end": 37,
    "text": "After all, much of our society relies on majority vote and consensus, whether it's politics, business, or entertainment."
   },
   {
    "start": 37,
    "end": 44,
    "text": "So it's natural to think that more consensus is a good thing. And up until a certain point, it usually is."
   },
   {
    "start": 44,
    "end": 52,
    "text": "But sometimes, the closer you start to get to total agreement, the less reliable the result becomes."
   },
   {
    "start": 52,
    "end": 56,
    "text": "This is called the paradox of unanimity."
   },
   {
    "start": 56,
    "end": 65,
    "text": "The key to understanding this apparent paradox is in considering the overall level of uncertainty involved in the type of situation you're dealing with."
   },
   {
    "start": 65,
    "end": 73,
    "text": "If we asked witnesses to identify the apple in this lineup, for example, we shouldn't be surprised by a unanimous verdict."
   },
   {
    "start": 73,
    "end": 81,
    "text": "But in cases where we have reason to expect some natural variance, we should also expect varied distribution."
   },
   {
    "start": 81,
    "end": 88,
    "text": "If you toss a coin one hundred times, you would expect to get heads somewhere around 50% of the time."
   },
   {
    "start": 88,
    "end": 99,
    "text": "But if your results started to approach 100% heads, you'd suspect that something was wrong, not with your individual flips, but with the coin itself."
   },
   {
    "start": 99,
    "end": 108,
    "text": "Of course, suspect identifications aren't as random as coin tosses, but they're not as clear cut as telling apples from bananas, either."
   },
   {
    "start": 108,
    "end": 120,
    "text": "In fact, a 1994 study found that up to 48% of witnesses tend to pick the wrong person out of a lineup, even when many are confident in their choice."
   },
   {
    "start": 120,
    "end": 127,
    "text": "Memory based on short glimpses can be unreliable, and we often overestimate our own accuracy."
   },
   {
    "start": 127,
    "end": 137,
    "text": "Knowing all this, a unanimous identification starts to seem less like certain guilt, and more like a systemic error, or bias in the lineup."
   },
   {
    "start": 137,
    "end": 141,
    "text": "And systemic errors don't just appear in matters of human judgement."
   },
   {
    "start": 141,
    "end": 148,
    "text": "From 1993-2008, the same female DNA was found in multiple crime scenes around Europe,"
   },
   {
    "start": 148,
    "end": 154,
    "text": "incriminating an elusive killer dubbed the Phantom of Heilbronn."
   },
   {
    "start": 154,
    "end": 160,
    "text": "But the DNA evidence was so consistent precisely because it was wrong."
   },
   {
    "start": 160,
    "end": 170,
    "text": "It turned out that the cotton swabs used to collect the DNA samples had all been accidentally contaminated by a woman working in the swab factory."
   },
   {
    "start": 170,
    "end": 179,
    "text": "In other cases, systematic errors arise through deliberate fraud, like the presidential referendum held by Saddam Hussein in 2002,"
   },
   {
    "start": 179,
    "end": 189,
    "text": "which claimed a turnout of 100% of voters with all 100% supposedly voting in favor of another seven-year term."
   },
   {
    "start": 189,
    "end": 195,
    "text": "When you look at it this way, the paradox of unanimity isn't actually all that paradoxical."
   },
   {
    "start": 195,
    "end": 203,
    "text": "Unanimous agreement is still theoretically ideal, especially in cases when you'd expect very low odds of variability and uncertainty,"
   },
   {
    "start": 203,
    "end": 214,
    "text": "but in practice, achieving it in situations where perfect agreement is highly unlikely should tell us that there's probably some hidden factor affecting the system."
   },
   {
    "start": 214,
    "end": 222,
    "text": "Although we may strive for harmony and consensus, in many situations, error and disagreement should be naturally expected."
   },
   {
    "start": 222,
    "end": 232,
    "text": "And if a perfect result seems too good to be true, it probably is."
   }
  ]
 },
 {
  "id": "builtin-u88jj6psd7w",
  "builtin": true,
  "youtubeId": "U88jj6PSD7w",
  "title": "Slavoj Žižek — Why Be Happy When You Could Be Interesting?",
  "channel": "Big Think",
  "level": "C1",
  "cues": [
   {
    "start": 0,
    "end": 7,
    "text": "Slavoj Zizek: You know, happiness is for me a very conformist category. It doesn't enter the frame."
   },
   {
    "start": 7,
    "end": 17,
    "text": "You have a serious ideological deviation at the very beginning of a famous proclamation of independence -- you know, pursuit of happiness."
   },
   {
    "start": 17,
    "end": 27,
    "text": "If there is a point in psychoanalysis, it is that people do not really want or desire happiness, and I think it’s good that it is like that."
   },
   {
    "start": 27,
    "end": 37,
    "text": "For example, let’s be serious: when you are in a creative endeavor, in that wonderful fever--“My God, I’m onto something!” and so on--, happiness doesn't enter it."
   },
   {
    "start": 37,
    "end": 39,
    "text": "You are ready to suffer."
   },
   {
    "start": 39,
    "end": 50,
    "text": "Sometimes scientists--I read history of quantum physics or earlier of radiation--were even ready to take into account the possibility that they will die because of some radiation and so on."
   },
   {
    "start": 50,
    "end": 61,
    "text": "Happiness is, for me, an unethical category. And also, we don't really want to get what we think that we want."
   },
   {
    "start": 61,
    "end": 66,
    "text": "The classical story that I like, the traditional male chauvinist scenario: I am married to"
   },
   {
    "start": 66,
    "end": 75,
    "text": "a wife, relations with her are cold, and I have a mistress, and all the time I dream, “Oh my God, if my wife were to disappear . . . ,” I’m not a murderer, but let us"
   },
   {
    "start": 75,
    "end": 84,
    "text": "say, “it would open up new life for me with the mistress.” You know what every psychoanalyst will tell you quite often happens?"
   },
   {
    "start": 84,
    "end": 91,
    "text": "That then, for some reason, wife goes away, you lose the mistress, also. You thought this is all I want."
   },
   {
    "start": 91,
    "end": 97,
    "text": "When you had it there, you found out that it was a much more complex situation, where"
   },
   {
    "start": 97,
    "end": 106,
    "text": "what you want is not really to live with the mistress but to keep her at a distance as an object of desire about which you dream."
   },
   {
    "start": 106,
    "end": 120,
    "text": "And this is not just an excessive situation. I claim that this is how things function. We don't really want what we think we desire."
   }
  ]
 },
 {
  "id": "builtin-a0edkgl9egm",
  "builtin": true,
  "youtubeId": "A0edKgL9EgM",
  "title": "The art of the metaphor — Jane Hirshfield",
  "channel": "TED-Ed",
  "level": "C1",
  "cues": [
   {
    "start": 14,
    "end": 17,
    "text": "When we talk, sometimes we say things directly."
   },
   {
    "start": 17,
    "end": 24,
    "text": "\"I'm going to the store, I'll be back in five minutes.\" Other times though, we talk in a way that conjures up a small scene."
   },
   {
    "start": 24,
    "end": 34,
    "text": "\"It's raining cats and dogs out,\" we say, or \"I was waiting for the other shoe to drop.\" Metaphors are a way to talk about one thing by describing something else."
   },
   {
    "start": 34,
    "end": 41,
    "text": "That may seem roundabout, but it's not. Seeing and hearing and tasting are how we know anything first."
   },
   {
    "start": 41,
    "end": 48,
    "text": "The philosopher William James described the world of newborn infants as a \"buzzing and blooming confusion.\""
   },
   {
    "start": 48,
    "end": 56,
    "text": "Abstract ideas are pale things compared to those first bees and blossoms. Metaphors think with the imagination and the senses."
   },
   {
    "start": 56,
    "end": 62,
    "text": "The hot chili peppers in them explode in the mouth and the mind. They're also precise."
   },
   {
    "start": 62,
    "end": 71,
    "text": "We don't really stop to think about a raindrop the size of an actual cat or dog, but as soon as I do, I realize that I'm quite certain the dog has to be a small one --"
   },
   {
    "start": 71,
    "end": 80,
    "text": "a cocker spaniel, or a dachshund -- and not a golden Lab or Newfoundland. I think a beagle might be about right."
   },
   {
    "start": 80,
    "end": 84,
    "text": "A metaphor isn't true or untrue in any ordinary sense."
   },
   {
    "start": 84,
    "end": 92,
    "text": "Metaphors are art, not science, but they can still feel right or wrong. A metaphor that isn't good leaves you confused."
   },
   {
    "start": 92,
    "end": 100,
    "text": "You know what it means to feel like a square wheel, but not what it's like to be tired as a whale. There's a paradox to metaphors."
   },
   {
    "start": 100,
    "end": 103,
    "text": "They almost always say things that aren't true."
   },
   {
    "start": 103,
    "end": 110,
    "text": "If you say, \"there's an elephant in the room,\" there isn't an actual one, looking for the peanut dish on the table."
   },
   {
    "start": 110,
    "end": 117,
    "text": "Metaphors get under your skin by ghosting right past the logical mind. Plus, we're used to thinking in images."
   },
   {
    "start": 117,
    "end": 123,
    "text": "Every night we dream impossible things. And when we wake up, that way of thinking's still in us."
   },
   {
    "start": 123,
    "end": 128,
    "text": "We take off our dream shoes, and button ourselves into our lives."
   },
   {
    "start": 128,
    "end": 136,
    "text": "Some metaphors include the words \"like\" or \"as.\" \"Sweet as honey,\" \"strong as a tree.\" Those are called similes."
   },
   {
    "start": 136,
    "end": 146,
    "text": "A simile is a metaphor that admits it's making a comparison. Similes tend to make you think. Metaphors let you feel things directly."
   },
   {
    "start": 146,
    "end": 155,
    "text": "Take Shakespeare's famous metaphor, \"All the world's a stage.\" \"The world is like a stage\" just seems thinner, and more boring."
   },
   {
    "start": 155,
    "end": 158,
    "text": "Metaphors can also live in verbs."
   },
   {
    "start": 158,
    "end": 169,
    "text": "Emily Dickinson begins a poem, \"I saw no way -- the heavens were stitched --\" and we know instantly what it would feel like if the sky were a fabric sewn shut."
   },
   {
    "start": 169,
    "end": 175,
    "text": "They can live in adjectives, too. \"Still waters run deep,\" we say of someone quiet and thoughtful."
   },
   {
    "start": 175,
    "end": 184,
    "text": "And the deep matters as much as the stillness and the water do. One of the clearest places to find good metaphors is in poems."
   },
   {
    "start": 184,
    "end": 189,
    "text": "Take this haiku by the 18th-century Japanese poet Issa."
   },
   {
    "start": 189,
    "end": 203,
    "text": "\"On a branch floating downriver, a cricket singing.\" The first way to meet a metaphor is just to see the world through its eyes: an insect sings from a branch passing by in the middle of the river."
   },
   {
    "start": 203,
    "end": 212,
    "text": "Even as you see that though, some part of you recognizes in the image a small portrait of what it's like to live in this world of change and time,"
   },
   {
    "start": 212,
    "end": 221,
    "text": "our human fate is to vanish, as surely as that small cricket will, and still, we do what it does. We live, we sing."
   },
   {
    "start": 221,
    "end": 229,
    "text": "Sometimes a poem takes a metaphor and extends it, building on one idea in many ways."
   },
   {
    "start": 229,
    "end": 236,
    "text": "Here's the beginning of Langston Hughes' famous poem \"Mother to Son.\" \"Well, son, I'll tell you."
   },
   {
    "start": 236,
    "end": 239,
    "text": "Life for me ain't been no crystal stair."
   },
   {
    "start": 239,
    "end": 246,
    "text": "It's had tacks in it, and splinters, and boards torn up, and places with no carpet on the floor.\""
   },
   {
    "start": 246,
    "end": 253,
    "text": "Langston Hughes is making a metaphor that compares a hard life to a wrecked house you still have to live in."
   },
   {
    "start": 253,
    "end": 263,
    "text": "Those splinters and tacks feel real, they hurt your own feet and your own heart, but the mother is describing her life here, not her actual house."
   },
   {
    "start": 263,
    "end": 270,
    "text": "And hunger, and cold, exhausting work and poverty are what's also inside those splinters."
   },
   {
    "start": 270,
    "end": 273,
    "text": "Metaphors aren't always about our human lives and feelings."
   },
   {
    "start": 273,
    "end": 279,
    "text": "The Chicago poet Carl Sandburg wrote, \"The fog comes on little cat feet."
   },
   {
    "start": 279,
    "end": 287,
    "text": "It sits looking over harbor and city on silent haunches, and then moves on.\" The comparison here is simple."
   },
   {
    "start": 287,
    "end": 290,
    "text": "Fog is being described as a cat."
   },
   {
    "start": 290,
    "end": 298,
    "text": "But a good metaphor isn't a puzzle, or a way to convey hidden meanings, it's a way to let you feel and know something differently."
   },
   {
    "start": 298,
    "end": 301,
    "text": "No one who's heard this poem forgets it."
   },
   {
    "start": 301,
    "end": 309,
    "text": "You see fog, and there's a small grey cat nearby. Metaphors give words a way to go beyond their own meaning."
   },
   {
    "start": 309,
    "end": 313,
    "text": "They're handles on the door of what we can know, and of what we can imagine."
   },
   {
    "start": 313,
    "end": 320,
    "text": "Each door leads to some new house, and some new world that only that one handle can open."
   },
   {
    "start": 320,
    "end": 330,
    "text": "What's amazing is this: by making a handle, you can make a world."
   }
  ]
 },
 {
  "id": "builtin-h6fck_fryai",
  "builtin": true,
  "youtubeId": "h6fcK_fRYaI",
  "title": "The Egg — A Short Story",
  "channel": "Kurzgesagt – In a Nutshell",
  "level": "C1",
  "cues": [
   {
    "start": 3,
    "end": 11,
    "text": "You were on your way home, when you died. It was a car accident. Nothing particularly remarkable."
   },
   {
    "start": 11,
    "end": 19,
    "text": "But fatal, none the less. It was a painless death. The medics tried their best to save you... but to no avail."
   },
   {
    "start": 19,
    "end": 28,
    "text": "Your body was so utterly shattered, you were better off. Trust me. And that's when you met me."
   },
   {
    "start": 28,
    "end": 37,
    "text": "What happened? Where am I? You died. I said, matter of factly. No point in mincing words."
   },
   {
    "start": 37,
    "end": 47,
    "text": "There was... there was a truck. And it was skidding. Yes. I... I died?"
   },
   {
    "start": 47,
    "end": 56,
    "text": "Yes. But don't feel bad about it. Everyone dies. You looked around. There was... nothingness."
   },
   {
    "start": 56,
    "end": 64,
    "text": "Just you, and me. What is this place? Is this, the afterlife?"
   },
   {
    "start": 64,
    "end": 73,
    "text": "More or less. Are you... God? Yes. I'm God. My kids..."
   },
   {
    "start": 73,
    "end": 83,
    "text": "My wife... What about them? Will they be alright? \"That's what I like to see,\" I said."
   },
   {
    "start": 83,
    "end": 92,
    "text": "You just died, and your main concern is for your family. That's good stuff right there. You looked at me with fascination."
   },
   {
    "start": 92,
    "end": 103,
    "text": "To you, I didn't look like God. I just looked like some man, or possibly a woman. Some vague authority figure maybe."
   },
   {
    "start": 103,
    "end": 114,
    "text": "\"Don't worry,\" I said. They'll be fine. Your kids will remember you as perfect in every way. They didn't have time to grow contemptuous of you."
   },
   {
    "start": 114,
    "end": 123,
    "text": "Your wife will cry on the outside. But will be secretly relieved. To be fair, your marriage was falling apart."
   },
   {
    "start": 123,
    "end": 133,
    "text": "If it's any consolation, she'll feel very guilty for feeling relieved. Oh... So what happens now?"
   },
   {
    "start": 133,
    "end": 142,
    "text": "Do I go to Heaven? Or Hell or something? Neither. You'll be reincarnated. Ah..."
   },
   {
    "start": 142,
    "end": 151,
    "text": "So the Hindus were right! All religions are right in their own way. Walk with me."
   },
   {
    "start": 151,
    "end": 158,
    "text": "You followed along as we strolled through the void. Where are we going? No where in particular."
   },
   {
    "start": 158,
    "end": 169,
    "text": "It's just nice to walk while we talk. So, what's the point then? When I get reborn, I'll just be a blank slate right?"
   },
   {
    "start": 169,
    "end": 179,
    "text": "A baby? So, all my experiences and everything... everything I did in this life... Won't matter... Not so."
   },
   {
    "start": 179,
    "end": 188,
    "text": "You have within you, all the knowledge and experiences of all your past lives. You just don't remember them right now."
   },
   {
    "start": 188,
    "end": 198,
    "text": "I stopped walking, and took you by the shoulders. Your soul is more magnificent, beautiful, and gigantic than you can possibly imagine."
   },
   {
    "start": 198,
    "end": 206,
    "text": "A human mind can only contain a tiny fraction of what you are. It's like sticking your finger in a glass of water."
   },
   {
    "start": 206,
    "end": 216,
    "text": "To see if it's hot or cold. You put a tiny part of yourself into the vessel, and when you bring it back out, you've gained all the experiences it had."
   },
   {
    "start": 216,
    "end": 225,
    "text": "You've been in a human for the last 48 years. So you haven't stretched out yet and felt the rest of your immense consciousness."
   },
   {
    "start": 225,
    "end": 234,
    "text": "If we hung out here for long enough, you'd start remembering everything. But there's not point to doing that between each life."
   },
   {
    "start": 234,
    "end": 242,
    "text": "How many times have I been reincarnated then? Oh, lots! Lots and lots! And into lots of different lives."
   },
   {
    "start": 242,
    "end": 251,
    "text": "This time around, you'll be a Chinese peasant girl in 540 A.D. Wait... what?!"
   },
   {
    "start": 251,
    "end": 260,
    "text": "You're sending me back in time? Well I guess technically. Time as you know it, only exists in your universe."
   },
   {
    "start": 260,
    "end": 270,
    "text": "Things are different where I come from. Where... where you come from? Oh sure, I come from somewhere. Somewhere else."
   },
   {
    "start": 270,
    "end": 278,
    "text": "And there are others like me. I know you'll want to know what it's like there but honestly you wouldn't understand."
   },
   {
    "start": 278,
    "end": 291,
    "text": "\"Oh...\" You said, a little let down. But wait... If I get reincarnated to other places in time, I could have interacted with myself at some point."
   },
   {
    "start": 291,
    "end": 300,
    "text": "Sure, happens all the time. And with both lives only aware of their own lifespans, you don't even know it's happening."
   },
   {
    "start": 300,
    "end": 305,
    "text": "So... what's the point of it all? I looked you in the eye."
   },
   {
    "start": 305,
    "end": 313,
    "text": "The meaning of life, the reason I made this whole universe, is for you to mature. You mean... mankind?"
   },
   {
    "start": 313,
    "end": 321,
    "text": "You want to us to mature? No, just you. I made this whole universe for you."
   },
   {
    "start": 321,
    "end": 329,
    "text": "With each new life you grow and mature, and become a larger and greater intellect. Just me?"
   },
   {
    "start": 329,
    "end": 337,
    "text": "What about everyone else? There is no one else. In this universe, there's just you and me."
   },
   {
    "start": 337,
    "end": 346,
    "text": "You stared blankly at me. But all the people on Earth... All you. Different incarnations of you."
   },
   {
    "start": 346,
    "end": 356,
    "text": "Wait... I'm... everyone? Now you're getting it. I'm every human being who ever lived?"
   },
   {
    "start": 356,
    "end": 364,
    "text": "Or who will ever live, yes. I'm Abraham Lincoln? And you're John Wilkes Booth too."
   },
   {
    "start": 364,
    "end": 373,
    "text": "I'm Hitler?! You said appalled. And you're the millions he killed. I'm Jesus?!"
   },
   {
    "start": 373,
    "end": 382,
    "text": "And you're everyone who followed Him. You fell silent. Every time you victimized someone, you were victimizing yourself."
   },
   {
    "start": 382,
    "end": 387,
    "text": "Every act of kindness you have done, you have done to yourself."
   },
   {
    "start": 387,
    "end": 396,
    "text": "Every happy and sad moment ever experienced by any human was or will be experienced by you."
   },
   {
    "start": 396,
    "end": 405,
    "text": "You thought for a long time. Why? Why do all this? Because someday you will become like me."
   },
   {
    "start": 405,
    "end": 415,
    "text": "Because that's what you are! You're one of my kind. You're my child! Wow!! You said incredulous."
   },
   {
    "start": 415,
    "end": 423,
    "text": "You mean I'm a God? No, not yet, you're a fetus. You're still growing."
   },
   {
    "start": 423,
    "end": 430,
    "text": "Once you've lived every human life throughout all time, you will have grown enough to be born."
   },
   {
    "start": 430,
    "end": 436,
    "text": "So the whole universe... it's just... an egg!"
   },
   {
    "start": 436,
    "end": 450,
    "text": "I answered: now it's time for you to move on to your next life. And I sent you on your way."
   }
  ]
 },
 {
  "id": "builtin-r9oca6ufe-0",
  "builtin": true,
  "youtubeId": "R9OCA6UFE-0",
  "title": "The philosophy of Stoicism — Massimo Pigliucci",
  "channel": "TED-Ed",
  "level": "C1",
  "cues": [
   {
    "start": 7,
    "end": 13,
    "text": "you've been stranded thousands of miles from home with no money or possessions"
   },
   {
    "start": 13,
    "end": 18,
    "text": "such a predicament would make many people despair and curse their awful"
   },
   {
    "start": 18,
    "end": 24,
    "text": "fate but for zeal of Cyprus it became the foundation of his life's work and"
   },
   {
    "start": 24,
    "end": 30,
    "text": "legacy the once wealthy merchants lost everything when he was shipwrecked in"
   },
   {
    "start": 30,
    "end": 37,
    "text": "Athens around 300 BCE with not much else to do he wandered into a book shop"
   },
   {
    "start": 37,
    "end": 46,
    "text": "became intrigued by reading about Socrates and proceeded to seek out and study with the cities noted philosophers as Zeno"
   },
   {
    "start": 46,
    "end": 57,
    "text": "began educating his own students he originated the philosophy known as stoicism whose teachings of virtue tolerance and self-control have inspired"
   },
   {
    "start": 57,
    "end": 64,
    "text": "generations of thinkers and leaders the name stoicism comes from the stoah poet"
   },
   {
    "start": 64,
    "end": 69,
    "text": "Goulet the decorated public Colin odd where Zeno and his disciples gathered"
   },
   {
    "start": 69,
    "end": 75,
    "text": "for discussion today we colloquially used the word stoic to mean someone who"
   },
   {
    "start": 75,
    "end": 81,
    "text": "remains calm under pressure and avoids emotional extremes but while this"
   },
   {
    "start": 81,
    "end": 90,
    "text": "captures important aspects of stoicism the original philosophy was more than just an attitude the Stoics believed that everything"
   },
   {
    "start": 90,
    "end": 101,
    "text": "around us operates according to a web of cause and effect resulting in a rational structure of the universe which they called logos and while we may not always"
   },
   {
    "start": 101,
    "end": 107,
    "text": "have control over the events affecting us we can have control over how we"
   },
   {
    "start": 107,
    "end": 113,
    "text": "approach things rather than imagining an ideal Society the stoic tries to deal"
   },
   {
    "start": 113,
    "end": 118,
    "text": "with the world as it is while pursuing self-improvement through four cardinal"
   },
   {
    "start": 118,
    "end": 125,
    "text": "virtues practical wisdom the ability to navigate complex situations in a logical"
   },
   {
    "start": 125,
    "end": 133,
    "text": "informed and calm manner temperance the exercise of self-restraint and moderation in all aspects"
   },
   {
    "start": 133,
    "end": 138,
    "text": "life justice treating others with fairness even when they have done wrong"
   },
   {
    "start": 138,
    "end": 145,
    "text": "and courage not just in extraordinary circumstances but facing daily"
   },
   {
    "start": 145,
    "end": 150,
    "text": "challenges with clarity and integrity as Seneca one of the most famous Roman"
   },
   {
    "start": 150,
    "end": 157,
    "text": "Stoics wrote sometimes even to live is an act of courage but while stoicism"
   },
   {
    "start": 157,
    "end": 163,
    "text": "focuses on personal improvement it's not a self-centered philosophy at a time"
   },
   {
    "start": 163,
    "end": 174,
    "text": "when Roman law is considered slaves as property Seneca called for their humane treatment and stressed that we all share the same fundamental humanity nor does"
   },
   {
    "start": 174,
    "end": 180,
    "text": "stoicism encourage passivity the idea is that only people who have cultivated"
   },
   {
    "start": 180,
    "end": 186,
    "text": "virtue and self-control in themselves can bring positive change in others one"
   },
   {
    "start": 186,
    "end": 197,
    "text": "of the most famous stoic writers was also one of Rome's greatest emperors over the course of his 19-year reign stoicism gave Marcus Aurelius the"
   },
   {
    "start": 197,
    "end": 206,
    "text": "resolve to lead the Empire through two major Wars while dealing with the loss of many of his children's centuries later"
   },
   {
    "start": 206,
    "end": 216,
    "text": "Marcus's journals would guide and comfort Nelson Mandela through his 27 year imprisonment during his struggle for racial equality in South Africa"
   },
   {
    "start": 216,
    "end": 225,
    "text": "after his release and eventual victory Mandela stressed peace and reconciliation believing that while the in justices of the past couldn't be"
   },
   {
    "start": 225,
    "end": 236,
    "text": "changed his people could confront them in the present and seek to build a better more just future stoicism was an active school of philosophy for several"
   },
   {
    "start": 236,
    "end": 241,
    "text": "centuries in Greece and Rome as a formal institution it faded away but its"
   },
   {
    "start": 241,
    "end": 247,
    "text": "influence has continued to this day Christian theologians such as Thomas"
   },
   {
    "start": 247,
    "end": 252,
    "text": "Aquinas have admired and adopted its focus on the virtues and there are"
   },
   {
    "start": 252,
    "end": 258,
    "text": "parallels between stoic ataraxia or tranquility of mind and the Buddhist"
   },
   {
    "start": 258,
    "end": 264,
    "text": "concept of Nirvana one particularly influential stoic was the philosopher"
   },
   {
    "start": 264,
    "end": 274,
    "text": "Epictetus who wrote that suffering stems not from the events in our lives but from our judgments about them this has resonated strongly with modern"
   },
   {
    "start": 274,
    "end": 280,
    "text": "psychology and the self-help movement for example rational emotive behavioral"
   },
   {
    "start": 280,
    "end": 284,
    "text": "therapy focuses on changing the self-defeating attitudes people form"
   },
   {
    "start": 284,
    "end": 292,
    "text": "about their life circumstances there is also Victor Frankel's logotherapy"
   },
   {
    "start": 292,
    "end": 302,
    "text": "informed by Frankel zone time as a concentration camp prisoner logo therapy is based on the stoic principle that we can harness our willpower to fill our"
   },
   {
    "start": 302,
    "end": 313,
    "text": "lives with meaning even in the bleakest situations"
   }
  ]
 },
 {
  "id": "builtin-jawnk4qru_e",
  "builtin": true,
  "youtubeId": "jaWnk4qru_E",
  "title": "Three tips to improve your memory",
  "channel": "BBC Ideas",
  "level": "C1",
  "cues": [
   {
    "start": 0,
    "end": 9,
    "text": "For memories to form, three functions have to take place. Acquiring - learning or experiencing something new."
   },
   {
    "start": 9,
    "end": 14,
    "text": "Consolidating - this is where the memories become stable."
   },
   {
    "start": 14,
    "end": 31,
    "text": "And finally, recall - the ability to recall that information in the future."
   },
   {
    "start": 31,
    "end": 44,
    "text": "Can juggling really increase brain activity? German researchers divided 24 non-jugglers into two groups and asked one group to practise juggling for three months."
   },
   {
    "start": 44,
    "end": 51,
    "text": "They found that those who didn’t juggle showed no difference in brain activity over the test period."
   },
   {
    "start": 51,
    "end": 60,
    "text": "But those who juggled, had an increase in grey matter in two areas of the hippocampus and neocortex,"
   },
   {
    "start": 60,
    "end": 70,
    "text": "parts of the brain involved in memory, visual and motor activity. The brain is like a muscle and needs exercise."
   },
   {
    "start": 70,
    "end": 77,
    "text": "To exercise your memory you don’t necessarily have to learn a new physical skill like juggling."
   },
   {
    "start": 91,
    "end": 96,
    "text": "A memory palace is where you imagine a place where you can store information."
   },
   {
    "start": 96,
    "end": 106,
    "text": "Memory experts use this trick a lot to remember number sequences or even a whole deck of cards. Let's say you have a simple list of things you want to buy."
   },
   {
    "start": 106,
    "end": 115,
    "text": "Step one: Start at your door and go anticlockwise around your room, labelling each item one to seven in order."
   },
   {
    "start": 115,
    "end": 120,
    "text": "Step two: In my room, my bed is the first object."
   },
   {
    "start": 120,
    "end": 126,
    "text": "So I would place the first item I want to remember - buying an apple, for example - on my bed."
   },
   {
    "start": 126,
    "end": 141,
    "text": "Step three: Create a visual image and exaggerate it in some way to make it more memorable. If the first item is an apple, picture a big purple apple crushing your bed."
   },
   {
    "start": 141,
    "end": 153,
    "text": "Repeat the process until every piece of information is associated to an item in your memory palace."
   },
   {
    "start": 153,
    "end": 173,
    "text": "During sleep, your body rests, although your brain is busily processing information from the day to form memories."
   },
   {
    "start": 173,
    "end": 183,
    "text": "People who recall their dreams improve their memory and are more creative. Try keeping a dream diary of some sort."
   },
   {
    "start": 183,
    "end": 192,
    "text": "Just a notebook and pen, so you can write down or sketch as much as you can remember as soon as you wake up."
   },
   {
    "start": 192,
    "end": 202,
    "text": "So there you have it. Acquiring, consolidating, and finally recall. Simple tips to improve your memory."
   }
  ]
 },
 {
  "id": "builtin-b3z82uzosjg",
  "builtin": true,
  "youtubeId": "B3z82UzoSjg",
  "title": "Why we all experience the world differently",
  "channel": "BBC Ideas",
  "level": "C1",
  "cues": [
   {
    "start": 9,
    "end": 14,
    "text": "The world we experience isn't just given to us."
   },
   {
    "start": 14,
    "end": 30,
    "text": "The brain is actively generating our experienced worlds every moment of every day."
   },
   {
    "start": 30,
    "end": 41,
    "text": "If I'm sitting on the beach, and I open my eyes, I suddenly see before me the sea, the waves, I can feel the breeze on my face, I can hear the seagulls in the distance."
   },
   {
    "start": 41,
    "end": 50,
    "text": "It seems like there's this objective world out there, and it's just pouring itself into my mind through the senses."
   },
   {
    "start": 50,
    "end": 52,
    "text": "Yet, I know that's not what's going on."
   },
   {
    "start": 52,
    "end": 59,
    "text": "The signals that arrive at our eyes and our ears, the light waves that hit our retinas, the pressure waves that come into our eardrums,"
   },
   {
    "start": 59,
    "end": 67,
    "text": "they don't come with labels on them, like \"I'm from a seagull\", or \"I'm from the sea\", or \"I'm blue\". They're just ambiguous signals."
   },
   {
    "start": 67,
    "end": 75,
    "text": "The brain has to make sense of all these sensory signals and figure out where they came from and what they mean."
   },
   {
    "start": 75,
    "end": 83,
    "text": "That's the process of perception. So perception isn't just a reading out of the world around us,"
   },
   {
    "start": 83,
    "end": 91,
    "text": "it's always a creative act of interpretation in which the brain is utilising its knowledge about the way the world is,"
   },
   {
    "start": 91,
    "end": 99,
    "text": "to make its best guess of what causes the sensory signals, and that - that's what we consciously perceive."
   },
   {
    "start": 99,
    "end": 110,
    "text": "So the brain has what you might call prior knowledge, about the structure of the world and about what's out there, that allows it to interpret the sensory signals that come in."
   },
   {
    "start": 110,
    "end": 117,
    "text": "And sometimes this prior knowledge is built deep into the structure of our brain, and it's knowledge that we're not aware of having."
   },
   {
    "start": 117,
    "end": 121,
    "text": "For example, that light tends always to come from above."
   },
   {
    "start": 121,
    "end": 129,
    "text": "And that means that, when we look at shadows, our brain is using that knowledge so that we interpret what shadows mean in a particular way."
   },
   {
    "start": 129,
    "end": 136,
    "text": "It's not so much \"I'll believe it when I see it\", but if your brain believes it, then you will see it."
   },
   {
    "start": 136,
    "end": 140,
    "text": "Perhaps the real world just isn't something that's useful for us to see."
   },
   {
    "start": 140,
    "end": 150,
    "text": "We are evolved biological organisms, our brains have limited capacities, we see the world as it's most useful to us in order to survive."
   },
   {
    "start": 150,
    "end": 158,
    "text": "Colour is a very, very familiar feature of our visual experience that gives our lives texture and beauty and meaning."
   },
   {
    "start": 158,
    "end": 166,
    "text": "Does colour exist in the world? Well not really, no. There are just light waves of different wavelengths,"
   },
   {
    "start": 166,
    "end": 173,
    "text": "and out of those wavelengths, the brain generates an infinite variety of different colours."
   },
   {
    "start": 173,
    "end": 179,
    "text": "And why does it do this? Well, it allows the brain to keep track of objects as lighting conditions change."
   },
   {
    "start": 179,
    "end": 188,
    "text": "As the artist Cezanne once said, \"colour is the place where the brain and the universe meet\"."
   },
   {
    "start": 188,
    "end": 200,
    "text": "This process is going to be a little bit different for each of us, we're all going to experience our own interpretations of even the same sensory data."
   },
   {
    "start": 200,
    "end": 208,
    "text": "And this brings up this idea of inner perceptual diversity. Now we're all familiar with the idea of external diversity."
   },
   {
    "start": 208,
    "end": 217,
    "text": "We all recognise that we're different heights, different skin colours, different shapes, and we're less familiar with the idea of inner diversity."
   },
   {
    "start": 217,
    "end": 221,
    "text": "One reason is that you can't see my experience."
   },
   {
    "start": 221,
    "end": 233,
    "text": "If you look at the blue sky, the blue that you experience might not be the same as the blue that I experience, even though we'll both call it blue."
   },
   {
    "start": 233,
    "end": 239,
    "text": "There's one example of perceptual diversity, which became very well known a few years ago."
   },
   {
    "start": 239,
    "end": 247,
    "text": "It was this photo of a dress that half the world saw as blue and black, and half the world saw as white and gold."
   },
   {
    "start": 247,
    "end": 254,
    "text": "These bits are blue, and these bits are black. Definitely."
   },
   {
    "start": 254,
    "end": 262,
    "text": "The people that saw it as blue and black were so convinced that what they saw was the way it is that they couldn't understand how other people could see it differently."
   },
   {
    "start": 262,
    "end": 272,
    "text": "And the same went for the people that saw it to be white and gold. Don't you see it? Part of the reason was that it was a very badly exposed photograph."
   },
   {
    "start": 272,
    "end": 282,
    "text": "So it was very ambiguous, and the colour that it seemed to be depended on the assumptions your brain was making about the ambient surrounding light."
   },
   {
    "start": 282,
    "end": 292,
    "text": "Okay, if we see that so differently, what about the rest of our experience? How can we assume that in other cases we're experiencing the same thing?"
   },
   {
    "start": 292,
    "end": 295,
    "text": "The answer is we probably aren't."
   },
   {
    "start": 295,
    "end": 300,
    "text": "It can almost be used as a lever to help people better communicate with each other."
   },
   {
    "start": 300,
    "end": 308,
    "text": "Because if you can demonstrate that even something as apparently straightforward as opening your eyes and looking at a photograph"
   },
   {
    "start": 308,
    "end": 317,
    "text": "can lead to such different beliefs about what's going on, then we can begin to recognise that other people may see things differently, believe things differently."
   },
   {
    "start": 317,
    "end": 326,
    "text": "A lot of challenges in communicating with each other might be rooted in the fact that our literal experience of the same world is different."
   },
   {
    "start": 326,
    "end": 336,
    "text": "It's not that these things don't exist - they exist - but the way in which they exist for me is completely dependent on my brain."
   },
   {
    "start": 336,
    "end": 346,
    "text": "We do all experience a shared world, a shared reality, but our way of experiencing it is individual. It's unique."
   },
   {
    "start": 346,
    "end": 353,
    "text": "And it's very precious because of that."
   }
  ]
 },
 {
  "id": "builtin-yykijy8some",
  "builtin": true,
  "youtubeId": "YYkIjy8sOmE",
  "title": "Why your first memory is probably wrong",
  "channel": "BBC Ideas",
  "level": "C1",
  "cues": [
   {
    "start": 0,
    "end": 5,
    "text": "What's your first memory? Whatever it is, you're bound to cherish it."
   },
   {
    "start": 5,
    "end": 12,
    "text": "The Greek philosopher Aristotle once called memory, \"The scribe of the soul,\" meaning that our memories are integral to our sense of self."
   },
   {
    "start": 12,
    "end": 21,
    "text": "But can we actually trust them? Nothing about memory is simple. For starters, where are memories stored?"
   },
   {
    "start": 21,
    "end": 23,
    "text": "In which part of the brain?"
   },
   {
    "start": 23,
    "end": 28,
    "text": "Hundreds of studies have come to the same conclusion - there isn't one."
   },
   {
    "start": 28,
    "end": 36,
    "text": "They're stored, processed, and moved around the brain, creating complex connections across neural networks that we still don’t fully understand."
   },
   {
    "start": 36,
    "end": 40,
    "text": "The potential storage capacity of the human brain is vast."
   },
   {
    "start": 40,
    "end": 48,
    "text": "It's not possible to quantify exactly, but estimates put it in the multi-millions of gigabytes. But memory is malleable."
   },
   {
    "start": 48,
    "end": 53,
    "text": "What we remember is not necessarily what happened. A memory is not a recording."
   },
   {
    "start": 53,
    "end": 62,
    "text": "It's more like a dramatic reconstruction and one that we can keep changing without realising it. For any experience to be remembered, it has to be encoded."
   },
   {
    "start": 62,
    "end": 70,
    "text": "This encoding though is not any kind of direct translation. It's a rich and complex process that creates associations and meanings."
   },
   {
    "start": 70,
    "end": 78,
    "text": "As sensory information is encoded, and also whenever it's retrieved, it's interpreted in a way that can change it, and introduce errors."
   },
   {
    "start": 78,
    "end": 86,
    "text": "Memory is a creative process, because unlike computers, we need to be able to make sense of the information we store."
   },
   {
    "start": 86,
    "end": 89,
    "text": "That means we're never remembering things exactly the way they occurred."
   },
   {
    "start": 89,
    "end": 96,
    "text": "We might be remembering something very similar, but subtly modified and coloured by our own sets of associations."
   },
   {
    "start": 96,
    "end": 104,
    "text": "Two people who see the same thing won't necessarily remember the same thing. And in certain situations that's very problematic."
   },
   {
    "start": 104,
    "end": 109,
    "text": "Psychologist Elizabeth Loftus produced groundbreaking research on eyewitness testimony."
   },
   {
    "start": 109,
    "end": 115,
    "text": "Her work showed that memories can easily be influenced, even after they've been created."
   },
   {
    "start": 115,
    "end": 126,
    "text": "For example, if investigators ask witnesses a leading question about a crime, such as, \"What colour coat was he wearing?\" their memories may adapt to incorporate the suggestions."
   },
   {
    "start": 126,
    "end": 138,
    "text": "Similarly, if two eyewitnesses confer with each other, their memories of events often change, incorporating what they've heard from the other one - but they won't realise this has happened."
   },
   {
    "start": 138,
    "end": 151,
    "text": "And witnesses who are shown an image of a someone after a crime, even if it's one of an innocent person, can sometimes paste it on to their memory of the actual event - a process known as unconscious transference."
   },
   {
    "start": 151,
    "end": 161,
    "text": "The Innocence Project estimates that around 70% of wrongful convictions, later overturned by DNA evidence, are due to mistaken eyewitness testimony."
   },
   {
    "start": 161,
    "end": 166,
    "text": "In some cases, memories can even be deliberately created and implanted."
   },
   {
    "start": 166,
    "end": 178,
    "text": "The Lost in the Mall experiment took a test group of subjects and talked to them in depth about key childhood memories while also adding an invented one - the experience of having been lost in a shopping centre."
   },
   {
    "start": 178,
    "end": 186,
    "text": "It was found that between a quarter and a third of subjects not only accepted this new memory as genuine, but enriched it with specific details."
   },
   {
    "start": 186,
    "end": 194,
    "text": "They'd created a new memory indistinguishable from memories of events that had actually happened."
   },
   {
    "start": 194,
    "end": 201,
    "text": "We've all possibly done the same thing. Most of us have certain key memories of being a very young child."
   },
   {
    "start": 201,
    "end": 208,
    "text": "But research suggests that they're highly unlikely to be actual memories due to the way memory is stored in the infant brain."
   },
   {
    "start": 208,
    "end": 215,
    "text": "In many cases, we probably imagined certain scenes at a later age, when shown photos or told stories about certain events."
   },
   {
    "start": 215,
    "end": 221,
    "text": "The subjective experience of these memories is no different to remembering childhood events that actually happened."
   },
   {
    "start": 221,
    "end": 233,
    "text": "Your precious first memory may well not be a real memory, and we're all perhaps living in our imaginations more than we realise."
   }
  ]
 },
 {
  "id": "builtin-39-b_qstfju",
  "builtin": true,
  "youtubeId": "39-b_QsTfjU",
  "title": "Can You Spot the Lies in Your News Feed? — Laura Smythe (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 4,
    "end": 12,
    "text": "Come back with me a moment to 2017. You're having a great time because none of us know what a pandemic is."
   },
   {
    "start": 12,
    "end": 18,
    "text": "Comfy mom jeans are back in style, and the Bitcoin you bought back in 2008, it's finally taking off."
   },
   {
    "start": 18,
    "end": 25,
    "text": "(Laughter) You're scrolling on Instagram, and that's pretty cool because they only just started with their algorithmic feed,"
   },
   {
    "start": 25,
    "end": 30,
    "text": "so you're still kind of seeing memes and photo dumps from people you actually know."
   },
   {
    "start": 30,
    "end": 34,
    "text": "(Laughter) What's up with all these orange squares?"
   },
   {
    "start": 34,
    "end": 46,
    "text": "Influencers and famous faces from Kendall Jenner and Hailey Baldwin, Emily Ratajkowski and Ja Rule are posting about this high-end music festival coming to the Bahamas."
   },
   {
    "start": 46,
    "end": 58,
    "text": "(Laughter) White-sand beaches, luxury accommodations, Migos, Major Lazer, the cultural experience of a decade."
   },
   {
    "start": 58,
    "end": 64,
    "text": "Influencer and celebrity-driven marketing sells out 95 percent of tickets in 48 hours."
   },
   {
    "start": 64,
    "end": 71,
    "text": "Some folks are shelling out up to $100,000 for a spot, and college students are also going for spring break."
   },
   {
    "start": 71,
    "end": 79,
    "text": "Not a bad way to unwind for finals, right? Except it never took place."
   },
   {
    "start": 79,
    "end": 87,
    "text": "Fyre Festival has gone down in history as the greatest party that never happened."
   },
   {
    "start": 87,
    "end": 94,
    "text": "Ticket holders expecting five-star service showed up to bread and cheese sandwiches and FEMA tents."
   },
   {
    "start": 94,
    "end": 100,
    "text": "None of the promised artists performed, and the main organizer ended up in federal prison."
   },
   {
    "start": 100,
    "end": 112,
    "text": "(Laughter) While so much of this was shocking, what really resonated with me was how this was really a story about trust."
   },
   {
    "start": 112,
    "end": 119,
    "text": "A lot of people here were left disappointed. Netflix and Hulu, they got some great fodder."
   },
   {
    "start": 119,
    "end": 129,
    "text": "But hundreds -- no no, thousands of smart, well-off people saw this glamorous, curated content online"
   },
   {
    "start": 129,
    "end": 138,
    "text": "and collectively decided this is real, and it’s worth the cost. Humans gravitate to people that we like."
   },
   {
    "start": 138,
    "end": 149,
    "text": "When someone feels relatable, we instinctively trust them more. But relatability and credibility are two very different things."
   },
   {
    "start": 149,
    "end": 157,
    "text": "After years working in legacy newsrooms, I thought I understood how people interact with news to inform our worldviews."
   },
   {
    "start": 157,
    "end": 170,
    "text": "And it wasn't until I later started working also with new-media creators, that I realized just to what extent we are not all dissecting information using the same framework."
   },
   {
    "start": 170,
    "end": 179,
    "text": "Throughout my career in communications, I’ve had this front-row seat to the ways that our evolving media landscape is shaping our democracy,"
   },
   {
    "start": 179,
    "end": 185,
    "text": "and the habits journalists use to verify information shouldn't be trade secrets."
   },
   {
    "start": 185,
    "end": 192,
    "text": "They're not difficult or unattainable, but they're not taught outside of newsrooms or journalism schools."
   },
   {
    "start": 192,
    "end": 204,
    "text": "And in today's social media, AI-powered information environment, that skill gap might be the biggest civic problem we have."
   },
   {
    "start": 204,
    "end": 212,
    "text": "Journalists spend years learning a professional discipline of interrogating information in pursuit of the truth."
   },
   {
    "start": 212,
    "end": 217,
    "text": "It's a craft rooted in ethics and moral reasoning."
   },
   {
    "start": 217,
    "end": 227,
    "text": "There's so much that happens inside of a newsroom to ensure accuracy that not everybody realizes, simply because we've never been in that environment."
   },
   {
    "start": 227,
    "end": 229,
    "text": "Facts don't just materialize."
   },
   {
    "start": 229,
    "end": 237,
    "text": "Reporters, editors, fact-checkers and legal teams are all working together to parse out truth."
   },
   {
    "start": 237,
    "end": 250,
    "text": "That looks like gathering information, verifying facts, vetting sources, checking for bias and overall maintaining objectivity to ensure trustworthiness."
   },
   {
    "start": 250,
    "end": 261,
    "text": "We have more access to information than any generation in history. Yet in so many cases, we're thinking less independently than ever before."
   },
   {
    "start": 261,
    "end": 265,
    "text": "Social media and AI algorithms push trending content to the top."
   },
   {
    "start": 265,
    "end": 276,
    "text": "But that doesn't guarantee accuracy, or that we're getting all of the relevant facts that we need to make our own informed opinions."
   },
   {
    "start": 276,
    "end": 285,
    "text": "That disconnect is affecting our media literacy. And it’s happening right when democracy needs most."
   },
   {
    "start": 285,
    "end": 294,
    "text": "The backbone of a strong democracy is in equal parts a free press and an informed, engaged public."
   },
   {
    "start": 294,
    "end": 301,
    "text": "But in the US right now, there are no national media literacy education standards."
   },
   {
    "start": 301,
    "end": 310,
    "text": "It's almost like our media ecosystem has evolved faster than our civic education system."
   },
   {
    "start": 310,
    "end": 318,
    "text": "A kid that's born today won't default to thinking in terms of “The New York Times,” Fox News or PBS."
   },
   {
    "start": 318,
    "end": 327,
    "text": "But they're thinking in terms of Instagram and TikTok and YouTube. 86 percent of Gen Z are turning to social media to get their news."
   },
   {
    "start": 327,
    "end": 334,
    "text": "So when we're living with information bombarding us from the moment we open our eyeballs in the morning,"
   },
   {
    "start": 334,
    "end": 342,
    "text": "we all deserve access to the knowledge and techniques journalists use to interpret the world."
   },
   {
    "start": 342,
    "end": 350,
    "text": "Media literacy is what enables us to identify AI, deepfakes and unverified news."
   },
   {
    "start": 350,
    "end": 358,
    "text": "It's also recognizing bias in articles or influencer content that could affect story framing."
   },
   {
    "start": 358,
    "end": 367,
    "text": "It's understanding the role that entertainment plays in broadcast news, and it's unpacking the reasoning behind headlines and visuals."
   },
   {
    "start": 367,
    "end": 375,
    "text": "It's thinking critically about tone and word choice and asking, “How does funding influence this information?”"
   },
   {
    "start": 375,
    "end": 384,
    "text": "as well as, \"What's missing from the story and why?\" I'm not saying that journalism is perfect."
   },
   {
    "start": 384,
    "end": 394,
    "text": "Journalists, like all humans, make mistakes, and I'm not saying that AI and social media and influencers should all be left in the dust."
   },
   {
    "start": 394,
    "end": 410,
    "text": "I actually think that traditional newsrooms and new media should learn from one another to ultimately build a faster, more accurate news infrastructure that better meets the needs of today's audience."
   },
   {
    "start": 410,
    "end": 416,
    "text": "The good news is, people all over the world are working on solutions to all of this."
   },
   {
    "start": 416,
    "end": 423,
    "text": "Australia banned social media for kids 16 and under, and Denmark is following their lead."
   },
   {
    "start": 423,
    "end": 428,
    "text": "Germany begins media literacy education in primary school."
   },
   {
    "start": 428,
    "end": 436,
    "text": "Some classrooms will even invite journalists into the class to help teach students how to vet sources,"
   },
   {
    "start": 436,
    "end": 447,
    "text": "recognize state-backed disinformation, and also just to pause and take a beat whenever news stokes an emotional reaction before sharing it out."
   },
   {
    "start": 447,
    "end": 453,
    "text": "Finland is another incredible example of standardized media literacy education."
   },
   {
    "start": 453,
    "end": 463,
    "text": "Identifying propaganda and questioning information have been part of Finnish culture ever since the country gained independence from Russia more than a century ago."
   },
   {
    "start": 463,
    "end": 474,
    "text": "So today, media literacy is a core pillar of the national curriculum, beginning K through 12 and carrying through college and adult learning."
   },
   {
    "start": 474,
    "end": 483,
    "text": "Educators in Helsinki have been on CBS and Al Jazeera, describing how media literacy is integrated across all subjects."
   },
   {
    "start": 483,
    "end": 492,
    "text": "So in literature classes, students will learn the basics of verifying news, vetting sources and critiquing media."
   },
   {
    "start": 492,
    "end": 501,
    "text": "Then in math, they'll focus more on algorithms and statistics. In art, they'll take a look at images and learn how they can be edited."
   },
   {
    "start": 501,
    "end": 516,
    "text": "And then in history, it might be taking a look at an air raid that happened during World War II, and considering how it could be taught differently depending which side of the war a country fought on."
   },
   {
    "start": 516,
    "end": 524,
    "text": "Some Finnish students have even played this computer game “Troll Factory,” where they spend a week on this platform,"
   },
   {
    "start": 524,
    "end": 535,
    "text": "intentionally acting as an internet troll to spread as much disinformation as they can, with the goal of gaining as much visibility for the account as possible."
   },
   {
    "start": 535,
    "end": 544,
    "text": "One student summed this up as: \"You gain a lot of followers when you spread a lot of unpleasant things.\""
   },
   {
    "start": 544,
    "end": 558,
    "text": "Finnish education officials say that the curriculum helps protect democracy, that if we can't tell what's true from what isn't, then we can be deceived and we're left vulnerable."
   },
   {
    "start": 558,
    "end": 570,
    "text": "It roots back to this popular saying, “You have the right to your own opinion, but you do not have the right to your own facts.”"
   },
   {
    "start": 570,
    "end": 574,
    "text": "Data shows this standardized approach works."
   },
   {
    "start": 574,
    "end": 583,
    "text": "Finland has ranked at the top of Open Society Foundations' annual Media Literacy Index every year since it started in 2017,"
   },
   {
    "start": 583,
    "end": 590,
    "text": "which we all can now recognize as the Orange Square Era here in the US."
   },
   {
    "start": 590,
    "end": 596,
    "text": "I can't help thinking a little bit more about Fyre Festival and wondering how things could have been different"
   },
   {
    "start": 596,
    "end": 606,
    "text": "if the folks on those social media teams were asking the same questions that Finnish elementary schoolers ask every day."
   },
   {
    "start": 606,
    "end": 608,
    "text": "And that's where we come in."
   },
   {
    "start": 608,
    "end": 616,
    "text": "We have the power to ask our elected officials to enact national media literacy education standards."
   },
   {
    "start": 616,
    "end": 625,
    "text": "We can practice thinking journalistically in our day-to-day and call out misinformation when we see it -- whether that’s pushing back on something that our friend said"
   },
   {
    "start": 625,
    "end": 633,
    "text": "or posting the link to a verified news article on a social media post that is inaccurate."
   },
   {
    "start": 633,
    "end": 645,
    "text": "We can subscribe to our local newspapers, and when we do get our information from social media, we can make sure it's coming from creators who are trained in a journalistic process."
   },
   {
    "start": 645,
    "end": 650,
    "text": "We can share this toolkit with our children and the others in our lives."
   },
   {
    "start": 650,
    "end": 659,
    "text": "So when we leave here today, let’s remember to ask questions -- even with people we tend to agree with."
   },
   {
    "start": 659,
    "end": 668,
    "text": "Let's stay curious, check our sources and speak up in the name of truth, even when it's hard."
   },
   {
    "start": 668,
    "end": 677,
    "text": "Because that ability to think for ourselves might just be the most important civic skill we have left."
   },
   {
    "start": 677,
    "end": 678,
    "text": "Thank you."
   }
  ]
 },
 {
  "id": "builtin--kv_5eujgae",
  "builtin": true,
  "youtubeId": "-Kv_5EUjGaE",
  "title": "How Fossil Fuel Companies Keep Your Energy Costs High — Jon Powers (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 7,
    "end": 10,
    "text": "When I started in the clean-energy industry, the public loved us."
   },
   {
    "start": 10,
    "end": 16,
    "text": "Over 10 years ago, I cofounded a company, we build solar and storage projects across the country."
   },
   {
    "start": 16,
    "end": 24,
    "text": "And when we began, clean energy was very popular. But today, it's harder to build than ever before. Why?"
   },
   {
    "start": 24,
    "end": 33,
    "text": "Because the fossil-fuel industry has launched an all-out attack of disinformation, and they've taken that fight hyper-local, into communities."
   },
   {
    "start": 33,
    "end": 41,
    "text": "That hyper-local campaign is changing the hearts and minds of everyday Americans who no longer believe in the benefits of clean energy:"
   },
   {
    "start": 41,
    "end": 46,
    "text": "energy security, lower utility bills, more economic opportunity."
   },
   {
    "start": 46,
    "end": 54,
    "text": "So now when we go to build a project, we're being stopped by tactics like these lawn signs."
   },
   {
    "start": 54,
    "end": 62,
    "text": "So if we're going to get building again, we need to get in the fight. We need to get coordinated and we need to get hyper-local."
   },
   {
    "start": 62,
    "end": 67,
    "text": "To do that, we need a war room because this is combat, and I’ve been in combat before."
   },
   {
    "start": 67,
    "end": 73,
    "text": "I spent 15 months in Iraq as a captain in the US Army in the most hostile sector of Baghdad."
   },
   {
    "start": 73,
    "end": 81,
    "text": "I later on went to serve as the first special adviser on energy to the Army and then as President Obama's federal chief sustainability officer."
   },
   {
    "start": 81,
    "end": 87,
    "text": "If I learned anything from my time in the military it’s that if we’re going to win this battle, we need to fight smarter."
   },
   {
    "start": 87,
    "end": 94,
    "text": "We recently met with a town supervisor in upstate New York where we’re building a solar plant -- we're trying to build a solar project."
   },
   {
    "start": 94,
    "end": 105,
    "text": "He said, \"We don't build these here because it drives up our utility bills.\" Another town supervisor said, \"These will poison our water and kill our wildlife.\" We know none of this is true."
   },
   {
    "start": 105,
    "end": 110,
    "text": "And these town supervisors, they're not the enemy. They're just trying to protect their community."
   },
   {
    "start": 110,
    "end": 120,
    "text": "And their community's being bombarded with disinformation, online by anti-clean-energy influencers, pictures of battery storage systems on fire."
   },
   {
    "start": 120,
    "end": 128,
    "text": "You can literally go online and order an anti-solar lawn sign and have it delivered to your house, mostly funded by the fossil-fuel industry."
   },
   {
    "start": 128,
    "end": 130,
    "text": "So why are they doing this?"
   },
   {
    "start": 130,
    "end": 137,
    "text": "Because they understand the risk to their bottom line, and they're using every tactic they can to stop us."
   },
   {
    "start": 137,
    "end": 142,
    "text": "Clean energy employs three times as many Americans as the fossil-fuel industry."
   },
   {
    "start": 142,
    "end": 152,
    "text": "So why don't we have a stronger voice in Washington or in the hometowns where we live and work? Because fossil fuel's outspending us 27 to 1 politically."
   },
   {
    "start": 152,
    "end": 155,
    "text": "And that's just the money that's being tracked publicly."
   },
   {
    "start": 155,
    "end": 163,
    "text": "And when they're spending it hyper-locally, they're literally creating the boots on the ground to stop us from building projects, and it's working."
   },
   {
    "start": 163,
    "end": 170,
    "text": "One in four counties in the US now have some restrictions on solar or wind construction."
   },
   {
    "start": 170,
    "end": 179,
    "text": "And that hyper-local activity is spreading in Georgia and Illinois and many other states. And the next frontier is battery storage."
   },
   {
    "start": 179,
    "end": 185,
    "text": "So in my home state of New York, 120 towns have passed moratoriums or bans on energy storage."
   },
   {
    "start": 185,
    "end": 195,
    "text": "Let me take you into a recent town hall where a mother stood up, a mother of three, and she talked about the fact that she was concerned terrorists would attack the energy storage system."
   },
   {
    "start": 195,
    "end": 199,
    "text": "That's the level of disinformation that we're facing."
   },
   {
    "start": 199,
    "end": 204,
    "text": "And this is a time when data centers are driving up electricity costs and driving up demand."
   },
   {
    "start": 204,
    "end": 210,
    "text": "This is a time when we need to be building every type of supply of electricity we can."
   },
   {
    "start": 210,
    "end": 218,
    "text": "And the fastest, cheapest, cleanest way for us to do that is solar and storage. The economics are simple."
   },
   {
    "start": 218,
    "end": 227,
    "text": "More supply is going to bring down costs. And we have a great story to tell. Look at the growth of the solar industry over the last ten years."
   },
   {
    "start": 227,
    "end": 236,
    "text": "And last year alone, 70 percent of new electrons that came on the grid were from solar and storage. So here's the opportunity."
   },
   {
    "start": 236,
    "end": 242,
    "text": "When a town passes a moratorium, they're not saying they're anti-renewable. They're just pressing a pause button."
   },
   {
    "start": 242,
    "end": 247,
    "text": "They're trying to understand this new technology, they're trying to understand how to get it right."
   },
   {
    "start": 247,
    "end": 253,
    "text": "You usually have about 180 days, so a limited window where we, as the industry, need to lean in."
   },
   {
    "start": 253,
    "end": 261,
    "text": "So we need a coordinated, rapid response to get them the support they need to answer their questions. To do that, we need a war room."
   },
   {
    "start": 261,
    "end": 267,
    "text": "It brings together folks like developers, clean-energy advocates, pro-development environmental groups."
   },
   {
    "start": 267,
    "end": 277,
    "text": "In this war room, we detect, coordinate and deploy to get the right people into the fight. So I want to take you into Baghdad."
   },
   {
    "start": 277,
    "end": 287,
    "text": "We lived in Uday Hussein’s bombed-out palace on the Tigris River. Our war room was a dining room table. We had combat commanders, intel officers, logistics experts."
   },
   {
    "start": 287,
    "end": 291,
    "text": "We took incoming information or active activities."
   },
   {
    "start": 291,
    "end": 297,
    "text": "We then would coordinate a rapid response and a plan, and then we would deploy our soldiers into the fight."
   },
   {
    "start": 297,
    "end": 302,
    "text": "One morning, we received intel that someone from the infamous deck of cards was living in our community."
   },
   {
    "start": 302,
    "end": 310,
    "text": "So in the war room, we planned a strategy to cordon off his neighborhood, raid the house we thought he was in, and capture him."
   },
   {
    "start": 310,
    "end": 319,
    "text": "Funny enough, also in the war room, we learned his name later that afternoon, and it turns out he was coming over for lunch at the base that next day."
   },
   {
    "start": 319,
    "end": 325,
    "text": "So in the war room, we changed the plan and we were able to capture him without a shot being fired."
   },
   {
    "start": 325,
    "end": 332,
    "text": "I know this sounds like an extreme example, but it mirrors the current situation because we have a playbook for success if we can execute on that playbook."
   },
   {
    "start": 332,
    "end": 335,
    "text": "And we’re doing this right now in New York."
   },
   {
    "start": 335,
    "end": 342,
    "text": "We’ve launched something called the Energy Resilience Coalition, which is a war room funded by developers and philanthropy."
   },
   {
    "start": 342,
    "end": 353,
    "text": "And before the war room, if a developer who's on the front line meeting with a town supervisor learned that a moratorium might be coming, they wouldn't know what to do with that information."
   },
   {
    "start": 353,
    "end": 359,
    "text": "Now they can bring it to the war room. So one town, we learned, was very worried about fires in battery storage."
   },
   {
    "start": 359,
    "end": 364,
    "text": "So they usually, in this situation, turn to the town supervisor or the volunteer fire chief."
   },
   {
    "start": 364,
    "end": 373,
    "text": "We then need to get the right information to those folks to answer their questions. So we coordinate amongst the local organizations in New York."
   },
   {
    "start": 373,
    "end": 378,
    "text": "Many of them have tools to help address the situation, but none of them have them all."
   },
   {
    "start": 378,
    "end": 384,
    "text": "And then we deploy the right folks into those conversations, the right messengers, the right tactics."
   },
   {
    "start": 384,
    "end": 396,
    "text": "One organization has trained a fireman to go in and meet with a volunteer fire chief in his department, train them on this new technology, and then help them put together a fire response plan."
   },
   {
    "start": 396,
    "end": 401,
    "text": "This has worked so well, we're trying to raise funds right now to get several more trained firemen out there."
   },
   {
    "start": 401,
    "end": 410,
    "text": "Another organization has deep technical skills, and they help the town permitting team understand best practices that permit battery storage and get more built."
   },
   {
    "start": 410,
    "end": 412,
    "text": "But we also need to change the narrative."
   },
   {
    "start": 412,
    "end": 417,
    "text": "We need to create the political space for town leaders to make the right decisions."
   },
   {
    "start": 417,
    "end": 426,
    "text": "And we have to do that by empowering our champions and giving them the tools that they need to fight back. So this is a message I received from my mother-in-law."
   },
   {
    "start": 426,
    "end": 431,
    "text": "It's a Facebook post from the rural town that she lives in where they're trying to build a solar project."
   },
   {
    "start": 431,
    "end": 441,
    "text": "This echoes the anti-clean-energy influencers that say solar is anti-American, anti-human, anti-environment."
   },
   {
    "start": 441,
    "end": 445,
    "text": "We know none of that is true, but that's the conversation that's happening locally."
   },
   {
    "start": 445,
    "end": 453,
    "text": "So in the war room, we're developing messages to empower champions like her to fight back because we have an incredible story to tell."
   },
   {
    "start": 453,
    "end": 461,
    "text": "Over the last few years, America has gone from 14th in the world to third in terms of solar manufacturing for modules. Solar is made in America."
   },
   {
    "start": 461,
    "end": 471,
    "text": "Over 50 million homes are powered by solar energy, and we now have the right way to permit and build battery systems to make them safe."
   },
   {
    "start": 471,
    "end": 479,
    "text": "And not only is solar great to address climate change, it can be a really critical enhancement to an ecosystem when done correctly."
   },
   {
    "start": 479,
    "end": 484,
    "text": "So I want to sum it up with an example of a recent situation in upstate New York."
   },
   {
    "start": 484,
    "end": 491,
    "text": "We found out there was a rural community having a music festival, and this is a community that had a lot of anti-solar signs."
   },
   {
    "start": 491,
    "end": 497,
    "text": "So we found a farmer who had solar on his property, and I literally interviewed him on stage at this music festival."
   },
   {
    "start": 497,
    "end": 504,
    "text": "He talked about how solar is allowing him to keep his farm in the family for the next generation."
   },
   {
    "start": 504,
    "end": 513,
    "text": "Solar is literally powering 25 percent of the residents in his town, and they're growing crops under the panels"
   },
   {
    "start": 513,
    "end": 517,
    "text": "that they're selling locally, including things like pumpkins."
   },
   {
    "start": 517,
    "end": 526,
    "text": "People came up to us afterwards because he was the right messenger, and they trusted him, and they asked questions. And this fight we're seeing is happening all across the country."
   },
   {
    "start": 526,
    "end": 534,
    "text": "We're being asked to consider bringing the war room into places like Illinois and Massachusetts. Every state's different, different partners, different tactics."
   },
   {
    "start": 534,
    "end": 540,
    "text": "But the war-room model remains the same. We can coordinate to bring the right voices into the fight."
   },
   {
    "start": 540,
    "end": 548,
    "text": "We are in an incredibly decisive moment that will determine if the future involves clean, affordable energy."
   },
   {
    "start": 548,
    "end": 551,
    "text": "This fight will happen one town at a time."
   },
   {
    "start": 551,
    "end": 558,
    "text": "It's up to all of us to get in the fight, so I look forward to working with you to win back some hearts and minds. Thank you."
   }
  ]
 },
 {
  "id": "builtin-1ylg1feoqoq",
  "builtin": true,
  "youtubeId": "1YlG1FeOqoQ",
  "title": "How to Make Friends (and Keep Them) — Sheridan Voysey (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 0,
    "end": 6,
    "text": "Who could you call at 2am when everything has gone wrong?"
   },
   {
    "start": 6,
    "end": 16,
    "text": "Not 2pm, when everything's fine, 2am, when you're at your most vulnerable and they're at their most inconvenienced."
   },
   {
    "start": 16,
    "end": 21,
    "text": "In 2008, my wife and I found ourselves sitting in a drab seminar room."
   },
   {
    "start": 21,
    "end": 28,
    "text": "We were eight years into what would become a 10-year journey trying to start a family. And on this day, we gathered with others to find out about adoption."
   },
   {
    "start": 28,
    "end": 35,
    "text": "And seeing the hope in all of our eyes that an adopted child would fulfill the deepest longings of our soul to be parents,"
   },
   {
    "start": 35,
    "end": 45,
    "text": "which, of course, until this point in time had not happened, our facilitator got serious. She said, \"Yes, being an adoptive parent is going to be great."
   },
   {
    "start": 45,
    "end": 49,
    "text": "There's going to be great joy involved, but also it could be difficult."
   },
   {
    "start": 49,
    "end": 57,
    "text": "You're going to need a support group around you.\" And then she asked a question that burrowed under my skin and never left."
   },
   {
    "start": 57,
    "end": 64,
    "text": "She said, \"Who could you call at 2am when everything has gone wrong?\" And, you know, I found myself sitting there"
   },
   {
    "start": 64,
    "end": 72,
    "text": "with my pen hovering over the workbook because I couldn't think of whose name to write down. What about you?"
   },
   {
    "start": 72,
    "end": 78,
    "text": "Who's your 2am friend? You've seen the headlines."
   },
   {
    "start": 78,
    "end": 84,
    "text": "Call it a loneliness crisis or a friendship recession -- something is drastically wrong."
   },
   {
    "start": 84,
    "end": 91,
    "text": "Look around your workplace, your neighborhood, your train carriage. Every fourth person you see is regularly lonely."
   },
   {
    "start": 91,
    "end": 100,
    "text": "Now if that is you -- and there will be some of us here in the room -- do not worry, you're not alone for a start. The problem comes when we stay there."
   },
   {
    "start": 100,
    "end": 109,
    "text": "Decades of research now confirm what we intuitively know to be true -- that loneliness doesn’t just hurt us emotionally. It increases anxiety and depression."
   },
   {
    "start": 109,
    "end": 117,
    "text": "It drains us of meaning and happiness. It weakens our heart. It even shortens our lifespan. But here's the good news. Friendship reverses all of this."
   },
   {
    "start": 117,
    "end": 132,
    "text": "People with close friends are happier, healthier -- and they live longer. Friendship is a superpower. And the most overlooked relationship of our time."
   },
   {
    "start": 132,
    "end": 138,
    "text": "Decades of research tell us what we now know to be true. But here's the thing."
   },
   {
    "start": 138,
    "end": 147,
    "text": "When I was sitting in that seminar room that day, I didn't really take on the picture of somebody needing friends."
   },
   {
    "start": 147,
    "end": 155,
    "text": "I've spent years as a presenter. I don’t have any trouble talking to strangers. In general, I’ve got fairly high social confidence."
   },
   {
    "start": 155,
    "end": 159,
    "text": "I wasn't your typical picture of somebody who needs friends."
   },
   {
    "start": 159,
    "end": 168,
    "text": "But as I sat in the seminar room that day, I was facing three of the biggest barriers that adults face in their friendships today. First barrier, mobility."
   },
   {
    "start": 168,
    "end": 176,
    "text": "Hands up, how many of you are living in a town or city different from where you were born? Keep your hands up if you've moved two times since then."
   },
   {
    "start": 176,
    "end": 181,
    "text": "Three times, four times, five times. We could keep on going on. That was me."
   },
   {
    "start": 181,
    "end": 189,
    "text": "I'd recently moved cities, I had friends in other places, but I wasn't keeping in touch with them. Second barrier, busyness."
   },
   {
    "start": 189,
    "end": 191,
    "text": "Be honest with me."
   },
   {
    "start": 191,
    "end": 200,
    "text": "How many of you have had times in your life where you've been too busy to keep in touch with your friends? Thank you for your honesty. That, too, was me."
   },
   {
    "start": 200,
    "end": 208,
    "text": "But did you know that it takes 50 hours of meaningful contact to move a relationship from an acquaintance to a casual friend, let alone a good friend or a 2am friend?"
   },
   {
    "start": 208,
    "end": 216,
    "text": "Fifty hours. Simply put, I wasn't putting the hours in. And thirdly, there's neglect."
   },
   {
    "start": 216,
    "end": 226,
    "text": "Because for decades now, our culture has pushed friendship off into the shadows while we've shone the spotlight on its prettiest sibling: romance."
   },
   {
    "start": 226,
    "end": 232,
    "text": "(Laughter) If there's anybody who doesn't believe me, all you have to do is take out your Spotify playlists."
   },
   {
    "start": 232,
    "end": 240,
    "text": "When you get home this afternoon, I ask you, I challenge you to find one song in your playlist, one song about friendship."
   },
   {
    "start": 240,
    "end": 252,
    "text": "And I'm not just talking about that cutesy song from \"Toy Story.\" (Laughter) If you find that one song about friendship, you will find that it is a mere drop in an ocean of love songs."
   },
   {
    "start": 252,
    "end": 261,
    "text": "Everybody knows the date of Valentine's Day. How many of you know the date of International Friendship Day? Our schools have sex ed, but little friendship ed."
   },
   {
    "start": 261,
    "end": 267,
    "text": "We have books and apps and courses and whole organizations to help us date and marry and raise kids."
   },
   {
    "start": 267,
    "end": 279,
    "text": "And I'm grateful for all of those resources, but up until recently, we have had next to nothing to help adults form and maintain deep, good-quality, wonderful, life-giving friendships."
   },
   {
    "start": 279,
    "end": 287,
    "text": "And because of this neglect, we don't even know what a friend is anymore. Are my workmates my friends?"
   },
   {
    "start": 287,
    "end": 294,
    "text": "Is the person I help through my local charity a friend? Is it your barista who knows your order better than your spouse does?"
   },
   {
    "start": 294,
    "end": 305,
    "text": "(Laughter) Is it your hairdresser who knows all of your family dramas and even a few you didn't even realize you had?"
   },
   {
    "start": 305,
    "end": 313,
    "text": "Comedians have tried to step into the breach and kind of provide us with a definition of friendship. Jim Hayes said, “A friend is someone who helps you move house."
   },
   {
    "start": 313,
    "end": 321,
    "text": "A best friend is someone who helps you move a body.\" (Laughter) Or, to paraphrase Groucho Marx,"
   },
   {
    "start": 321,
    "end": 329,
    "text": "“A friend is someone who visits you in jail, a good friend is someone who bails you out, and a best friend is someone who turns to you in the cell and says, ‘That was fun!’”"
   },
   {
    "start": 329,
    "end": 336,
    "text": "(Laughter) At Friendship Lab, the organization that I lead,"
   },
   {
    "start": 336,
    "end": 344,
    "text": "we define a friend as someone you can talk to, depend on, grow with and enjoy. And all four elements are important."
   },
   {
    "start": 344,
    "end": 348,
    "text": "Talk to about the little things and the large."
   },
   {
    "start": 348,
    "end": 358,
    "text": "From football scores and holiday plans to our deepest hopes and fears. Depend on. They're the 2am friends we can call when everything has gone wrong."
   },
   {
    "start": 358,
    "end": 359,
    "text": "Grow with."
   },
   {
    "start": 359,
    "end": 365,
    "text": "Friends help us rise to meet life’s challenges, become the people we're supposed to be. And enjoy."
   },
   {
    "start": 365,
    "end": 376,
    "text": "There is little friendship without enjoyment, whether that's just because we laugh together or you play a great game of squash, or perhaps because you, like me, enjoy moody European films with subtitles."
   },
   {
    "start": 376,
    "end": 381,
    "text": "(Laughter) You know, the kind where everybody dies in the end, but they die so meaningfully."
   },
   {
    "start": 381,
    "end": 386,
    "text": "(Laughter) Pursuing this kind of friendship does more than just quell our loneliness."
   },
   {
    "start": 386,
    "end": 394,
    "text": "According to Oxford University's resident expert in this, Robin Dunbar, friendship is not just a factor. No, no, no."
   },
   {
    "start": 394,
    "end": 403,
    "text": "Friendship is the factor influencing our health, well-being and happiness. We need to change the story on this one. We need to build a world of 2am friends."
   },
   {
    "start": 403,
    "end": 413,
    "text": "Instead of a friendship recession, we need a friendship revolution. Want to start one together?"
   },
   {
    "start": 413,
    "end": 421,
    "text": "A revolution requires a manifesto, and a manifesto requires commitments. Here are three."
   },
   {
    "start": 421,
    "end": 426,
    "text": "The revolution will begin when we treat friendship as a vocation."
   },
   {
    "start": 426,
    "end": 435,
    "text": "What if you and I were to treat being a friend as just as important as being a parent, a poet, or a professional?"
   },
   {
    "start": 435,
    "end": 443,
    "text": "Because it is. Being a friend is a sacred calling. Having a friend is a sacred trust."
   },
   {
    "start": 443,
    "end": 454,
    "text": "And just as we read books to become better parents and we practice to become better poets, and we take courses to progress our professions, treating friendship as a vocation means getting skilled."
   },
   {
    "start": 454,
    "end": 464,
    "text": "People, it is time that we rediscovered, maybe even discovered for the very first time, the forgotten, the unspoken rules of friendship."
   },
   {
    "start": 464,
    "end": 469,
    "text": "The revolution will begin when we put friends before screens."
   },
   {
    "start": 469,
    "end": 478,
    "text": "One of the romances that continually puts friendship into the shadows is the romance we have with our devices."
   },
   {
    "start": 478,
    "end": 484,
    "text": "Hour upon hour we gaze lovingly into its eyes, (Laughter) caressing, caressing, caressing."
   },
   {
    "start": 484,
    "end": 492,
    "text": "(Laughter) Yes, we're all busy, but when the average person spends five hours a day"
   },
   {
    "start": 492,
    "end": 500,
    "text": "watching streaming video alone, that's the ONS figures, five hours a day, the problem is not so much time. It's priority."
   },
   {
    "start": 500,
    "end": 507,
    "text": "A check-in text to your friend will take you 10 seconds. A catch-up call will take you about 10 minutes."
   },
   {
    "start": 507,
    "end": 510,
    "text": "A meet-up will take just one hour out of your week."
   },
   {
    "start": 510,
    "end": 515,
    "text": "Do that, and you’ll still have time to watch people renovate homes you'll never afford."
   },
   {
    "start": 515,
    "end": 518,
    "text": "(Laughter) Or get voted off an island."
   },
   {
    "start": 518,
    "end": 526,
    "text": "(Laughter) We need to return our gaze to where it's most important, to where it's most valued, where it's most needed."
   },
   {
    "start": 526,
    "end": 535,
    "text": "Putting people before pixels and friends before screens. And the revolution will begin when we embrace the risk of mutuality."
   },
   {
    "start": 535,
    "end": 547,
    "text": "If you are always the giver, that is not friendship. That is charity. And if you are always the receiver, that is not friendship."
   },
   {
    "start": 547,
    "end": 554,
    "text": "That's dependence. Friendship is a dance of giving and taking,"
   },
   {
    "start": 554,
    "end": 557,
    "text": "seeing and being seen, hearing and being heard, knowing and being known."
   },
   {
    "start": 557,
    "end": 565,
    "text": "And funnily enough, it's this mutuality that actually makes it risky. It can be easy always being the giver."
   },
   {
    "start": 565,
    "end": 570,
    "text": "It saves you from being vulnerable about your own needs. And it's sure easy always being the receiver."
   },
   {
    "start": 570,
    "end": 578,
    "text": "When everybody kind of surrounds you and focuses on you and listens to you and does what you want to do. It saves us from the sacrifices that friendship requires."
   },
   {
    "start": 578,
    "end": 589,
    "text": "Cooking meals when they're sick, giving up weekends when they need to leave, move house, giving up sleep when they call at 2am."
   },
   {
    "start": 589,
    "end": 601,
    "text": "But there is no friendship without this mutual vulnerability and sacrifice. And when we taste it for real, it can bring a tear to our eyes."
   },
   {
    "start": 601,
    "end": 609,
    "text": "In 2018, my father was diagnosed with cancer. To complicate matters, he was also my mother's carer."
   },
   {
    "start": 609,
    "end": 617,
    "text": "And they lived in Australia, so there were a few stressful days as we tried to work out what to do."
   },
   {
    "start": 617,
    "end": 625,
    "text": "That’s when a man from Dad’s church stepped into our lives. His name was Helmut. He didn't know us, we didn't know him."
   },
   {
    "start": 625,
    "end": 633,
    "text": "But he'd heard about our situation and he wanted to help. Two days later, he appears on the front doorstep with a notepad. He comes in, he sits down."
   },
   {
    "start": 633,
    "end": 636,
    "text": "He starts making his way through a list that he's made up."
   },
   {
    "start": 636,
    "end": 644,
    "text": "He says, \"OK, when the chemotherapy starts, you're going to need somebody to deliver meals to you. I'll arrange a cooking roster."
   },
   {
    "start": 644,
    "end": 649,
    "text": "Lawns. Who does your lawns? Nobody does your lawns? OK, I'll organize that as well."
   },
   {
    "start": 649,
    "end": 655,
    "text": "Bins. What day do your bins go out?\" Down the list he went, sorting everything."
   },
   {
    "start": 655,
    "end": 659,
    "text": "For two years, Helmut drove my dad to chemotherapy every Tuesday and Thursday."
   },
   {
    "start": 659,
    "end": 668,
    "text": "For two years, the fridge was full of meals, the lawns were mown, the bins went out on time. It felt like we'd been visited by an angel."
   },
   {
    "start": 668,
    "end": 674,
    "text": "But as beautiful as that was, what Helmut and my parents had in that moment wasn't yet friendship."
   },
   {
    "start": 674,
    "end": 686,
    "text": "Instead, it was beautiful, sacrificial, life-changing charity. Let's all be like Helmut."
   },
   {
    "start": 686,
    "end": 690,
    "text": "But as time went on, something shifted."
   },
   {
    "start": 690,
    "end": 699,
    "text": "As those Tuesdays and Thursdays racked up, Helmut found that in my parents, he had somebody that he could talk to about the little things and the large"
   },
   {
    "start": 699,
    "end": 706,
    "text": "and depend on to work through his own problems and to grow with as they encouraged each other, and to enjoy."
   },
   {
    "start": 706,
    "end": 717,
    "text": "In fact, Tuesdays and Thursdays became his favorite days of the week. My father's battle with cancer ended in September 2021."
   },
   {
    "start": 717,
    "end": 722,
    "text": "Helmut was there, carrying the coffin."
   },
   {
    "start": 722,
    "end": 734,
    "text": "Not all relationships of charity can or indeed should become friendship, but this one did. Equal, mutual and fulfilling."
   },
   {
    "start": 734,
    "end": 742,
    "text": "Friendship gives us the change we need in times of stagnation and the continuity we need in times of crisis."
   },
   {
    "start": 742,
    "end": 750,
    "text": "I dream of the day when songs about friendship populate our playlists, and when International Friendship Day is celebrated as much as Valentine's Day."
   },
   {
    "start": 750,
    "end": 762,
    "text": "(Laughter) That day will come when we treat friendship as a vocation, when we put friends before screens and when we embrace the risk of mutuality."
   },
   {
    "start": 762,
    "end": 771,
    "text": "This is how we'll change the story. This is how we'll build a world of 2am friends. This, my friends, is where the revolution begins."
   },
   {
    "start": 771,
    "end": 774,
    "text": "Let's go. Thank you."
   }
  ]
 },
 {
  "id": "builtin-cthwser_l-8",
  "builtin": true,
  "youtubeId": "cTHwSER_l-8",
  "title": "How to Stop Homelessness Before It Starts — Jen Loving (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 4,
    "end": 13,
    "text": "About 20 years ago, I was working the front desk of the largest homeless shelter in Silicon Valley. And that's when Tanya walked in."
   },
   {
    "start": 13,
    "end": 22,
    "text": "She looked exhausted, the kind of weary that comes from having no place to go and no idea what to do."
   },
   {
    "start": 22,
    "end": 33,
    "text": "She was clutching a satchel tightly to her chest like it was all she had left. And then all of a sudden, the satchel started to cry."
   },
   {
    "start": 33,
    "end": 42,
    "text": "Inside was her newborn baby. She shared that she had been assaulted, which led to her pregnancy."
   },
   {
    "start": 42,
    "end": 47,
    "text": "Prior to that, she’d been working a minimum-wage job and renting a room in San Jose."
   },
   {
    "start": 47,
    "end": 56,
    "text": "But when complications from her pregnancy arose, she had to stop working. So she lost her job and then her home."
   },
   {
    "start": 56,
    "end": 67,
    "text": "So when she was discharged from the hospital, she had no place to go, no home to go back to, no savings, no family to call."
   },
   {
    "start": 67,
    "end": 72,
    "text": "She was discharged from the hospital with a list of shelters and a bus token."
   },
   {
    "start": 72,
    "end": 77,
    "text": "So Tanya did what too many people in our community do when they're in crisis."
   },
   {
    "start": 77,
    "end": 87,
    "text": "She rode Hotel 22, our only 24-hour bus line that doubles as a moving homeless shelter for those with nowhere else to go."
   },
   {
    "start": 87,
    "end": 98,
    "text": "And she rode that bus for two days with her baby in her arms. Tanya's story is heartbreaking, but what's worse is it's not rare."
   },
   {
    "start": 98,
    "end": 106,
    "text": "It's not exceptional. This kind of thing happens in America every single day."
   },
   {
    "start": 106,
    "end": 112,
    "text": "In 2024, homelessness in America reached the highest levels ever recorded."
   },
   {
    "start": 112,
    "end": 123,
    "text": "There were over 771,000 people without homes in our country, and that was an 18 percent increase in just one year."
   },
   {
    "start": 123,
    "end": 138,
    "text": "And for every one person on the streets, there are thousands more on the edge, living paycheck to paycheck, one unexpected bill or crisis away from losing it all."
   },
   {
    "start": 138,
    "end": 148,
    "text": "We've been conditioned to believe that homelessness isn't solvable, that it's too complex, that it's too expensive."
   },
   {
    "start": 148,
    "end": 154,
    "text": "But the truth is, it's a lot easier to solve than you may think."
   },
   {
    "start": 154,
    "end": 160,
    "text": "Prevention is the key to having less people on our streets over time."
   },
   {
    "start": 160,
    "end": 170,
    "text": "(Applause) In almost every other area of public policy, we understand the value of prevention."
   },
   {
    "start": 170,
    "end": 178,
    "text": "We screen for cancer early because it saves lives and money. We reinforce bridges before the hurricanes hit."
   },
   {
    "start": 178,
    "end": 185,
    "text": "And every single day, every single one of us puts our seat belts on when we get in the car, just in case we're in an accident."
   },
   {
    "start": 185,
    "end": 194,
    "text": "But when it comes to housing insecurity, we like to do the opposite. We prefer to wait until the crisis has already happened."
   },
   {
    "start": 194,
    "end": 200,
    "text": "But just like diseases and natural disasters have warning signs, homelessness does too:"
   },
   {
    "start": 200,
    "end": 208,
    "text": "a missed job, a death in the family, a medical emergency -- just to name a few."
   },
   {
    "start": 208,
    "end": 215,
    "text": "And because these patterns are predictable, it means we can and must intervene sooner."
   },
   {
    "start": 215,
    "end": 225,
    "text": "Because homelessness doesn't have to be inevitable. And if we continue to act like it is, we will never solve it."
   },
   {
    "start": 225,
    "end": 231,
    "text": "In 2017, in Silicon Valley, one of the highest-cost-of-living regions in the world,"
   },
   {
    "start": 231,
    "end": 239,
    "text": "my organization, Destination: Home, alongside a core set of partners, launched a homelessness prevention system."
   },
   {
    "start": 239,
    "end": 245,
    "text": "Since that time, we've helped over 44,000 people remain in their homes."
   },
   {
    "start": 245,
    "end": 254,
    "text": "(Cheers and Applause) Not with complicated programs and endless steps,"
   },
   {
    "start": 254,
    "end": 260,
    "text": "but with fast, targeted, flexible support -- right when it's needed the most."
   },
   {
    "start": 260,
    "end": 269,
    "text": "You see, we stopped waiting for someone to show up at a shelter, and we created a new option, a system to pull people back from the brink."
   },
   {
    "start": 269,
    "end": 279,
    "text": "Let me explain how it works. Take Rose, a single mom who, due to an unexpected layoff, has been unable to pay her rent."
   },
   {
    "start": 279,
    "end": 287,
    "text": "So now she owes back rent, and she’s facing eviction. So we meet with her and we complete a vulnerability assessment."
   },
   {
    "start": 287,
    "end": 289,
    "text": "We're not just looking at her finances."
   },
   {
    "start": 289,
    "end": 293,
    "text": "We're looking at any other conditions that are contributing to her housing insecurity."
   },
   {
    "start": 293,
    "end": 304,
    "text": "And through this assessment, we learn that Rose is at severe risk of homelessness, but also likely to be able to stay housed with just a little bit of support."
   },
   {
    "start": 304,
    "end": 311,
    "text": "So then we act fast: getting Rose what she needs in as short of a time frame as possible."
   },
   {
    "start": 311,
    "end": 319,
    "text": "In her case, that meant paying off her back rent, working with her landlord and helping her avoid the eviction."
   },
   {
    "start": 319,
    "end": 328,
    "text": "And with that little bit of help, Rose and her son were able to stay stably housed. And she's not alone in figuring this out."
   },
   {
    "start": 328,
    "end": 336,
    "text": "She gets a caseworker, someone who sticks with her, helping her navigate her new job, her new benefits, her new childcare."
   },
   {
    "start": 336,
    "end": 339,
    "text": "We're not just a check. We're a partner in rebuilding."
   },
   {
    "start": 339,
    "end": 346,
    "text": "(Applause) And this isn't just anecdotal."
   },
   {
    "start": 346,
    "end": 352,
    "text": "It's been rigorously evaluated. The University of Notre Dame's research is clear."
   },
   {
    "start": 352,
    "end": 360,
    "text": "Not only is our approach statistically significant at keeping people housed in both the short and longer term,"
   },
   {
    "start": 360,
    "end": 367,
    "text": "but for every dollar we invested in prevention, we saved the public $2.47."
   },
   {
    "start": 367,
    "end": 376,
    "text": "(Applause) But the most important number? One."
   },
   {
    "start": 376,
    "end": 383,
    "text": "One mom, one child, one family who didn't have to fall through the cracks."
   },
   {
    "start": 383,
    "end": 393,
    "text": "And that's what this is really about. Not abstract statistics, but real people with real lives and real futures."
   },
   {
    "start": 393,
    "end": 396,
    "text": "Through this work, families will remain in their homes."
   },
   {
    "start": 396,
    "end": 404,
    "text": "Their children will be able to remain in school, and public costs drop dramatically because shelter stays,"
   },
   {
    "start": 404,
    "end": 411,
    "text": "emergency-room visits and arresting people simply for being poor are far more expensive."
   },
   {
    "start": 411,
    "end": 421,
    "text": "(Applause) My family has been running a homeless shelter out of a church since I was a child."
   },
   {
    "start": 421,
    "end": 435,
    "text": "That means I have witnessed a lot of suffering, and I have done this work professionally ever since, in every type of setting you can imagine -- shelters, streets, camps, housing programs."
   },
   {
    "start": 435,
    "end": 440,
    "text": "And prevention has always been the missing piece."
   },
   {
    "start": 440,
    "end": 451,
    "text": "So that's why, with generous support from the Audacious community, we've launched Right at Home, a national movement to stop homelessness before it starts."
   },
   {
    "start": 451,
    "end": 462,
    "text": "(Applause) We're doing this because we believe in the value of creating a system"
   },
   {
    "start": 462,
    "end": 470,
    "text": "that actually works for people before they are in the worst moments of their lives."
   },
   {
    "start": 470,
    "end": 485,
    "text": "So now we're replicating our model across 10 diverse communities: rural, urban and tribal -- all across America -- to prove that preventing homelessness is possible everywhere."
   },
   {
    "start": 485,
    "end": 491,
    "text": "Imagine if you didn't know where you were going to sleep tonight."
   },
   {
    "start": 491,
    "end": 503,
    "text": "How productive would you be able to be today, when in just a few hours, you know you'll be putting your children to sleep in the back of your car?"
   },
   {
    "start": 503,
    "end": 512,
    "text": "How much work would you get done if you didn't know how your family was going to survive the night?"
   },
   {
    "start": 512,
    "end": 520,
    "text": "The single most obvious answer to our homelessness crisis is to stop it from ever happening in the first place."
   },
   {
    "start": 520,
    "end": 532,
    "text": "(Applause) Together, we can stop homelessness before it starts."
   },
   {
    "start": 532,
    "end": 537,
    "text": "And together, we can keep people right at home. Thank you."
   }
  ]
 },
 {
  "id": "builtin-f5rqyhd2cbq",
  "builtin": true,
  "youtubeId": "f5RqYHd2cBQ",
  "title": "How Would You Design Your Dream City? — James Rojas (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 3,
    "end": 7,
    "text": "Today we're going to learn about how to build your ideal city through play."
   },
   {
    "start": 7,
    "end": 14,
    "text": "I wanted a dollhouse growing up, but in those days, boys didn't play with dolls. And my parents couldn't afford to buy me building blocks."
   },
   {
    "start": 14,
    "end": 21,
    "text": "So I started collecting small popsicle sticks, and my grandmother gave me a shoebox, and I built my first mini house."
   },
   {
    "start": 21,
    "end": 29,
    "text": "I was so motivated by it that I kept on building streets, neighborhoods and eventually cities. So that led me to a career in city planning."
   },
   {
    "start": 29,
    "end": 34,
    "text": "But over the years, as a city planner, I realized that we take our work way too seriously."
   },
   {
    "start": 34,
    "end": 42,
    "text": "We use the city as a deadline, as a measurement, as data, or a problem to be solved by a really fancy presentation."
   },
   {
    "start": 42,
    "end": 50,
    "text": "We use words people don't understand, maps people can't read, you know, numbers that confuse people and surveys that people don't fill out."
   },
   {
    "start": 50,
    "end": 56,
    "text": "And community meetings are dreaded both by the planner that has to facilitate them and the public who has to attend them."
   },
   {
    "start": 56,
    "end": 66,
    "text": "It's either an empty room where nobody cares about the issue, or it's a combat zone where a few aggressive people with very strong opinions will dominate the conversation and everybody else stays silent."
   },
   {
    "start": 66,
    "end": 71,
    "text": "But like most people, I hate public speaking. And myself, I communicate better with my hands."
   },
   {
    "start": 71,
    "end": 79,
    "text": "And for a lot of community members, the city is a place of memories and sensory experiences."
   },
   {
    "start": 79,
    "end": 83,
    "text": "Planners have very few tools to capture these kinds of intangible qualities."
   },
   {
    "start": 83,
    "end": 90,
    "text": "So for planners, we get the land use right, but the feeling wrong. We can design streets for cars, but not for humans."
   },
   {
    "start": 90,
    "end": 98,
    "text": "And we know what it's like to walk down the street like this. So I thought, what if we designed cities like we did as children through play? Or at least how I did."
   },
   {
    "start": 98,
    "end": 107,
    "text": "Because as children, our brain's command center, or prefrontal cortex, is not fully developed. So we use our senses and imagination to explore the world."
   },
   {
    "start": 107,
    "end": 112,
    "text": "And we played and we shared without any kind of agenda."
   },
   {
    "start": 112,
    "end": 118,
    "text": "So I went back to my childhood and developed a play set where people use objects to build their urban planning solutions."
   },
   {
    "start": 118,
    "end": 124,
    "text": "I introduced this approach to planners at that time, and a lot of them were hesitant because it wasn't based on a measurement or data."
   },
   {
    "start": 124,
    "end": 131,
    "text": "And plus they were worried that people would build things that the city can't deliver on, such as a launching pad to the moon."
   },
   {
    "start": 131,
    "end": 134,
    "text": "But instead of embedding this idea, I took a different path."
   },
   {
    "start": 134,
    "end": 139,
    "text": "With friends, I opened up an art gallery where I could put my method into practice."
   },
   {
    "start": 139,
    "end": 147,
    "text": "I would lay out thousands of small recycled objects on a table and have people just build their ideal city from them. And it was a hit."
   },
   {
    "start": 147,
    "end": 155,
    "text": "People were creative and they were social, and they would stay for five minutes or a few hours. I saw a side people that I would not see at community meetings."
   },
   {
    "start": 155,
    "end": 163,
    "text": "So after facilitating hundreds of hands-on art installations, I cowrote a book to understand why this process worked."
   },
   {
    "start": 163,
    "end": 171,
    "text": "And how many of you here are under the age of 26? Raise your hands. Well, your brains aren't fully formed yet."
   },
   {
    "start": 171,
    "end": 179,
    "text": "(Laughter) So you have capacity to think big and think creatively. After 26, your prefrontal cortex is formed."
   },
   {
    "start": 179,
    "end": 183,
    "text": "And now you worry more about survival."
   },
   {
    "start": 183,
    "end": 187,
    "text": "So people would think more about parking than their imagination."
   },
   {
    "start": 187,
    "end": 193,
    "text": "So through play, we could figure out survival mode and think about the city with imagination and creativity."
   },
   {
    "start": 193,
    "end": 196,
    "text": "So eventually city planners took notice and embraced my method."
   },
   {
    "start": 196,
    "end": 202,
    "text": "My city workshops or play dates are accessible to people of all ages, backgrounds and languages."
   },
   {
    "start": 202,
    "end": 209,
    "text": "They go with a very simple prompt: build your favorite childhood memory in five minutes using objects. Don't talk about it, build it."
   },
   {
    "start": 209,
    "end": 215,
    "text": "Because once you build that memory again, it becomes real and it inspires you to build cities of the future."
   },
   {
    "start": 215,
    "end": 223,
    "text": "As people sort through the objects they let go of analytical thinking and enter a creative flow state. It's like art therapy. They start thinking differently."
   },
   {
    "start": 223,
    "end": 228,
    "text": "The colors and the shapes of the objects remind people of activities and places that they love."
   },
   {
    "start": 228,
    "end": 238,
    "text": "For example, hair rollers will remind African American women of the importance of doing hair with their elders, while an orange maple leaf will remind people from New England about fall."
   },
   {
    "start": 238,
    "end": 241,
    "text": "Everybody builds and everybody shares their memory."
   },
   {
    "start": 241,
    "end": 249,
    "text": "And these stories vary, from attending summer camp, creating make-believe games, you know, hanging out with friends, or learning how to ride a bike."
   },
   {
    "start": 249,
    "end": 255,
    "text": "After they shared a story, I ask, “What do some of these memories have in common?” Most of them are social with family and friends."
   },
   {
    "start": 255,
    "end": 263,
    "text": "They are also multisensory and often take place outdoors in nature. Children are physically active. They never build passive activities like watching TV or screen time."
   },
   {
    "start": 263,
    "end": 268,
    "text": "And no one builds ownership or wealth and having a lot of toys."
   },
   {
    "start": 268,
    "end": 271,
    "text": "And most importantly, no one ever builds getting to school on time."
   },
   {
    "start": 271,
    "end": 281,
    "text": "(Laughter) So people then realized at that moment that across age income, race and geography they have more in common than they thought."
   },
   {
    "start": 281,
    "end": 289,
    "text": "So suddenly the room transforms from a place of individual opinions into one of listening, empathy and shared values."
   },
   {
    "start": 289,
    "end": 298,
    "text": "So before we start to plan or lay out the brick and mortar, we have to begin our meetings with these feelings of belonging."
   },
   {
    "start": 298,
    "end": 300,
    "text": "So now people are ready to play and plan."
   },
   {
    "start": 300,
    "end": 310,
    "text": "So we ask people to work in teams to create their ideal communities in 10 minutes using the same objects or more because they can collaborate, negotiate and compromise."
   },
   {
    "start": 310,
    "end": 317,
    "text": "So their ideas begin to intersect with each other as they place objects on the table, and they move them around on their imagined landscapes."
   },
   {
    "start": 317,
    "end": 325,
    "text": "Individual ideas become collective with the help of others, and new possibilities emerge. And this would be difficult to do through words, languages or maps."
   },
   {
    "start": 325,
    "end": 335,
    "text": "So once time is up, all the teams share their values, share their visions, and from the hundreds of visions I witnessed over the years, no matter who they are, people want the same kind of city."
   },
   {
    "start": 335,
    "end": 338,
    "text": "They want a city of relationships with nature and other people."
   },
   {
    "start": 338,
    "end": 345,
    "text": "So to illustrate this, the teams build walkable and bikeable communities that are focused on family and friends."
   },
   {
    "start": 345,
    "end": 351,
    "text": "They build public spaces, plazas and public transportation and gardens that dominate the city centers, not skyscrapers."
   },
   {
    "start": 351,
    "end": 359,
    "text": "And like the childhood memories, they are multisensory places filled with parks, nature, trees, water and a range of physical activities."
   },
   {
    "start": 359,
    "end": 361,
    "text": "They turn freeways into gardens."
   },
   {
    "start": 361,
    "end": 367,
    "text": "The teams don't build transactional cities with office parks, freeways, parking lots."
   },
   {
    "start": 367,
    "end": 376,
    "text": "No one builds a giant house in the suburbs and the commute to work and no build gated communities or jails, because they're planning from joy."
   },
   {
    "start": 376,
    "end": 384,
    "text": "That makes a big difference. So here are two of my favorite projects. Camino Verde and Casa de Las Ideas in Tijuana, Mexico."
   },
   {
    "start": 384,
    "end": 392,
    "text": "most informal settlements in Tijuana, The Camino Verde was built very quickly and it lacked basic infrastructure and especially public spaces."
   },
   {
    "start": 392,
    "end": 401,
    "text": "So I was invited to facilitate a grassroots community meeting to design a community center down there. It was a big success. We gave the city 10 pages of notes -- ideas from the community."
   },
   {
    "start": 401,
    "end": 407,
    "text": "Camino Verde got a community center, but they also got Casa de Las Ideas, which translates to House of Ideas."
   },
   {
    "start": 407,
    "end": 417,
    "text": "It's an integrated public space or a library where people can read and give talks. The second project is the 50th Street light rail station in Phoenix, Arizona."
   },
   {
    "start": 417,
    "end": 424,
    "text": "In 2008, the city of Phoenix helped fund the Ability360 center, which is a state-of-the-art recreation center and community center."
   },
   {
    "start": 424,
    "end": 433,
    "text": "And it's used daily by hundreds of people with disabilities. But across the street is a light rail station. At that time, the closest stations were a mile apart in either direction."
   },
   {
    "start": 433,
    "end": 438,
    "text": "And under the hot Phoenix sun, a mile walk for persons with disabilities can be life-threatening."
   },
   {
    "start": 438,
    "end": 445,
    "text": "So we did a workshop where I had individuals build their ideal station based on their disability -- what worked for them."
   },
   {
    "start": 445,
    "end": 452,
    "text": "So after they did that, they worked in teams and merged their ideas to create their ultimate rail station designs."
   },
   {
    "start": 452,
    "end": 460,
    "text": "So these solutions they created kind of helped solve their mobility challenges. So they became the advocates for this potential infill station."
   },
   {
    "start": 460,
    "end": 472,
    "text": "So for many years they made phone calls, wrote letters, sent emails to the mayor and the councilperson until 2019, when they finally got a station built, which gives them a lot more independence to get to the center."
   },
   {
    "start": 472,
    "end": 482,
    "text": "Plus, they saw their designs in the stations: painted crosswalks, low grade, low sidewalks, artwork, twinkly shade and landscape buffers to protect them from the street."
   },
   {
    "start": 482,
    "end": 484,
    "text": "So through play, city planning becomes human again."
   },
   {
    "start": 484,
    "end": 492,
    "text": "People don’t just describe it -- they show it, they feel it, and they own it. And in that moment, something shifts."
   },
   {
    "start": 492,
    "end": 499,
    "text": "They stop being passive participants and they start being active designers, the visionaries of their own communities."
   },
   {
    "start": 499,
    "end": 506,
    "text": "And this gives planners and the public a new way of shaping cities, not just repeating what we already have, but imagining something better."
   },
   {
    "start": 506,
    "end": 512,
    "text": "And sometimes the most powerful tool we have to do this is to play. Thank you."
   }
  ]
 },
 {
  "id": "builtin-j11fpnke5my",
  "builtin": true,
  "youtubeId": "j11fPNKe5mY",
  "title": "Inside the “Play Labs” Helping Refugee Kids Heal — Erum Mariam (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 4,
    "end": 14,
    "text": "In August 2017, the genocide in Myanmar had exploded overnight. The military were killing Rohingya people, setting their villages on fire."
   },
   {
    "start": 14,
    "end": 18,
    "text": "This was part of the ethnic cleansing of the Rohingya people."
   },
   {
    "start": 18,
    "end": 26,
    "text": "The women and men who had escaped were now flooding across the border, carrying infants and young children on their backs."
   },
   {
    "start": 26,
    "end": 34,
    "text": "Within four months, over 850,000 people crammed into refugee camps in Bangladesh, in a town called Cox's Bazar."
   },
   {
    "start": 34,
    "end": 46,
    "text": "I am Bangladeshi, and I live in Dhaka. I have spent my career working to make sure children have access to play when everything else in their lives has been in chaos."
   },
   {
    "start": 46,
    "end": 52,
    "text": "I have worked with children for over three decades now through BRAC, the world's largest NGO."
   },
   {
    "start": 52,
    "end": 59,
    "text": "While the Rohingya refugees were arriving by the thousands in Bangladesh, I got an urgent call from my BRAC colleague."
   },
   {
    "start": 59,
    "end": 67,
    "text": "He told me I had to go visit the refugee camps in Cox's Bazar and see how the children were doing."
   },
   {
    "start": 67,
    "end": 74,
    "text": "I thought about how much those kids had been through. They saw things that no child should ever see."
   },
   {
    "start": 74,
    "end": 78,
    "text": "I wondered how would they ever recover."
   },
   {
    "start": 78,
    "end": 85,
    "text": "I believed play might help them reconnect with what they lost: their culture and their sense of home."
   },
   {
    "start": 85,
    "end": 95,
    "text": "I believed play might heal them. And what we discovered over time was that it was not just any kind of play that would help them heal."
   },
   {
    "start": 95,
    "end": 107,
    "text": "It was specifically play from their own Rohingya culture that helped them feel pride, gain confidence and experience joy after being violently forced to leave behind their home."
   },
   {
    "start": 107,
    "end": 115,
    "text": "So I'll go back to the beginning. After that phone call in 2017, I traveled to the camps in Cox's Bazar."
   },
   {
    "start": 115,
    "end": 122,
    "text": "Aid workers had set up safe spaces for the children. I found children drawing guns in their art."
   },
   {
    "start": 122,
    "end": 131,
    "text": "That was not unusual, but I saw something that surprised me. Someone had donated Scrabble sets and Uno cards for the children."
   },
   {
    "start": 131,
    "end": 139,
    "text": "It was a generous gesture, but the children had never seen these games before. They didn’t know the rules. They didn’t speak the language."
   },
   {
    "start": 139,
    "end": 142,
    "text": "Even the adult facilitators didn't know how to play."
   },
   {
    "start": 142,
    "end": 152,
    "text": "They were arranging the Scrabble tiles into patterns because that's what made sense to them. Standing there, I thought, there's got to be a better way."
   },
   {
    "start": 152,
    "end": 161,
    "text": "These kids were used to wide-open spaces with trees and flowers, and now they were crammed into a refugee camp with a million other people."
   },
   {
    "start": 161,
    "end": 170,
    "text": "Every shelter was a copy-paste of the next: bamboo frames, tin roof, blue and black plastic tarp held back the monsoon rain."
   },
   {
    "start": 170,
    "end": 179,
    "text": "The air smelled like still water and human waste. But none of the kids ever complained. And there were no signs of frustration."
   },
   {
    "start": 179,
    "end": 187,
    "text": "Instead, some kids were just withdrawn. Others were restless. Some wouldn't engage with kids or with adults."
   },
   {
    "start": 187,
    "end": 192,
    "text": "This was painful to watch, but typical of kids who have gone through such extreme conditions."
   },
   {
    "start": 192,
    "end": 202,
    "text": "But even the kids who were withdrawn would come alive and express more joy when they were playing in a certain way: the Rohingya way."
   },
   {
    "start": 202,
    "end": 210,
    "text": "So for the next few months, we watched them and we asked lots of questions. What did you play in Myanmar?"
   },
   {
    "start": 210,
    "end": 215,
    "text": "How did you play it? How did you decorate your home? Why? What does it mean?"
   },
   {
    "start": 215,
    "end": 220,
    "text": "Children, parents, grandparents and siblings would show and tell us."
   },
   {
    "start": 220,
    "end": 227,
    "text": "From the kids, we heard the stories their grandparents told. We heard rhymes that their siblings knew by heart."
   },
   {
    "start": 227,
    "end": 239,
    "text": "We watched physical games that their parents did when they were little, and we watched them make traditional Rohingya art, the kind of art that would be hanging in every household back home."
   },
   {
    "start": 239,
    "end": 247,
    "text": "And from that, we built what we now call the “Humanitarian Play Lab:” small welcoming spaces for kids three to five,"
   },
   {
    "start": 247,
    "end": 257,
    "text": "decorated by the Rohingya community itself, with hand-embroidered cloth hanging from the ceiling and artwork of flowers and homes and animals,"
   },
   {
    "start": 257,
    "end": 262,
    "text": "images that the children recognize from a life they were forced to leave behind."
   },
   {
    "start": 262,
    "end": 271,
    "text": "Each Play Lab is facilitated by young Rohingya women, who spend up to five hours simply playing with the kids."
   },
   {
    "start": 271,
    "end": 279,
    "text": "Each Play Lab is also supported by other women trained in psychosocial support to help kids manage their emotions."
   },
   {
    "start": 279,
    "end": 285,
    "text": "At 9am, those kids leave their home to walk to the Play Lab through narrow passageways."
   },
   {
    "start": 285,
    "end": 291,
    "text": "It takes them only three minutes to step into a different world while still in the camp."
   },
   {
    "start": 291,
    "end": 300,
    "text": "A Rohingya woman, their play facilitator, greets 30 young children. She asks, \"How are we today? Are we all OK?"
   },
   {
    "start": 300,
    "end": 302,
    "text": "Here we are, like friends and siblings."
   },
   {
    "start": 302,
    "end": 312,
    "text": "At home, respect those who are older and love those younger.\" Then she asks, \"Who wants to lead the rhyme?\" One child steps forward to lead."
   },
   {
    "start": 312,
    "end": 314,
    "text": "Hands are up, bodies move."
   },
   {
    "start": 314,
    "end": 323,
    "text": "They chant, they play, they jump, they giggle, they listen to stories, they draw. One of the girls is Noor."
   },
   {
    "start": 323,
    "end": 332,
    "text": "Noor is just eight years old. Five years ago, Noor was undernourished, withdrawn and shy. She was physically weak with continuous diarrhea."
   },
   {
    "start": 332,
    "end": 341,
    "text": "When Noor started coming to the Play Lab at the age of three, she sat quietly. She watched. Then she learned the rope game from the facilitator."
   },
   {
    "start": 341,
    "end": 345,
    "text": "The game she plays is a traditional Rohingya one."
   },
   {
    "start": 345,
    "end": 354,
    "text": "Two kids hold a long rope, flipping it back and forth, while Noor leaps over it without touching it, reciting a rhyme while she's jumping."
   },
   {
    "start": 354,
    "end": 363,
    "text": "She's tracking the rope, she's controlling her feet and she keeps the words coming, all at once. Noor kept playing."
   },
   {
    "start": 363,
    "end": 365,
    "text": "As she played, she became stronger."
   },
   {
    "start": 365,
    "end": 377,
    "text": "Her mother noticed that Noor became less shy and confident, and once Noor learned it, her mother encouraged her, telling her to jump higher, go further, be bolder."
   },
   {
    "start": 377,
    "end": 385,
    "text": "When you watch her jump rope, you forget for a moment where you are. She doesn't just jump. She flies."
   },
   {
    "start": 385,
    "end": 391,
    "text": "Now Noor walks around the camp with a rope in her hand, just in case she finds a space to jump."
   },
   {
    "start": 391,
    "end": 401,
    "text": "She may still be shy to speak to strangers, but she will jump in front of any audience. That's not a small thing for a kid who used to fade into the background."
   },
   {
    "start": 401,
    "end": 407,
    "text": "Noor's mother played this game as a girl. \"This is not a Bangladeshi game,\" she says."
   },
   {
    "start": 407,
    "end": 414,
    "text": "\"We Rohingya call this 'Rosi Fal Doní.' This has made my daughter stronger. She's not scared anymore."
   },
   {
    "start": 414,
    "end": 421,
    "text": "She has courage.\" Then there is Muhammad. Muhammad is about seven years old."
   },
   {
    "start": 421,
    "end": 430,
    "text": "He lives with his parents and four siblings, and he is known as the seesaw boy in his neighborhood. This game is not the seesaw that we imagine."
   },
   {
    "start": 430,
    "end": 439,
    "text": "The Rohingya seesaw is where two kids wrap their legs around each other like acrobats and swing together, going up and down."
   },
   {
    "start": 439,
    "end": 447,
    "text": "At the Play Lab, he learned something that was even more important than the skill to balance during the game."
   },
   {
    "start": 447,
    "end": 456,
    "text": "Muhammad learned that he needs to be careful while playing the seesaw game. One wrong move and the other kid will get hurt."
   },
   {
    "start": 456,
    "end": 460,
    "text": "Children learn to pay attention to someone else's body before their own."
   },
   {
    "start": 460,
    "end": 471,
    "text": "So he prefers not to play with the younger kids, not because he doesn't want to, but because he is concerned that he might hurt them because of his strength."
   },
   {
    "start": 471,
    "end": 479,
    "text": "Playing taught him to pay attention to how others might feel. He became more thoughtful of his mother and his younger siblings."
   },
   {
    "start": 479,
    "end": 491,
    "text": "When he gets biscuits in school, he chooses to bring for his younger siblings instead, and he cleans the house and washes the pots so that his mother can get some rest."
   },
   {
    "start": 491,
    "end": 498,
    "text": "He hopes to be a teacher someday. Now let's talk about Tuhinur. Tuhinur is four years old."
   },
   {
    "start": 498,
    "end": 506,
    "text": "As a two-year-old, she was shy and quiet. Other children teased her and called her Fuli, meaning fat. She never responded."
   },
   {
    "start": 506,
    "end": 509,
    "text": "She cried silently to her mother."
   },
   {
    "start": 509,
    "end": 514,
    "text": "Her mother, Yasmin, worried how she would raise her daughter to be more assertive."
   },
   {
    "start": 514,
    "end": 519,
    "text": "When Yasmin became a facilitator at the Play Lab, she brought Tuhinur with her."
   },
   {
    "start": 519,
    "end": 530,
    "text": "Soon, Yasmin noticed that Tuhinur would be the first to raise her hand to lead the Kabia, a traditional Rohingya rhyme with hand movements and body gestures."
   },
   {
    "start": 530,
    "end": 538,
    "text": "Tuhinur learned the entire rhyme and when and how to move her body and when and how to add hand movements."
   },
   {
    "start": 538,
    "end": 541,
    "text": "She now leads the Kabia."
   },
   {
    "start": 541,
    "end": 551,
    "text": "She stands at the front, reciting the words in a clear, loud voice and moving her hand and body in a way that the other kids follow."
   },
   {
    "start": 551,
    "end": 556,
    "text": "Some of those following her are older. She doesn't seem to notice."
   },
   {
    "start": 556,
    "end": 564,
    "text": "Leading the Kabia meant doing this perfectly so that others could learn and follow. She became the lead at age three."
   },
   {
    "start": 564,
    "end": 572,
    "text": "Tuhinur loves leading the rhyme so much that she will practice at night with her shadow on the bamboo wall and dance with it."
   },
   {
    "start": 572,
    "end": 580,
    "text": "Yasmin says Tuhinur is bold and no one can tease her anymore."
   },
   {
    "start": 580,
    "end": 590,
    "text": "These are just a few examples, and we've been running the Play Lab since 2017, reaching 50,000 children across 350 humanitarian Play Labs in Cox's Bazar."
   },
   {
    "start": 590,
    "end": 594,
    "text": "We've also used this approach in the Rhino refugee camp in Uganda."
   },
   {
    "start": 594,
    "end": 605,
    "text": "We've been working on it for the last five years and will be scaling and setting up 150 Play Labs, reaching 63,000 children in Uganda."
   },
   {
    "start": 605,
    "end": 608,
    "text": "I believe this work really matters."
   },
   {
    "start": 608,
    "end": 615,
    "text": "The Play Lab helps children to get ready to enter school feeling confident and proud."
   },
   {
    "start": 615,
    "end": 622,
    "text": "When I visit the camp now, parents say “Shukriya,” or thank you, for recognizing Rohingya play."
   },
   {
    "start": 622,
    "end": 628,
    "text": "The children here didn't choose to be refugees. They didn't choose to leave behind their home and where they belonged."
   },
   {
    "start": 628,
    "end": 635,
    "text": "But through play, we’ve helped them rediscover their own culture -- the Rohingya culture."
   },
   {
    "start": 635,
    "end": 646,
    "text": "And in doing so, they showed us something extraordinary: their ability to find confidence, joy and pride, even when a place is so unfamiliar."
   },
   {
    "start": 646,
    "end": 656,
    "text": "And that is something that every child deserves, not just the children in Cox's Bazar. Every child everywhere deserves the right to play their own play."
   },
   {
    "start": 656,
    "end": 662,
    "text": "Thank you."
   }
  ]
 },
 {
  "id": "builtin-wv9wtfgidxq",
  "builtin": true,
  "youtubeId": "Wv9wTfGidXQ",
  "title": "The Art of Disagreeing with Dignity — Tami Pyfer (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 0,
    "end": 10,
    "text": "When I was working as the education policy advisor for the governor of Utah, I was approached by a group of elementary school students who reached out asking for my help."
   },
   {
    "start": 10,
    "end": 18,
    "text": "These young entrepreneurs were learning how to create their own businesses, and they had decided to create a portrait business."
   },
   {
    "start": 18,
    "end": 24,
    "text": "If you sent them a photo and $6, they would sketch your portrait."
   },
   {
    "start": 24,
    "end": 32,
    "text": "Well I was eager to support these students, and so I sent this photo of my oldest son. He's a musician."
   },
   {
    "start": 32,
    "end": 41,
    "text": "And I've always thought that this picture really captured his personality. So I sent in my $6 and waited. This is what I got back."
   },
   {
    "start": 41,
    "end": 50,
    "text": "(Laughter and applause) How fantastic is this, right?"
   },
   {
    "start": 50,
    "end": 56,
    "text": "The blue beard, the whole vibe. My son loved this so much that it's hanging in his studio."
   },
   {
    "start": 56,
    "end": 65,
    "text": "(Laughter) I loved it so much, I wanted them to draw me. So I sent this photo of my husband and me."
   },
   {
    "start": 65,
    "end": 71,
    "text": "We were out to dinner for my birthday. It's one of my favorite photos. For $6, this is what I got back."
   },
   {
    "start": 71,
    "end": 83,
    "text": "(Laughter) Ouch."
   },
   {
    "start": 83,
    "end": 92,
    "text": "(Laughter) It can be a little painful when you realize that the way you see yourself is dramatically --"
   },
   {
    "start": 92,
    "end": 96,
    "text": "(Laughter) Dramatically different from how other people see you."
   },
   {
    "start": 96,
    "end": 101,
    "text": "But that gap, that difference in perspective, can also be powerful."
   },
   {
    "start": 101,
    "end": 110,
    "text": "Because when we learn to see ourselves through a new lens, it can open a path to growth. And it just might be the key to strengthening democracy."
   },
   {
    "start": 110,
    "end": 117,
    "text": "A few years ago, my family was struggling, not because we didn't love each other, but because like a lot of families,"
   },
   {
    "start": 117,
    "end": 125,
    "text": "our political differences had started to impact the way we interacted with each other. We're a politically diverse family."
   },
   {
    "start": 125,
    "end": 128,
    "text": "I have five kids who belong to five political parties."
   },
   {
    "start": 128,
    "end": 139,
    "text": "(Laughter) I have an independent, a Democrat, a Democratic socialist, a libertarian and a Republican."
   },
   {
    "start": 139,
    "end": 142,
    "text": "And my husband and I have different political views as well."
   },
   {
    "start": 142,
    "end": 149,
    "text": "He is an unaffiliated conservative, and I am a moderate Republican. We're basically our own focus group."
   },
   {
    "start": 149,
    "end": 155,
    "text": "(Laughter) I've always considered raising kids with independent views a parenting win."
   },
   {
    "start": 155,
    "end": 165,
    "text": "(Applause) But during this time, it didn't feel like anyone was winning."
   },
   {
    "start": 165,
    "end": 167,
    "text": "Conversations got tense."
   },
   {
    "start": 167,
    "end": 174,
    "text": "Sometimes we argued, but mostly we just avoided talking about anything that could stir controversy."
   },
   {
    "start": 174,
    "end": 182,
    "text": "our Thanksgiving dinners, we implemented the no-politics rule. But even then, an unguarded comment could break the truce."
   },
   {
    "start": 182,
    "end": 191,
    "text": "Slowly, I recognized something else coming into our conversations and our interactions. It was more than disagreement."
   },
   {
    "start": 191,
    "end": 198,
    "text": "It was more than conflict. It was contempt. Now we’re living in a culture of contempt."
   },
   {
    "start": 198,
    "end": 206,
    "text": "You see it everywhere: on social media, on cable news, on talk radio and especially in politics."
   },
   {
    "start": 206,
    "end": 214,
    "text": "Contempt is this feeling that you're better than those people, that their views aren't just wrong, but dangerous."
   },
   {
    "start": 214,
    "end": 218,
    "text": "And they’re not just mistaken -- they're evil."
   },
   {
    "start": 218,
    "end": 225,
    "text": "And when contempt enters a conversation, everything changes. It changes the way we see each other. It erodes trust."
   },
   {
    "start": 225,
    "end": 234,
    "text": "It weakens relationships and divides communities. Over time, it damages democracy itself."
   },
   {
    "start": 234,
    "end": 242,
    "text": "The antidote to contempt is dignity. Dignity is the inherent worth of every human being."
   },
   {
    "start": 242,
    "end": 248,
    "text": "Not because of what we believe, not because of what we achieve, but because we are human."
   },
   {
    "start": 248,
    "end": 256,
    "text": "And if contempt says, “I see myself above you,” dignity says, “I see myself in you.”"
   },
   {
    "start": 256,
    "end": 260,
    "text": "And when contempt pulls us apart, dignity can bring us back together."
   },
   {
    "start": 260,
    "end": 265,
    "text": "In our families, our communities and our country."
   },
   {
    "start": 265,
    "end": 274,
    "text": "Now if contempt is so damaging and dignity is so healing, what if we had a way to see both more clearly?"
   },
   {
    "start": 274,
    "end": 285,
    "text": "That question led my colleagues and me to create something called “The Dignity Index.” It’s a simple scale that measures how we treat each other, or the language that we use when we disagree."
   },
   {
    "start": 285,
    "end": 293,
    "text": "The scale goes from one to eight, and on one side of the scale is contempt. This is where we dismiss others."
   },
   {
    "start": 293,
    "end": 302,
    "text": "Maybe we mock them, we dehumanize, and we ultimately condone or even commit acts of violence and feel virtuous about it."
   },
   {
    "start": 302,
    "end": 310,
    "text": "On the other side of the scale is dignity. Dignity is where we listen. We seek common ground."
   },
   {
    "start": 310,
    "end": 312,
    "text": "We admit mistakes."
   },
   {
    "start": 312,
    "end": 322,
    "text": "And we're able to see each other's humanity even in disagreement, even in conflict. Now The Dignity Index scores language, not people."
   },
   {
    "start": 322,
    "end": 330,
    "text": "No one is a three, no one is a seven. We all have the ability to move up and down the scale every day."
   },
   {
    "start": 330,
    "end": 333,
    "text": "Let's give it a try. Let's score this quote."
   },
   {
    "start": 333,
    "end": 340,
    "text": "This is from Senator John McCain in his concession speech to then-Senator Barack Obama in 2008."
   },
   {
    "start": 340,
    "end": 347,
    "text": "Senator McCain said, \"I've always believed that America offers opportunity to all who have the industry and will to seize it."
   },
   {
    "start": 347,
    "end": 351,
    "text": "Senator Obama believes that, too.\" This score is a six."
   },
   {
    "start": 351,
    "end": 360,
    "text": "We're always looking for those things that we have in common, the values and interests that we share, because we have more in common than we think."
   },
   {
    "start": 360,
    "end": 363,
    "text": "Let's score this quote. This is from a political fundraising email."
   },
   {
    "start": 363,
    "end": 371,
    "text": "\"The American Dream is under attack by the -- woke left, radical right -- fill in the blank. The fight is no longer at our doorstep."
   },
   {
    "start": 371,
    "end": 381,
    "text": "It's entered our homes and personal lives.\" This is a two. Those people are evil and they're going to destroy everything if we let them."
   },
   {
    "start": 381,
    "end": 387,
    "text": "They're a danger to everything that we value. We're going to score one last quote here."
   },
   {
    "start": 387,
    "end": 393,
    "text": "This one is from Benjamin Franklin, and this was on the last night of the Constitutional Convention."
   },
   {
    "start": 393,
    "end": 401,
    "text": "He was advocating for approval of the Constitution, even though he disagreed with several points in the Constitution, saying,"
   },
   {
    "start": 401,
    "end": 411,
    "text": "\"I've experienced many instances of being obliged by better information or fuller consideration to change opinions, even on important subjects.\""
   },
   {
    "start": 411,
    "end": 418,
    "text": "This is a beautiful seven -- where you're going to work with people who think differently than you do."
   },
   {
    "start": 418,
    "end": 426,
    "text": "That you’re going to be open to admitting that you might’ve made a mistake, or that you changed your mind. That's how you use the Dignity Index."
   },
   {
    "start": 426,
    "end": 429,
    "text": "See how easy it is?"
   },
   {
    "start": 429,
    "end": 433,
    "text": "Now when we first created the Dignity Index, we designed it to score political speech."
   },
   {
    "start": 433,
    "end": 441,
    "text": "And that's how most people tend to think about it when they start to learn the scale. As a tool for judging others."
   },
   {
    "start": 441,
    "end": 449,
    "text": "Their senator, maybe their boss, maybe their spouse. But then something unexpected happens."
   },
   {
    "start": 449,
    "end": 457,
    "text": "They remember a conversation they may been dismissed or mocked someone because of their views, or they rolled their eyes."
   },
   {
    "start": 457,
    "end": 461,
    "text": "And they think, \"Oh wow, that was contempt."
   },
   {
    "start": 461,
    "end": 466,
    "text": "And that was me.\" We call this the mirror effect."
   },
   {
    "start": 466,
    "end": 476,
    "text": "It's the moment we see our own role in division and realize we can choose something better. Because when we use contempt, it's hard to see it."
   },
   {
    "start": 476,
    "end": 483,
    "text": "But once we see it, it becomes harder to use it. And The Dignity Index helps us see it."
   },
   {
    "start": 483,
    "end": 491,
    "text": "That shift can change a political conversation. It can also change a workplace or a community, even a family."
   },
   {
    "start": 491,
    "end": 499,
    "text": "Earlier, I introduced my family by their political labels. But those beliefs are just a small part of who they really are."
   },
   {
    "start": 499,
    "end": 506,
    "text": "My kids are also thoughtful, loyal,"
   },
   {
    "start": 506,
    "end": 514,
    "text": "creative, generous, genuine. My husband is steadfast."
   },
   {
    "start": 514,
    "end": 525,
    "text": "And me, I am determined. In the midst of our differences, we have to remind ourselves of these humanizing qualities in each other."
   },
   {
    "start": 525,
    "end": 534,
    "text": "And sometimes it's hard work. We still do not agree on politics. But we do agree that we should treat each other with dignity."
   },
   {
    "start": 534,
    "end": 543,
    "text": "There was one experience that really brought this home for me. I was invited to speak at a political event in a large metropolitan city."
   },
   {
    "start": 543,
    "end": 550,
    "text": "It was my first formal presentation on the Dignity Index, and my husband had come along for support."
   },
   {
    "start": 550,
    "end": 558,
    "text": "As we walked into the event, I looked around and realized that I should not be there."
   },
   {
    "start": 558,
    "end": 566,
    "text": "The speeches were fiery, and the topics were the exact ones that had caused tensions between my husband and me."
   },
   {
    "start": 566,
    "end": 568,
    "text": "I felt like these were his people."
   },
   {
    "start": 568,
    "end": 576,
    "text": "(Laughter) And I was about to be attacked. So we sat at the back of the room and waited."
   },
   {
    "start": 576,
    "end": 585,
    "text": "I braced myself and leaned over to my husband and said, \"A speech on dignity is not going to land here.\" And he leaned over and said, \"This is the right message."
   },
   {
    "start": 585,
    "end": 587,
    "text": "You can do this."
   },
   {
    "start": 587,
    "end": 599,
    "text": "Let me help you.\" And he coached me on how to speak to this group, how to connect, how to help them feel understood while not compromising what I believed."
   },
   {
    "start": 599,
    "end": 608,
    "text": "That was a breakthrough because we couldn't have done that just a few years earlier. We would not have known how to cross that divide."
   },
   {
    "start": 608,
    "end": 612,
    "text": "The divide in the room and the divide between us."
   },
   {
    "start": 612,
    "end": 621,
    "text": "But we were doing the work, we were learning how to disagree with dignity. And that changed everything."
   },
   {
    "start": 621,
    "end": 629,
    "text": "There is no America without democracy. There is no democracy without healthy debate."
   },
   {
    "start": 629,
    "end": 639,
    "text": "And there is no healthy debate unless we treat each other with dignity. And it often begins with something as simple as looking in the mirror."
   },
   {
    "start": 639,
    "end": 647,
    "text": "Because when we learn to see ourselves clearly, we begin choosing more dignity and less contempt."
   },
   {
    "start": 647,
    "end": 656,
    "text": "And that small shift multiplied across families, communities and our country, is exactly what democracy needs most."
   },
   {
    "start": 656,
    "end": 665,
    "text": "Thank you. (Cheers and applause)"
   }
  ]
 },
 {
  "id": "builtin-zsc9b3-1kti",
  "builtin": true,
  "youtubeId": "Zsc9B3-1kTI",
  "title": "The Surprising Beauty of Mosquitos — Felix Hol (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 0,
    "end": 3,
    "text": "I think a lot of mosquitoes are actually quite pretty."
   },
   {
    "start": 3,
    "end": 8,
    "text": "If you put a mosquito under the stereoscope and you get to, like, zoom in, you first see the whole body."
   },
   {
    "start": 8,
    "end": 15,
    "text": "And then you zoom in more -- you get to the eyes -- they have all these little facets, and it's just really beautiful how those are arranged."
   },
   {
    "start": 15,
    "end": 23,
    "text": "And then, you can zoom in even more on the mouthparts, and you see all the scales and the hair sticking out. I think that just looks amazing."
   },
   {
    "start": 23,
    "end": 26,
    "text": "You know, it's a slender, beautiful insect."
   },
   {
    "start": 26,
    "end": 31,
    "text": "(Music) My name is Felix Hol, and I’m a mosquito biotechnologist."
   },
   {
    "start": 31,
    "end": 38,
    "text": "(Music) Everybody, like, has some relation to mosquitoes, right? Most people hate them. In a way, they are scary and dangerous."
   },
   {
    "start": 38,
    "end": 45,
    "text": "Not the animal itself, but when a mosquito takes a blood meal from a person, and that person would be carrying a particular disease,"
   },
   {
    "start": 45,
    "end": 50,
    "text": "then a mosquito can get infected by that pathogen, and it could transmit it to another human."
   },
   {
    "start": 50,
    "end": 55,
    "text": "So that aspect of the mosquito, yeah, of course can be dangerous, can also be a bit scary."
   },
   {
    "start": 55,
    "end": 67,
    "text": "(Ominous music) They have this humongous impact on society, on humans, but while they're omnipresent, there a lot of things that we really don’t understand about them."
   },
   {
    "start": 67,
    "end": 74,
    "text": "In order to actually understand the animal well, you cannot just think, like, \"Oh, it's a superannoying animal that I hate,\" right?"
   },
   {
    "start": 74,
    "end": 79,
    "text": "You kind of have to crawl inside the skin of the subject that you're trying to understand."
   },
   {
    "start": 79,
    "end": 90,
    "text": "I think a certain fascination, or maybe, if you would call it, love, is at least in my case required to really get deeply into understanding how it works."
   },
   {
    "start": 90,
    "end": 96,
    "text": "There's about 3,500 species, but only a small subset, around 90, feed on humans."
   },
   {
    "start": 96,
    "end": 104,
    "text": "So basically, I'm sitting here, breathing out a bunch of CO2, and mosquitoes can really smell that from far away, like, tens of meters."
   },
   {
    "start": 104,
    "end": 110,
    "text": "That activates them. They start flying, and then, they kind of surge and cast through a CO2 plume."
   },
   {
    "start": 110,
    "end": 116,
    "text": "When they get closer to me, they switch to more, like, smelling body odors, so basically just my sweaty smell."
   },
   {
    "start": 116,
    "end": 125,
    "text": "When get even closer, the body heat that my body radiates, that becomes a much more important cue, and of course also visual cues."
   },
   {
    "start": 125,
    "end": 132,
    "text": "They also have taste and smell receptors on their feet, so when they’re walking on your skin, they can taste the surface of your skin."
   },
   {
    "start": 132,
    "end": 139,
    "text": "The mosquito will tap the skin with the proboscis, and then it will slide in both a food canal and a salivary duct."
   },
   {
    "start": 139,
    "end": 146,
    "text": "And the food canal will then, actually, just, in your skin, search for a blood vessel, and it will start drinking."
   },
   {
    "start": 146,
    "end": 156,
    "text": "Mosquitoes feed off of humans for about, the quickest ones would be 20 seconds or so, maybe 30, and then other species may take a bit longer, like a minute or a minute and a half or so."
   },
   {
    "start": 156,
    "end": 163,
    "text": "They have an interest this quickly, because we may just notice them, slap them and then it’s over. So that'd be sad for the mosquito."
   },
   {
    "start": 163,
    "end": 167,
    "text": "So they're really good at doing this very stealthily and very quickly."
   },
   {
    "start": 167,
    "end": 174,
    "text": "Whatever we do that was intended to prevent them from biting us, they will probably find ways around this, right?"
   },
   {
    "start": 174,
    "end": 180,
    "text": "Mosquitoes are adapting really rapidly to the pressures that we as humans put on them."
   },
   {
    "start": 180,
    "end": 187,
    "text": "I think we really have to keep that in mind when we're trying to, you know, reduce the burden of mosquito-borne diseases."
   },
   {
    "start": 187,
    "end": 190,
    "text": "Insecticides, of course, are designed to kill mosquitoes."
   },
   {
    "start": 190,
    "end": 195,
    "text": "But given that they've been in the environment so much, mosquitoes are now resistant to them."
   },
   {
    "start": 195,
    "end": 204,
    "text": "And we've actually done some recent work where we have preliminary data that suggests that mosquitoes, when they don't die of some of these insecticides, it makes them hyperactive."
   },
   {
    "start": 204,
    "end": 206,
    "text": "So they start actually flying more."
   },
   {
    "start": 206,
    "end": 215,
    "text": "So we don't know yet if that also translates into the mosquitoes biting more people, but you can imagine that when they're hyperactive, they may fly more and bite more people."
   },
   {
    "start": 215,
    "end": 223,
    "text": "So like that, you can see that, sometimes, an intervention that is intended to do one thing may even actually induce another type of behavior"
   },
   {
    "start": 223,
    "end": 228,
    "text": "in an insect like a mosquito that is actually counterproductive."
   },
   {
    "start": 228,
    "end": 233,
    "text": "The lab is located in Nijmegen, in the Netherlands, at Radboud University Medical Center."
   },
   {
    "start": 233,
    "end": 242,
    "text": "We are trying to build new technology to make, like, unknown biology of mosquitoes visible."
   },
   {
    "start": 242,
    "end": 246,
    "text": "One of the interesting things we built is the biteOscope."
   },
   {
    "start": 246,
    "end": 253,
    "text": "It is a kind of like an imaging setup in which we built a thing we like to think of as a skin mimic."
   },
   {
    "start": 253,
    "end": 263,
    "text": "So to you and me, it will just look like a piece of plastic, but for a mosquito, it actually just has all the key components that the mosquito needs to think that it's like real skin."
   },
   {
    "start": 263,
    "end": 271,
    "text": "So they can land on this, they can walk around, they can bite it, and then when they bite it, they actually slide their mouthparts into this artificial blood meal."
   },
   {
    "start": 271,
    "end": 278,
    "text": "And we can film them while they're doing this. And we can get really high-resolution footage. And then, we can really accurately study their behavior."
   },
   {
    "start": 278,
    "end": 288,
    "text": "For instance, how do they bite? How often do they bite? Does that depend on whether they're infected? Does that depend on particular compounds that we can put on this fake skin surface?"
   },
   {
    "start": 288,
    "end": 292,
    "text": "In the lab, those mosquitoes are very standardized."
   },
   {
    "start": 292,
    "end": 302,
    "text": "We can get lots of them, and we know exactly under what conditions they were, basically, raised. But of course, they're a bit far from what we find in real nature."
   },
   {
    "start": 302,
    "end": 311,
    "text": "We really want to address these questions in as many endemic settings as possible. So when we do fieldwork, we collect mosquitoes straight from the field."
   },
   {
    "start": 311,
    "end": 318,
    "text": "So what we typically do is visit people's houses, we ask if we’re allowed, to collect mosquitoes at their houses."
   },
   {
    "start": 318,
    "end": 323,
    "text": "So you just go into a house early in the morning. Mosquitoes are still kind of like resting on the wall."
   },
   {
    "start": 323,
    "end": 331,
    "text": "I come in with my little vacuum, we vacuum the mosquitoes off the wall and then we take them to the field lab. We practice everything in an open-science fashion."
   },
   {
    "start": 331,
    "end": 339,
    "text": "All the code, we make all of that available, open source, and we just mainly use as-cheap-as-possible components."
   },
   {
    "start": 339,
    "end": 343,
    "text": "It really works best if others just start using our tools."
   },
   {
    "start": 343,
    "end": 348,
    "text": "So open source and cheap, that's the main way to get it into people's hands."
   },
   {
    "start": 348,
    "end": 354,
    "text": "(Music) About half a million people die of a mosquito-borne disease each year, and the number is actually rising."
   },
   {
    "start": 354,
    "end": 364,
    "text": "Since they don't affect people in, for instance, Europe or North America that much, they seem to be getting much less attention than they maybe should."
   },
   {
    "start": 364,
    "end": 376,
    "text": "My hope for the future is that we'll be able to use insights about how mosquitoes actually work to reduce the burden of mosquito-borne diseases."
   },
   {
    "start": 376,
    "end": 384,
    "text": "So while I find mosquitoes very fascinating and intriguing, I do want them to stop, like, actually making people sick."
   },
   {
    "start": 384,
    "end": 390,
    "text": "So it's not just putting out the next insecticide that, in a couple of years, they'll be resistant to again."
   },
   {
    "start": 390,
    "end": 399,
    "text": "We can use everything that we've learned about them to come up with strategies that allow us to really, sustainably, curb the spread."
   },
   {
    "start": 399,
    "end": 409,
    "text": "We've learned a lot over the past, like, decades or even longer. But with every single thing we learn, that will pull open another 70 questions."
   },
   {
    "start": 409,
    "end": 418,
    "text": "So in that sense, yeah, this is a never-ending story."
   }
  ]
 },
 {
  "id": "builtin-vgom8nqpld4",
  "builtin": true,
  "youtubeId": "VgOm8nqPlD4",
  "title": "Want Someone to Change? Ask This Question — Philip Jameson (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 0,
    "end": 5,
    "text": "A few years ago, I was speaking with a business leader who was frustrated."
   },
   {
    "start": 5,
    "end": 14,
    "text": "He was always pitching new ideas to his team on how they could work together better and faster. But his team didn't seem to take up those ideas very often."
   },
   {
    "start": 14,
    "end": 19,
    "text": "At the end of our conversation, he said something that stayed with me."
   },
   {
    "start": 19,
    "end": 29,
    "text": "\"I don't understand why they won't just change.\" In my work as a consultant, I've watched people ask their colleagues to change in a million different ways."
   },
   {
    "start": 29,
    "end": 38,
    "text": "It's \"I want you to change the way you write that report,\" or \"I want you to use these new inputs in your demand forecast.\""
   },
   {
    "start": 38,
    "end": 46,
    "text": "Or sometimes, \"I want you to meet with your manager more often.\" They're different in detail, but they're the same in spirit."
   },
   {
    "start": 46,
    "end": 55,
    "text": "It's people asking other people to do things differently. Sometimes it works, and sometimes it doesn’t. But why?"
   },
   {
    "start": 55,
    "end": 64,
    "text": "Why do some asks succeed when other asks fail? What's the secret to getting the people you work with to change?"
   },
   {
    "start": 64,
    "end": 71,
    "text": "After years of interacting with business leaders, behavioral scientists, thousands of employees, here's what I found."
   },
   {
    "start": 71,
    "end": 79,
    "text": "There are two types of people who want their coworkers to change, and I call them the dreamers and the detectives."
   },
   {
    "start": 79,
    "end": 84,
    "text": "The dreamers mostly ask one question: Why wouldn’t people do it?"
   },
   {
    "start": 84,
    "end": 91,
    "text": "Dreamers have a passionate belief that the new way of doing things is smarter, faster, fairer than the old way."
   },
   {
    "start": 91,
    "end": 99,
    "text": "They think the benefits are self-evident, and they struggle to comprehend that anyone else would see it differently."
   },
   {
    "start": 99,
    "end": 102,
    "text": "But often, the dreamers don't get their wish."
   },
   {
    "start": 102,
    "end": 109,
    "text": "People don't change because there are too many barriers in their way. The detectives ask a different question."
   },
   {
    "start": 109,
    "end": 121,
    "text": "Not “Why wouldn’t people do it?” but instead, “Why won’t people do it?” Detectives don't get caught up in their own feelings about why the new way of doing things is good or important."
   },
   {
    "start": 121,
    "end": 129,
    "text": "Instead, they investigate the frictions, the disincentives that will prevent people from changing."
   },
   {
    "start": 129,
    "end": 134,
    "text": "And consistently, it's the detectives who get better results. Here's one example."
   },
   {
    "start": 134,
    "end": 143,
    "text": "A hotel chain wanted its staff members to use a more modern, sophisticated tool to set room prices, one that relied more on automation and machine learning."
   },
   {
    "start": 143,
    "end": 148,
    "text": "But through good investigation, leaders learned that staff members were skeptical."
   },
   {
    "start": 148,
    "end": 155,
    "text": "They weren't convinced that the new tool could improve on their own pricing instincts."
   },
   {
    "start": 155,
    "end": 163,
    "text": "So they pulled together the chain's most skilled, experienced staff members and put them into an early user group for the new tool"
   },
   {
    "start": 163,
    "end": 169,
    "text": "to signal to the organization it really was valuable. And it worked."
   },
   {
    "start": 169,
    "end": 175,
    "text": "Before long, the vast majority of staff members who had access to the tool were using it every week."
   },
   {
    "start": 175,
    "end": 180,
    "text": "In your own life, I'm sure there are things that you want other people to do differently."
   },
   {
    "start": 180,
    "end": 188,
    "text": "As a detective, you can ask, “Why won’t they do it?” in a few different ways. Here's a simple one."
   },
   {
    "start": 188,
    "end": 191,
    "text": "What knowledge and skills are people missing?"
   },
   {
    "start": 191,
    "end": 198,
    "text": "This question roots out gaps in the information people have about the change and gaps in their own ability to play their part."
   },
   {
    "start": 198,
    "end": 207,
    "text": "If this is the barrier, you need to give people the information and tools that they need. Here's another variant. What frictions will get in people's way?"
   },
   {
    "start": 207,
    "end": 212,
    "text": "Sometimes people feel they don't have the time or resources to do things differently."
   },
   {
    "start": 212,
    "end": 218,
    "text": "Sometimes other people are quietly encouraging them not to change at all."
   },
   {
    "start": 218,
    "end": 228,
    "text": "In these cases, you have to remove the frictions, provide time, provide resources, have hard conversations with those other influential people."
   },
   {
    "start": 228,
    "end": 234,
    "text": "One more for you to consider. Why won't people want to change?"
   },
   {
    "start": 234,
    "end": 247,
    "text": "When people feel they don't gain anything by changing, or worse, when they feel that they have something to lose, we shouldn't be surprised when they don't change at all."
   },
   {
    "start": 247,
    "end": 256,
    "text": "When this happens, you have to help people see things differently, alleviate their unfounded fears or show how you will personally help prevent the worst of them."
   },
   {
    "start": 256,
    "end": 260,
    "text": "When you ask these questions, you learn a lot."
   },
   {
    "start": 260,
    "end": 267,
    "text": "You learn that the person you're asking to run the new risk assessment is the very same person who designed the old one."
   },
   {
    "start": 267,
    "end": 276,
    "text": "To them, the change represents a loss of status. You learn that your operations manager loves scheduling truck deliveries."
   },
   {
    "start": 276,
    "end": 284,
    "text": "To them, the change to an automated system represents the loss of a treasured creative activity."
   },
   {
    "start": 284,
    "end": 291,
    "text": "And once you've learned, you can act. As you get started, here are a few tips to keep in mind."
   },
   {
    "start": 291,
    "end": 294,
    "text": "First, ask out loud."
   },
   {
    "start": 294,
    "end": 304,
    "text": "It's good to imagine why people won't change, but it's much better to sit them down in a meeting or over coffee and actually ask them."
   },
   {
    "start": 304,
    "end": 307,
    "text": "Second, ask more than once."
   },
   {
    "start": 307,
    "end": 318,
    "text": "Often you won't find the complex barriers to change, like deep personal fears, until you've addressed the simple ones, like not having enough time."
   },
   {
    "start": 318,
    "end": 320,
    "text": "Finally, never moralize."
   },
   {
    "start": 320,
    "end": 332,
    "text": "When people aren't behaving the way you expect, it's tempting to say that they're lazy or resistant, but moralizing doesn’t help you get the thing that you want: a successful, sustained change."
   },
   {
    "start": 332,
    "end": 336,
    "text": "By the way, you can be a detective outside the workplace as well."
   },
   {
    "start": 336,
    "end": 345,
    "text": "Maybe you want your sister to start using the family's shared calendar, or an old friend to send more life updates. The same principles apply."
   },
   {
    "start": 345,
    "end": 351,
    "text": "So the next time you want someone to do something differently, remember the magic question."
   },
   {
    "start": 351,
    "end": 362,
    "text": "Don’t ask, “Why wouldn’t they do it?” Ask instead, “Why won’t they do it?” You'll be surprised how changing the question can change everything."
   },
   {
    "start": 362,
    "end": 364,
    "text": "Thank you."
   }
  ]
 },
 {
  "id": "builtin-pba4ozjn3cy",
  "builtin": true,
  "youtubeId": "Pba4OZjn3cY",
  "title": "Why It’s So Hard to Listen When You Disagree — Emily Kasriel (TED)",
  "channel": "TED",
  "level": "C2",
  "cues": [
   {
    "start": 4,
    "end": 11,
    "text": "You know, there's something quite strange going on, because most of us believe we should be better listeners,"
   },
   {
    "start": 11,
    "end": 18,
    "text": "but, as I found in my research, we find it so hard, especially when we disagree."
   },
   {
    "start": 18,
    "end": 22,
    "text": "There's a kind of psychological bug that gets in the way."
   },
   {
    "start": 22,
    "end": 31,
    "text": "We fear that if we listen to people whose ideas we find unpalatable, we'll be contaminated without realizing it."
   },
   {
    "start": 31,
    "end": 39,
    "text": "We've bought into a dangerous myth -- listening means agreeing. Listening means agreeing."
   },
   {
    "start": 39,
    "end": 46,
    "text": "So we avoid it, and instead, we fixate on trying to explain ourselves more loudly, more fiercely, more insistently."
   },
   {
    "start": 46,
    "end": 56,
    "text": "\"If only they'd understand.\" You know, I should know, because I threw away a once-in-a-lifetime opportunity"
   },
   {
    "start": 56,
    "end": 64,
    "text": "to understand one of Africa's most intriguing and powerful leaders, because I wasn't ready to listen."
   },
   {
    "start": 64,
    "end": 70,
    "text": "So let me tell you about a time when I was in Ethiopia, reporting for the BBC at the start of my career."
   },
   {
    "start": 70,
    "end": 80,
    "text": "I landed an interview with its president and later prime minister, Meles Zenawi. I was so proud. This was my big scoop."
   },
   {
    "start": 80,
    "end": 84,
    "text": "But it was also a time when his opponents were tortured or disappeared."
   },
   {
    "start": 84,
    "end": 94,
    "text": "So the president, he was keen to talk about his record crop production of maize, of sorghum and barley, critical in a country with a history of famine."
   },
   {
    "start": 94,
    "end": 100,
    "text": "But I refused to listen, incessantly circling back to human rights."
   },
   {
    "start": 100,
    "end": 107,
    "text": "To be honest, my questions, they were masks for my desire to confront the president. And what did he do?"
   },
   {
    "start": 107,
    "end": 116,
    "text": "He edged further and further away from me, behind his vast wooden desk, and then cut the interview early."
   },
   {
    "start": 116,
    "end": 120,
    "text": "You know, it wasn't so much that I was wrong to hold the president to account."
   },
   {
    "start": 120,
    "end": 133,
    "text": "That was essential, but my lack of curiosity and my inability to listen caused him to put up his defenses, and so I walked away empty-handed."
   },
   {
    "start": 133,
    "end": 139,
    "text": "And over the years, I've learned from my mistakes as a journalist and my work as an executive coach,"
   },
   {
    "start": 139,
    "end": 150,
    "text": "and I've drawn on scholars and psychologists and peacebuilders, and I've woven these ideas together into a book and an approach I call Deep Listening."
   },
   {
    "start": 150,
    "end": 158,
    "text": "Because the standard way we so often perform listening, it starves us of real connections."
   },
   {
    "start": 158,
    "end": 166,
    "text": "We struggle to engage with our coworkers, with our family -- just ask my own --"
   },
   {
    "start": 166,
    "end": 172,
    "text": "anyone from a different background or generation, anyone whose ideas conflict with our own."
   },
   {
    "start": 172,
    "end": 181,
    "text": "Now you see, I think I’m rational, and my sense is that you think you're rational, but we're all driven by our judgments,"
   },
   {
    "start": 181,
    "end": 187,
    "text": "by our emotions and our past, clinging onto the moral high ground."
   },
   {
    "start": 187,
    "end": 196,
    "text": "The problem is that, from an early age, we've been brought up to believe that listening means agreement, that listening signals obedience."
   },
   {
    "start": 196,
    "end": 202,
    "text": "You know, I remember my first teacher yelling at me, \"Listen to me.\" What she meant , “Obey me."
   },
   {
    "start": 202,
    "end": 209,
    "text": "Keep quiet. Put those crayons away.\" wasn’t really an invitation to listen -- it was a command to comply."
   },
   {
    "start": 209,
    "end": 219,
    "text": "And this muddling up of listening and agreement means that now, as adults, we fear listening to people whose ideas might disturb us."
   },
   {
    "start": 219,
    "end": 227,
    "text": "\"Will I lose myself?\" \"Will I be forced to change my mind?\" \"Will I be changed?\""
   },
   {
    "start": 227,
    "end": 235,
    "text": "At a primal level, it can feel scary to open ourselves up to ideas which clash with our values. And the result?"
   },
   {
    "start": 235,
    "end": 243,
    "text": "A world in which we think it's better, even more moral, to sidestep any encounters across divides."
   },
   {
    "start": 243,
    "end": 255,
    "text": "But in avoiding these exchanges, we only help deepen the fault lines of polarization that are tearing our families, our communities and, of course, our nations apart."
   },
   {
    "start": 255,
    "end": 256,
    "text": "So let me give you an example."
   },
   {
    "start": 256,
    "end": 263,
    "text": "Take the Baltic state of Latvia, which has a traumatic history of decades under Soviet rule."
   },
   {
    "start": 263,
    "end": 272,
    "text": "And not long after the Russian full-scale invasion of Ukraine, feelings there were running deep and high, threats of reinvasion were real,"
   },
   {
    "start": 272,
    "end": 279,
    "text": "and suspicion was falling on the one in three Latvians who spoke Russian at home."
   },
   {
    "start": 279,
    "end": 289,
    "text": "So I was invited to train people from both communities together -- that's the Latvians and the Russian speakers -- so they could practice Deep Listening to someone from the other side."
   },
   {
    "start": 289,
    "end": 297,
    "text": "But how can you listen when your feelings are so strong, and when there's so much at stake? So can I tell you about Ilona?"
   },
   {
    "start": 297,
    "end": 299,
    "text": "She's a Russian-speaking Latvian."
   },
   {
    "start": 299,
    "end": 305,
    "text": "And to be honest, at the start, when she started using the Deep Listening steps, it felt pretty unnatural."
   },
   {
    "start": 305,
    "end": 312,
    "text": "It was hard for her to stay curious and accept she didn't yet know what her neighbor might be thinking."
   },
   {
    "start": 312,
    "end": 325,
    "text": "But cautiously, she began putting the eight steps to work -- taking time out, for example, to listen to herself first, and notice what her neighbor might provoke in her."
   },
   {
    "start": 325,
    "end": 333,
    "text": "Maybe they reminded her of a bullying older sister, so she felt eight again, powerless and trapped."
   },
   {
    "start": 333,
    "end": 337,
    "text": "Or she might notice how judgmental she was feeling."
   },
   {
    "start": 337,
    "end": 345,
    "text": "\"That neighbor. She's selfish, for sure.\" Or she might realize that she'd projected,"
   },
   {
    "start": 345,
    "end": 352,
    "text": "like most of us, the parts of herself she found hardest to accept onto her neighbor."
   },
   {
    "start": 352,
    "end": 358,
    "text": "Because after all, we see the world not as it is, but as we are."
   },
   {
    "start": 358,
    "end": 369,
    "text": "Slowly, Ilona learns to put her own stuff aside so she could be more present with whatever unfolded, whatever her neighbor wanted to share."
   },
   {
    "start": 369,
    "end": 379,
    "text": "She didn't manage it every time, mind -- some conversationsstill left her tight-jawed and defensive, but she began to notice that in the moment."
   },
   {
    "start": 379,
    "end": 382,
    "text": "And then, she experimented with something simple."
   },
   {
    "start": 382,
    "end": 387,
    "text": "(Silence) I meant to do that. Silence."
   },
   {
    "start": 387,
    "end": 396,
    "text": "The warm, empathetic kind, to allow her neighbor to reflect more, and give Ilona a chance to make more sense of their perspective."
   },
   {
    "start": 396,
    "end": 405,
    "text": "Ilona found out that she could tap into something called your “Third Ear,” which is about tuning into what's important but unspoken."
   },
   {
    "start": 405,
    "end": 417,
    "text": "And I like to think the Third Ear is located just next to our heart, and our Third Ear can be more insightful than our conscious intelligence, which relies on the two ears either side of our brain."
   },
   {
    "start": 417,
    "end": 427,
    "text": "Afterwards, Ilona reflected that maybe she could enable her neighbor to feel safe so they started to trust her and shared more of their deeper story."
   },
   {
    "start": 427,
    "end": 431,
    "text": "What Ilona discovered isn't unique to her."
   },
   {
    "start": 431,
    "end": 443,
    "text": "We ran a big global research project with the BBC and the British Council, recruiting over 1,000 people across 100 countries to train in Deep Listening."
   },
   {
    "start": 443,
    "end": 445,
    "text": "Something remarkable happened."
   },
   {
    "start": 445,
    "end": 455,
    "text": "People didn’t just feel safer to expressing themselves and more connected -- they also started to question their own attitudes."
   },
   {
    "start": 455,
    "end": 463,
    "text": "And I've seen other research that shows that when people feel truly heard, they actually soften their beliefs."
   },
   {
    "start": 463,
    "end": 472,
    "text": "Now that’s a powerful incentive for all of us to deeply listen to others. So there's this woman, Hawraa."
   },
   {
    "start": 472,
    "end": 476,
    "text": "She's a Lebanese Muslim, and she wanted to learn how to listen more deeply."
   },
   {
    "start": 476,
    "end": 484,
    "text": "Now her father was determined that she restrict her friendships to those with a similar upbringing, and she carried those judgments into adulthood,"
   },
   {
    "start": 484,
    "end": 498,
    "text": "telling me that she used to be against Syrian refugees in Lebanon, staying clear of them because some allowed their girls to get married at 11 or 13, \"not living a proper Lebanese life,\" she said."
   },
   {
    "start": 498,
    "end": 507,
    "text": "I got to know her while training communities from Lebanon, and her breakthrough moment came when she understood, not just intellectually but emotionally,"
   },
   {
    "start": 507,
    "end": 515,
    "text": "that listening to someone with different perspectives is not a surrender or a betrayal of your values."
   },
   {
    "start": 515,
    "end": 520,
    "text": "Today, Hawraa has become something of a poster child for Deep Listening."
   },
   {
    "start": 520,
    "end": 526,
    "text": "Every Tuesday, she now works with teenagers at a school for Syrian refugees."
   },
   {
    "start": 526,
    "end": 534,
    "text": "And by listening in this new way to her students, she’s come to understand more than one perspective is possible."
   },
   {
    "start": 534,
    "end": 542,
    "text": "\"It felt like a glimpse of light,\" she told me, though it still takes strength, patience and an open heart."
   },
   {
    "start": 542,
    "end": 550,
    "text": "Hawraa is aware of the tensions which still exist between her ideas and those of others, she's still passionately against child marriages,"
   },
   {
    "start": 550,
    "end": 560,
    "text": "but she's finding ways to try harder to open and deepen her understanding, while keeping true to her values."
   },
   {
    "start": 560,
    "end": 563,
    "text": "Now I have a piece of good news for you."
   },
   {
    "start": 563,
    "end": 569,
    "text": "You don't need to live in a conflict zone to practice Deep Listening while disagreeing."
   },
   {
    "start": 569,
    "end": 578,
    "text": "So I'd like to offer you a small, slightly risky experiment. I'd like you to think of someone you know who sees the world differently."
   },
   {
    "start": 578,
    "end": 591,
    "text": "Not the most extreme case, but someone the disagreement really stings, and then take time out to deeply listen to them with as much curiosity and openness as you can manage."
   },
   {
    "start": 591,
    "end": 597,
    "text": "Notice your discomfort. Notice your resistance."
   },
   {
    "start": 597,
    "end": 604,
    "text": "And notice, too, if you have the courage to move past both, even if it feels a little awkward."
   },
   {
    "start": 604,
    "end": 613,
    "text": "I’ve found that, over time, these experiences make me feel more alive as I open myself up to profoundly connecting with another person,"
   },
   {
    "start": 613,
    "end": 619,
    "text": "whatever their beliefs, and giving them the gift of feeling truly heard."
   },
   {
    "start": 619,
    "end": 628,
    "text": "So Deep Listening, it's about respect for the other person's dignity and the fullness of their humanity, whatever they stand for."
   },
   {
    "start": 628,
    "end": 643,
    "text": "And now, with the stakes quite so high in our polarized times, just think what might be possible if we firmly and permanently separated listening from agreement."
   },
   {
    "start": 643,
    "end": 644,
    "text": "Thank you."
   },
   {
    "start": 644,
    "end": 648,
    "text": "(Cheers and applause) Thank you."
   }
  ]
 }
];
