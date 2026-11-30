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
 }
];
