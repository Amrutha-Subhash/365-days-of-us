/* ═══════════════════════════════════════════════════════════════════
   ♡  365 DAYS OF US — YOUR PERSONAL CONFIG  ♡
   ───────────────────────────────────────────────────────────────────
   Everything personal on the website lives in THIS file.
   You never need to open the React components to personalise it.

   • Text: just change the words between the quotes.
   • Photos: drop image files into  /public/photos/  using the file
     names below (e.g. memory-01.jpg). Until a file exists, a soft
     placeholder frame is shown instead — nothing breaks.
   • Save the file and the page updates instantly while `npm run dev`
     is running.
   ═══════════════════════════════════════════════════════════════════ */

const config = {
  /* ───────────────────────── 1. THE BASICS ───────────────────────── */

  // The exact moment you got together (ISO date-time with timezone).
  // Drives the live counter and the "days until our next anniversary" line.
  // A plain "YYYY-MM-DD" also works.
  startDate: "2025-12-13T04:02:00+05:30",

  // How you'd like to address them across the site.
  recipientName: "my love",

  // Long-distance touch in the hero: "From ___ to ___".
  // e.g. { mine: "Mumbai", yours: "Toronto" }
  places: { mine: "here", yours: "there" },

  /* ───────────────────────── BACKGROUND MUSIC ─────────────────────────
     Put the song file in  /public/music/  with exactly this name.
     It starts softly when the envelope is opened; the little record
     button in the bottom-left corner pauses / plays it.            */
  music: {
    src: "/music/preetiya-hesare-neenu.mp3?v=2",
    title: "Preetiya Hesare Neenu",
    playingLabel: "now playing, for us",
    pausedLabel: "tap to play our song",
    volume: 0.4, // 0 = silent … 1 = full
  },

  /* ───────────────────── 2. OPENING / WELCOME ────────────────────── */
  welcome: {
    title: "365 Days of Us",
    subtitle:
      "One year, countless memories, and a million more moments waiting for us.",
    button: "Open our little world ♡",
    // The tiny note visible on the letter peeking out of the envelope
    envelopeNote: "to my favourite person",
    eyebrow: "a love letter, written with my whole heart",
  },

  /* ──────────────────────────── 3. HERO ──────────────────────────── */
  hero: {
    eyebrow: "a little world I made with my whole heart, for",
    title: "365 Days of Us",
    line: "I counted every single one of these days — and the ones we spent miles apart, I counted twice.",
    counterLabel: "beautiful days",
    counterTitle: "I've been yours for",
    // A little handwritten note tucked beside the counter
    note: "",
    nextAnniversaryLabel: "days until I get to celebrate us again",
    anniversaryTodayLabel: "It's our anniversary today, my love ♡",
    scrollCue: "come, let me tell you our story",
  },

  /* ─────────────────────── 4. OUR STORY TIMELINE ─────────────────── */
  // Add, remove or reorder entries freely. `photo` is optional —
  // delete the line or set it to "" to show no photo for that moment.
  timelineSection: {
    eyebrow: "chapter one",
    title: "Our Story",
    intro: "How a friend who became my best friend — and then, my whole heart.",
    watermark: "our story",
    diaryHeading: "Dear diary,",
    // The diary is split into two chapters. Each timeline entry below says
    // which one it belongs to with  chapter: "friendship"  or  chapter: "us".
    friendshipTitle: "Four years of friendship",
    friendshipNote: "when you were my best friend, before you became my everything",
    usTitle: "And then, finally, us",
    usNote: "since 13 December 2025 · 4:02 AM",
    diarySubheading: "the story of us, written the way my heart remembers it",
    ending: "to be continued… for the rest of our lives",
  },
  timeline: [
    {
      // ✎ These are heartfelt placeholders — swap in your real memories & dates.
      date: "19/01/2021 ♡",
      chapter: "friendship",
      title: "The day we first started talking",
      description:
        "The very first hello. Neither of us knew it yet, but that was the moment my life quietly started to change.",
      photo: "/photos/timeline-1.jpg",
    },
    {
      date: "13/12/2025 ♡",
      chapter: "us",
      title: "When we realised this was special",
      description:
      "4:02 in the morning — the most beautiful hour I've ever been awake for. The moment my best friend became my person.",
       photo: "/photos/timeline-2.jpg",
    },
    {
      
      chapter: "us",
      title: "The day we became us",
      description:
        "Somewhere between all our conversations, my heart started doing this little skip whenever it was you. I think that's when I knew you were more than a friend.",
      
      photo: "/photos/timeline-3.jpg?v=2",
    },
    {
     
      chapter: "us",
      title: "Our late-night conversations",
      description:
        "The calls that stretched past midnight, the 'just five more minutes' that never really ended, and falling asleep with your voice still in my ears.",
      photo: "",
    },
    {
      date: "12/07/2025 ♡",
      chapter: "us",
      title: "The first time we met",
      description:
        "Finally, nothing between us — no screen, no miles. I still can't find the words for how it felt to just be there with you.",
      photo: "/photos/timeline-4.jpg?v=3",
    },
    {
      
      chapter: "us",
      title: "The little surprises",
      description:
        "All the little things you did just to see me smile. Every single one of them is tucked away safely in my heart.",
      photo: "/photos/timeline-5.jpg",
    },
    {
      date: "13 December 2026",
      chapter: "us",
      title: "Our first anniversary",
      description:
        "One whole year of being yours — and this little world, made with every bit of love I have, just for you.",
      photo: "/photos/timeline-6.jpg?v=2",
    },
  ],

  /* ─────────────────────── 5. POLAROID GALLERY ───────────────────── */
  // `caption` is the handwritten line under the photo.
  // `note` (optional) appears when the photo is opened large.
  gallerySection: {
    eyebrow: "chapter two",
    title: "Our Memories",
    intro: "Little moments I never want to forget. Tap one, and hold it close — the way I do.",
    watermark: "memories",
    stickyNote: "pieces of us I'll keep forever",
    // Little handwritten scribbles tucked between the photos
    scribbles: ["a lifetime more of these, please", "you & me ♡ always"],
  },
  gallery: [
    { src: "/photos/memory-01.jpg", caption: "the first photo of us", note: "Write a little memory about this picture." },
    { src: "/photos/memory-02.jpg", caption: "that silly face you make", note: "" },
    { src: "/photos/memory-03.jpg", caption: "our video-call dates", note: "" },
    { src: "/photos/memory-04.jpg?v=2", caption: "finally, together", note: "" },
    { src: "/photos/memory-05.jpg", caption: "my favourite smile", note: "" },
    { src: "/photos/memory-06.jpg", caption: "a day I'll never forget", note: "" },
    { src: "/photos/memory-07.jpg", caption: "us, being us", note: "" },
    { src: "/photos/memory-08.jpg", caption: "until next time…", note: "" },
  ],

  /* ───────────────────────── 7. BUCKET LIST ──────────────────────── */
  // Just add a new line in quotes to add an activity.
  // Ticks are saved in the browser (localStorage), so they survive reloads.
  // You can also add items from the website itself.
  bucketSection: {
    eyebrow: "chapter three",
    title: "100 Little Things We Still Have to Do Together",
    intro: "All the little dreams I can't wait to live with you — one by one, hand in hand.",
    watermark: "someday",
    addPlaceholder: "Write another little dream for us…",
    addButton: "Add it ♡",
    filters: ["all our dreams", "still waiting for us", "done together ♡"],
    progressLabel: "little dreams come true",
    writtenSoFar: "written so far. The rest, we'll dream up together.",
    stillDreaming: "and still dreaming.",
    numberLabel: "dream no.",
    emptyDone: "Nothing ticked off yet — our first little adventure is still waiting for us.",
    emptyTodo: "We did them all?! Then let's dream up a hundred more ♡",
    eyebrowNote: "a list of promises",
    keptStamp: "done ♡",
  },
  bucketList: [
    "Watch the sunrise together, wrapped up in one blanket",
    "Take the silliest photobooth pictures and keep every strip",
    "Go on a spontaneous trip, just the two of us",
    "Cook something together ",
    "Have a cosy movie night, all cuddled up",
    "Make our own scrapbook of us",
    "Dance in the rain like nobody's watching",
    "Celebrate so many more anniversaries, side by side",
    "Stop falling asleep on calls, and start falling asleep next to each other",
    "Lie under the stars somewhere quiet and just talk",
    "Write each other real letters, in our own handwriting",
    "Have a picnic with all our favourite snacks",
    "Show each other our favourite places in the world",
    "Get lost in a bookshop together for hours",
    "Build the biggest blanket fort",
    "Slow dance in the kitchen at midnight",
    "Watch the city lights from somewhere high",
    "Take a long walk at night, holding hands the whole way",
    "Plant something and watch it grow",
    "Bake a cake and eat it",
    "Go to a concert together",
    "Spend a whole lazy Sunday doing absolutely nothing, together",
    "Stand by the sea together and make a wish",
    "Close the distance — for good, forever",
  ],

  /* ──────────────────────── 8. THE FINAL LETTER ──────────────────── */
  // Separate paragraphs with a blank line. They fade in one by one.
  letterSection: {
    intro: "One last thing, before you go...",
    button: "Open this when you're ready ♡",
    closeButton: "fold it gently and keep it close",
    heading: "to the love of my life",
    // Shown with a gentle shower of petals after the letter is read
    afterword: "one year down, my love · forever to go",
  },
  letter: `Happy First Anniversary, my love.

One whole year of us. Sometimes I still wonder how someone who was once a stranger became such an important part of my everyday life.

Thank you for every little moment, every conversation, every laugh, every reassurance, and every memory we've created.

Distance might keep us apart sometimes, but it has never made what I feel for you any less real.

I don't know exactly what every tomorrow will look like, but I know I want to keep discovering it with you.

Here's to our first year, and to all the little moments, big dreams, silly fights, adventures, and anniversaries waiting for us.

I love you. Always.`,
  signature: "Forever your girl. ♡",

  /* ─────────────────────── 9. LITTLE SURPRISES ───────────────────── */
  // Shown one at a time when the floating heart (bottom-right) is tapped.
  sweetMessages: [
    "You're my favourite notification — and my favourite person.",
    "In every time zone, in every lifetime, I'd still choose you.",
    "Somewhere right now, I'm smiling — because I just thought of you.",
    "The miles keep us apart sometimes, but they've never once made me love you less.",
    "You turn my most ordinary days into ones I want to remember forever.",
    "You're my favourite hello, and the BYE I'll never get used to.",
    "One year down, my love. Forever to go.",
  ],

  // The hidden star in the sky near the top. Only the curious find it.
  hiddenSurprise: {
    title: "You found my little secret ✦",
    kicker: "shh…",
    button: "I'll keep it forever ♡",
    message:
      "I hid this here because I knew your heart would find it. That's one of the million tiny things I love about you. Now go back, my love — something is waiting for you .",
  },

  /* ──────────────────── 9a. THE STICKMAN STORY ──────────────────── */
  // A little animated film, played in order. It sits just before the letter.
  story: {
    eyebrow: "our story, drawn in little lines and a lot of love",
    title: "Us, in Little Lines",
    intro: "From strangers, to best friends, to us — and someday, a whole little family.",
    watermark: "forever",
    youLabel: "you",
    meLabel: "me",
    catLabel: "catty",
    dogLabel: "puppy",
    clockTime: "04:02",
    clockDate: "13 · 12 · 2025",
    captions: {
      talk: "Once upon a time, two strangers said hello…",
      talks: "…and every hello turned into a conversation neither of us wanted to end.",
      years: "Four whole years of being each other's best friend.",
      special: "Then, slowly, my heart started beating a little differently for you.",
      us: "One fine day — the moment we became us.",
      meet: "And finally, the miles disappeared — and I was in your arms.",
      year: "One whole year of loving you. I'd choose it all over again.",
      home: "And someday, we'll walk home together — to our home.",
      cat: "We bring home our catty…",
      dog: "…and also our puppy…",
      sit: "…and we'll sit together, all four of us, exactly where we belong.",
    },
    finale: [
      "Maybe someday, this will be our ordinary little life. You, me, our catty, our puppy, and a home full of love.",
      "Our little family. Our forever dream. ♡",
    ],
    replay: "Watch our story again ↺",
    play: "Play our little story ▸",
  },

  /* ─────────────────── 9b. ONE REASON I LOVE YOU ───────────────── */
  // Tap the card to draw a random reason. Replace these with your own —
  // add as many as you like.
  reasonsSection: {
    eyebrow: "just a few of the reasons",
    title: "One Reason I Love You",
    intro: "Pick a card, my love. There are a million more where these came from.",
    watermark: "because",
    prompt: "tap, and let me tell you why",
    button: "Tell me another ♡",
  },
  reasons: [
    "The way you make the distance feel like nothing at all.",
    "Your laugh — especially the kind you can't stop once it starts.",
    "How you listen to me like I'm the only person in the world.",
    "The way you say goodnight, like it's a promise to come back to me.",
    "You make me braver than I ever knew I could be.",
    "How safe I feel with you, even from miles and miles away.",
    "You remember the little things — even the ones I forgot I told you.",
    "You were my best friend first, and you never once stopped being one.",
    "The way you look at me, like I'm something worth keeping forever.",
    "Simply because you're you — and out of everyone, you chose me.",
  ],

  // Tiny hearts hidden around the page. Each one reveals a message.
  secrets: [
    "You found one. I've hidden little pieces of my heart all over this page, just for you.",
    "If you're reading this, I'm probably missing you right now. I always am.",
    "Every photo here is a moment I'd happily live a thousand more times, as long as it's with you.",
    "Every little dream on this list, I want to live with you. Only you.",
    "That was the last one. Now you have all of my heart… though honestly, you already did.",
  ],
  secretsFoundLabel: "hidden hearts found",
  secretsCompleteMessage: "You found every hidden heart — just like you found mine ♡",

  // Handwritten lines that sit between the pages of the site
  interludes: {
    afterHero: "Take your time , my love. I poured my whole heart to you.",
    afterStory: "…and somewhere along the way, without either of us noticing, you became my home.",
    afterMemories: "Every picture of us is my favourite. I just wish I'd taken a thousand more.",
    afterReasons: "And now, my love — the one I've been waiting to give you.",
  },

  /* ───────────────────────────── 10. FOOTER ──────────────────────── */
  footer: {
    line: "Made with all my love, just for you.",
    small: "one year of us · a whole lifetime to go",
  },

  /* ───────────────────────── NAVIGATION LABELS ───────────────────── */
  nav: {
    home: "Us",
    story: "Our Story",
    memories: "Memories",
    bucket: "Little Things",
    reasons: "Reasons",
    film: "Our Film",
    letter: "A Letter",
  },
};

export default config;
