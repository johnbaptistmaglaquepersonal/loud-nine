/*
  LOUD NINE: ALL THE CONTENT LIVES IN THIS FILE
  =============================================
  To add a review, copy one of the { ... } blocks below, paste it into the list,
  and change the text. Keep the quotes "like this" and the comma after each block.

  Fields:
    type      "album", "track" or "live"
    writer    the writer's name, spelled exactly as in WRITERS below
    artist    the artist or band
    title     album title, track title, or the name of the show/event
    headline  (optional) the title of your review, shown in the pop-up
    album     (tracks only) the album the track is from
    genre     a short genre label
    date      when it was posted, like "2026-12-05" (newest shows first)
    focus     (live only, optional) what the review listened for, e.g. ["Vocals", "Sound mix"]
    summary   one or two sentences shown on the homepage
    review    the full review. Separate paragraphs with a blank line inside the backticks.
    image     (optional) a cover or photo URL, or a file in the images folder like "images/my-cover.jpg"
    credit    (optional) caption for the image, e.g. "Album cover: XYZ Records"
              To put a picture inside the review itself, add a paragraph like
              [image: images/photo.jpg | Caption] where it should appear.
    footnotes (optional) list of footnotes; mark each spot in the review with [^1], [^2] ...
              A paragraph starting with "### " becomes a small heading (e.g. a track name).
    spotify   (optional) the Spotify link for the album/track/performance (open.spotify.com/...)
    youtube   (optional) the YouTube link (youtube.com/watch?v=... or youtu.be/...)
              Each link shows as a button on the card and a player in the "See more" pop-up.
    sources   the references you used, one per line in the list, e.g.
              ["Smith, J. (2026). Title of article. Website. https://example.com"]
              They show in a "References" list at the end of the review.

  Placeholder reviews have sample: true (they show a "Sample" tag). Delete them as real ones come in.
  When the real reviews are in, change SAMPLE to false to remove the "sample" banner.
*/

const SAMPLE = false;

// Shows the "Edit design" button so visitors can try their own colors, fonts and layout.
// Their changes only affect their own browser. Set to false to hide the button.
const DESIGN_EDITOR = true;

const WRITERS = [
  "Miguel Yu",
  "Althea Yap",
  "Kacey Dela Rosa",
  "Keziah Marie Circulado",
  "Nikki Angchua",
  "Sophia King",
  "Yana Duterte",
  "John Baptist Maglaque",
  "Mateo Severino"
];

/*
  OTHER PAGE TEXT
  ===============
  Any other wording you changed with Edit design (menu, headings, Wrapped labels, filter
  buttons, footer, names). Press "Copy text for reviews.js" in Edit design and paste the
  TEXT part here. Leave it as {} to use the default wording.
*/
const TEXT = {};

/*
  ABOUT US
  ========
  The text at the top of the page. Change anything inside the quotes.
  bios: a short line about each writer (leave "" to show nothing).
  Tip: you can also retype this on the site with Edit design > "Edit words on the page",
  then press "Copy About us text" and paste the result here to make it permanent.
*/
const ABOUT = {
  tagline: "Our music reviews for the semester, all in one place.",
  title: "Hi, we're Group 2",
  text: [
    "Hi! We're Group 2 from IDS 121.15i, Section L. There are nine of us, and our music tastes are all over the place. Put our playlists side by side and they barely overlap, which is honestly what made this project fun.",
    "For our final project, each of us wrote a review. Most of us picked an album (one of them is even a live album), and one of us reviewed a live concert tour. We put all of them together here, so expect a bit of everything. Click a name below to read that person's review.",
    "About the design: we wanted the site to feel like the year-end music recaps everyone posts, so we went with a deep plum background and warm sunset colors: orange, coral pink and golden yellow. The bright colors and the album covers on every card are there to make it easy to scroll through and pick what to read. The whole group had a say in how it looks, from the colors down to the words on this page."
  ],
  writersTitle: "The writers",
  bios: {
    "Miguel Yu": "",
    "Althea Yap": "",
    "Kacey Dela Rosa": "",
    "Keziah Marie Circulado": "",
    "Nikki Angchua": "",
    "Sophia King": "",
    "Yana Duterte": "",
    "John Baptist Maglaque": "",
    "Mateo Severino": ""
  }
};

/*
  WELCOME POP-UP: shows when the page loads. Set WELCOME = null to turn it off.
  Each step has a title and text. Keep it short.
*/
const WELCOME = {
  title: "Hi, Dr. Francisco!",
  intro: "Welcome to Loud Nine, Group 2's music blog for IDS 121.15i. Here's a quick guide to getting around.",
  steps: [
    { title: "Start with About us", text: "Meet the nine of us and read about the idea behind the blog and its design. Everything here was a group effort, from the reviews to the look of the page." },
    { title: "Scroll down for the reviews", text: "The reviews are at the bottom of the page. You can also click a writer's name to see only their review." },
    { title: "Listen while you read", text: "Every review has Spotify and YouTube buttons that take you straight to the music we wrote about." },
    { title: "Click See more", text: "This opens the full review with its references, plus a player so you can listen to the work right there." }
  ],
  aboutButton: "Go to About us",
  closeButton: "Start exploring",
  tabLabel: "Guide"
};

const REVIEWS = [
  {
    type: "album",
    writer: "John Baptist Maglaque",
    artist: "Kanye West",
    title: "The Life of Pablo",
    headline: "The Different Sides of Kanye in The Life of Pablo",
    genre: "Hip-hop",
    date: "2026-12-06",
    spotify: "https://open.spotify.com/album/7gsWAHLeT0w7es6FofOXk1",
    youtube: "https://www.youtube.com/playlist?list=OLAK5uy_kPR4FKADrZ1hZftipUfdMuBIup-mumHHE",
    image: "https://i.scdn.co/image/ab67616d0000b2732a7db835b912dc5014bd37f4",
    credit: "Cover art: The Life of Pablo (G.O.O.D. Music / Def Jam, 2016), designed by Peter De Potter. Image via Spotify.",
    sources: [
      "Leight, E. (2016, May 13). Chance the Rapper explains why Kanye West dropped the name SWISH. The FADER.",
      "Malpas, J. (2022). Hans-Georg Gadamer. In E. N. Zalta (Ed.), The Stanford encyclopedia of philosophy (Spring 2022 ed.).",
      "Starling, L. (2016, February 16). Kelly Price talks Kanye West’s The Life of Pablo: It’s “a street parable”. The FADER.",
      "West, K. (2016). The life of Pablo [Album; 20-track version]. G.O.O.D. Music; Def Jam Recordings."
    ],
    summary: "How The Life of Pablo jumps between faith, sex, fame and loneliness, and why those clashing moods end up being the point of the album.",
    review: `A prayer opens Kanye West’s The Life of Pablo. A few minutes later, the album moves into a verse about sexual desire. These shifts establish a musical self-portrait that allows contradictory emotions to share the same space. Released in 2016, the album finds much of its appeal in that freedom. Its individual songs offer distinct listening experiences while contributing to a broader picture of the artist presented through the music.

The recording process provides some context for this variety. Chance the Rapper recalled that the project expanded during their collaboration, with several songs completed close to release. “Ultralight Beam” was initially intended to close the album before becoming its opening track (Leight, 2016). Such changes suggest that the work developed through collaboration, with its shape remaining open as new ideas emerged. Kelly Price’s account offers further insight into its direction. She explained that West wanted a church feeling on “Ultralight Beam” and described the album as encompassing difficult experiences alongside the possibility of redemption (Starling, 2016).

That possibility takes musical form in “Ultralight Beam.” Its spacious arrangement gives the vocals room to develop, allowing the repeated phrase “I’m tryna keep my faith” to sound like an effort that requires support (West, 2016, track 1). As the choir enters, the appeal becomes communal. Kelly Price’s forceful delivery brings urgency, while Chance the Rapper’s verse introduces a warmer confidence. The voices approach belief differently, giving the song a sense of people finding strength together. Even as the arrangement grows fuller, its emotional weight remains rooted in the uncertainty expressed by the refrain. The song is also rewarding simply for the way those performances interact. The movement between the solo voices and choir gives it a gradual sense of arrival. Its uplifting quality grows from the arrangement itself, making the spiritual theme something the listener can hear taking shape.

“Father Stretch My Hands Pt. 1” carries that energy into a different setting. The gospel sample gives way to a forceful beat, and Kid Cudi’s melodic hook provides an immediate point of recognition. Its warmth helps hold together the shift from devotional language to West’s explicit verse. That transition can be heard as an expression of desires existing alongside religious aspiration. The song captures the excitement of being pulled toward something, even when that impulse complicates the beliefs introduced by the opener. Its rhythmic force makes this tension enjoyable as a musical experience (West, 2016, track 2).

“Famous” brings public identity further into view. Rihanna’s smooth singing gives the opening a measured quality before West’s rapping pushes the track toward confrontation. His claims about celebrity suggest a desire to control how his importance is understood. The production keeps that confidence moving through changes in vocal texture, especially when the later sampled passage redirects the song’s momentum (West, 2016, track 4). These changes give it an appeal that extends beyond its provocative subject matter. The arrangement continually offers something new to follow, allowing the track to express the pleasure of commanding attention as well as the insistence behind it.

A brief interruption comes with “I Love Kanye.” The absence of instrumental backing places his imitation of familiar complaints directly in focus. Its humor reveals an awareness that the public has helped create a recognizable character around him, one he can also perform and exaggerate (West, 2016, track 9).

“Real Friends” then gives the question of recognition a more personal weight. Its muted keyboard figure leaves space around the vocals, while the measured beat allows the recurring question “How many of us?” to linger (West, 2016, track 12). The delivery sounds worn down, suggesting that being widely known offers little certainty about being understood. Yet West also acknowledges his own absence from relationships. This admission gives the song depth because the distance he describes involves his own choices. The production supports that reflection by keeping attention on the voice. Heard beside “Famous,” the song expands the album’s treatment of success, showing how the desire for recognition can coexist with difficulty maintaining closeness.

These connections become clearer through Gadamer’s Fusion of Horizons. Understanding involves an encounter between the listener’s existing expectations and the work, through which those expectations can be reconsidered (Malpas, 2022). Someone approaching the opening as a promise of consistently devotional music may hear the next song as a departure. Price’s account provides another context, allowing faith to be understood as something carried through an imperfect life. Likewise, hearing “Real Friends” alongside “Famous” complicates the confidence of the earlier performance. The songs invite an interpretation that develops through their relationships, with each new mood changing how another can be understood. “Saint Pablo” brings this reflective quality to the close of the 20-track version. West’s extended verses give his concerns about public judgment room to unfold, while Sampha’s singing adds a searching tone. The exchange between their performances returns the album to spiritual questions with the weight of the intervening songs behind it (West, 2016, track 20).

The album’s emotional variety gives its self-portrait depth. Memorable performances make the songs rewarding individually, while their changing moods reveal connections across the larger work. The Life of Pablo remains compelling because it gives these different sides of its central voice room to be heard.`
  },
  {
    type: "album",
    writer: "Althea Yap",
    artist: "Cameron Winter",
    title: "Live at Carnegie Hall",
    genre: "Folk",
    date: "2026-12-04",
    spotify: "https://open.spotify.com/album/5FjFRlo7diqzHNpVz5wJCt",
    youtube: "https://www.youtube.com/playlist?list=OLAK5uy_nehtGs9b8-V6IfVpMYnwUMJHyTDapC0qY",
    image: "images/winter-carnegie-cover.jpg",
    credit: "Live at Carnegie Hall album cover (2026). Bandcamp.",
    sources: [
      "Cameron Winter at Carnegie Hall Film Trailer. (n.d.). IMDb. https://www.imdb.com/title/tt44879019/",
      "Carnegie Hall. (2026, February 2). A snapshot of American music history at Carnegie Hall. https://www.carnegiehall.org/Explore/Articles/2026/02/11/Carnegie-Hall-American-Music-History",
      "Copeland, M. (2026, August 25). Variety. Variety. https://variety.com/2026/film/news/paul-thomas-anderson-cameron-winter-janus-films-criterion-1236842042/",
      "Empire, K. (2025, December 4). Cameron Winter: the voice of a new generation. The Observer. https://observer.co.uk/music/pop/article/cameron-winter-the-voice-of-a-new-generation",
      "Evans, L. (2026, October 6). The Sold-Out Crowd at Cameron Winter's Carnegie Hall Performance. The Wall Street Journal. https://www.wsj.com/arts-culture/music/cameron-winters-live-at-carnegie-hall-review-flying-solo-on-a-hallowed-stage-0030c07a",
      "Jonze, T. (2025, May 6). 'People think I've gone crazy': indie sensation Cameron Winter on leaving crowds in tears with his wild lyrics and supernatural voice. The Guardian. https://www.theguardian.com/music/2025/may/06/cameron-winter-geese-interview-indie-sensation",
      "Live at Carnegie Hall Album Cover. (2026, October 9). Bandcamp. https://cameronwinter.bandcamp.com/album/live-at-carnegie-hall",
      "Rolling Stone. (2019, December 8). The 27 Club: A Brief History. Rolling Stone. https://www.rollingstone.com/culture/culture-lists/the-27-club-a-brief-history-17853/robert-johnson-26971/"
    ],
    summary: "A look at Cameron Winter's piano-only show at Carnegie Hall, and whether one solo album is enough to call him the voice of a generation.",
    review: `It's impossible to write about Cameron Winter's Live at Carnegie Hall without bringing attention to the theatrics surrounding it. The album was recorded at a one-night only concert at the prestigious Carnegie Hall, where acclaimed classical and symphonic artists have performed. The view from that stage has been shared by Leonoard Bernstein, Jon Batiste, Bob Dylan, and Frank Sinatra (Carnegie Hall, 2019).

On December 11, 2025, Cameron Winter, the 23-year-old frontman of Geese—the rock band that suddenly took the world by storm with their 2025 record, Getting Killed, received the very same view. The rockstar took the stage, adorned with only a grand piano and a microphone.

It was to be filmed by director Paul Thomas Anderson, who was mere months away from receiving the Best Picture Oscar for One Battle After Another. The concert film was then picked up by prestigious film distributors, Criterion and Janus Films, for screening on 35mm film (Copeland, 2026).

[image: images/winter-carnegie-trailer.jpg | Cameron Winter at Carnegie Hall Film Trailer]

"Dead at 23" was the subtitle to the film. It brings to mind the 27 Club, the group of highly regarded artists who all died at 27 years old (Rolling Stone, 2019). It's a phrase that speaks to stunted potential. It speaks to the way Winter is spoken about from the release of his 2024 solo album, Heavy Metal, which has writers tripping over their feet to call him the "voice of a generation" (Empire, 2025). He admitted that his father did not expect success for the album, saying, "Do whatever you want. But you may find out why most people don't just do whatever they want" (Jonze, 2025). With this performance, the question shifts to a matter of legacy: Can Cameron Winter truly be the voice of a generation with only one album?

Live at Carnegie Hall is expertly mixed to capture every slam of the piano keys and every holler that comes from Winter's notoriously monotonous yet loud and grating voice—a voice reminiscent of a priest's. Listen to the album on any speaker and you will hear the piano possess Winter's body to move right towards the higher keys and left towards the lower keys. When his voice becomes louder in tracks like 'Try As I May', his voice suddenly appears distant, like he is leaned away from the mic.

With these stripped-down versions of Winter's songs, there's a heightened focus on the lyrics he sings. The musical writing he is praised so highly for makes use of vivid imagery that makes Winter sound far older than he is as he mixes references to history and religion with modern life. He makes references to religion in 'Emperor XIII in Shades', through the lyric, "It was a long day for Jesus and a quiet night in California." The references continue in 'If You Turn Back Now' as he laments the push-and-pull of a romantic relationship, invoking the devil as he sings mournfully, "The devil will argue, he will beg you to stay. But I belong to him who gave me away."

Winter's lyrics are also tongue-in-cheek and playful in a way. The song that opens Live at Carnegie Hall, 'It All Fell in the River', reads like a children's book. Winter recounts his belongings falling into the river, forcing him to return home. By the third utterance of the titular line, Winter makes a realization about letting go, marking the moment of realization: "It all fell in the river, and I didn't ooh! then. But I'm ooh!-ing now."

'$0', one of the most popular tracks off Heavy Metal, starts with a quiet and slow piano. It's a solemn track that repeats generally depressing lyrics, "You're making me feel like a zero dollar man," is a line he repeats through labored monotonous belts that he squeaks through at times. The track hits a climax as Winter feverishly hits the piano keys and repeatedly yells out, "God is real! God is actually real!" Just when you think it has dragged on for too long, that he must have some ironic detachment from the phrase to keep saying it so passionately, the playful nature of his other lyrics is both referenced and shot down, "I'm not kidding this time. I think God is actually for real... I wouldn't joke about this. I'm not kidding this time."

Winter plays the piano expertly and allows its sound to fill the spaces where other instruments take their place on the original versions of these tracks. At times, his playing gives no indication that these other instruments were ever there to begin with. The romantic strings in 'The Rolling Stones' are replaced with a dreamy piano intro. Its original interlude contained robotic voices and echoes of Winter's own noises. At Carnegie Hall, Winter replaces this interlude with one that sounds more sprightly. He then continues with repeatedly playfully hitting two keys repeatedly, to the delight of the audience.

[image: images/winter-carnegie-crowd.jpg | The Sold-Out Crowd at Cameron Winter's Carnegie Hall Performance]

'Love Takes Miles', the most upbeat and pop-like track off Heavy Metal, is originally accompanied by punchy percussion and bass that give the song a whimsical and playful feeling. In its absence, the upbeat chorus is replaced with the high keys of Winter's piano that become more intense with the second chorus and bridge.

In a sense, Live at Carnegie Hall shows Cameron Winter having his cake and eating it too. When Bob Dylan went electric in the 60s, he was met with ridicule from the folk scene. We live in a time where a young rockstar, having skyrocketed into fame so quickly, can turn to folk and be met with prestige. Live at Carnegie Hall does not answer to Winter's alleged generational talent. It shows how Winter brings his rockstar attitude into the solemnity and realness of the folk ballad.`
  },
  {
    type: "album",
    writer: "Nikki Angchua",
    artist: "TWICE",
    title: "Formula of Love: O+T=<3",
    headline: "Review of TWICE - Formula of Love: O+T=<3",
    genre: "K-pop",
    date: "2026-12-04",
    spotify: "https://open.spotify.com/album/5052Ip89wdW8EGdpjEpNeq",
    youtube: "https://www.youtube.com/playlist?list=OLAK5uy_mW7fzKBaEEbLHmQwAqTA76SOcqAgOZPjk",
    image: "images/twice-formula-of-love-cover.jpg",
    credit: "Formula of Love: O+T=<3 album cover. © 2021 JYP Entertainment.",
    footnotes: ["Jung-Joo, L. (2026, May 26). Twice wins best female K-pop artist at AMAs - The Korea Herald. The Korea Herald. https://www.koreaherald.com/article/10756191"],
    summary: "A track-by-track look at all 16 songs on TWICE's funk and disco-inspired third album, and how well each one works.",
    review: `TWICE is a nine-member South Korean girl group that debuted on October 20, 2015, and has earned multiple Korean award-show wins, including multiple Daesangs (Grand Prizes) and a historic win as the first K-pop girl group to take home Best Female K-Pop Artist at the American Music Awards in 2026[^1]. TWICE has transitioned away from their original cute and youthful concept towards a more mature, yet still energetic one. They are not by any means a rookie in the Korean pop scene when they released their album, Formula of Love: O+T=<3, their third studio album since debut in 2021. It focuses on the funky and groovy side of K-pop music, but still reflects the K-pop culture of never sticking too closely to one genre, offering some variety of song genres and styles with a total of 16 tracks on the album.

### 1. SCIENTIST

The main track on the album that they promoted during its release that reminisces the group’s cute and youthful roots, following a theme of a mature crush, as the song is a blend of deep house and dance-pop with 80s synth beats, that give it a bit of a cutesy vibe with a funky beat. However, it seamlessly blends the low-pitched, almost spoken, verses, to the pre-chorus build-up, to the funky bops of the chorus, to the raps, and back to the bridge and final chorus, with relaxed, deep-toned vocals that focus on blends and highlighting each member in their parts. The song doesn’t have drastic highs and lows, which makes it very mellow and allows more focus on the dance performance itself, however, it affects the song’s potential as a funky dance-pop song, making it seem flat without the accompanying choreography, but it is still a catchy song that you would play as a “pick-me-up” with its upbeat funk.

### 2. MOONLIGHT

Moonlight is an groovy disco-pop song, that focuses on the '80s nostalgia, tropical disco vibes, marimba leads, and percussion, perfect as a tropical summer song that plays during the evening. It features a low vocal tone that builds into the catchy chorus, but avoids building up too much as the song focuses on consistency, setting a scene like a song you would play as background music in a movie. It’s a nice song, but it’s also not a song I would put on loop for a week.

### 3. ICON

Icon is an all english dance-pop song that features synth-pop track that deviates from the funk, with reggae-pop that focuses on themes of confidence, empowerment, and being yourself. The song focuses more on the beats using rap and spoken lyrics, that builds to the full confidence anthem of the chorus that really encapsulates the “iconic” vibe they were going for. The instrumentals are relatively simple and focuses on the “head-bop” factor, mostly there for supporting the beats of the song, which makes it translate well to a dance-song, as performed in their concerts.

### 4. CRUEL

Written by Dahyun, one of the TWICE members, is a dance-pop track with strong disco-pop and '80s-inspired sound elements. It features seamless melodies, and builds up into an “anti-drop,” where it uses a minimalist, subverted chorus to surprise the audience that focuses on the bass and beat, which adds to the grooviness of the song. The vocals of this song tend to go high, with the members using falsettos, but are supported by the violin melodies in the background, making it fit well with the sleekness of the instrumental and bass.

### 5. REAL YOU

REAL YOU, written by TWICE member Jihyo, took the funky-groove of the album to the max, focusing on disco-pop, providing an upbeat song that would take you straight to the dance floor. While the majority of the song is high-energy and groovy, there is a small break in the bridge that almost seems like a space of reflection, mirroring the theme of showing your true self, but also serves as a build up for the final chorus to break the repetitiveness of the song.

### 6. F.I.L.A (Fall In Love Again)

F.I.L.A. features more synth, and groovy basslines to build that funk instrumental. It’s a song that really encapsulates disco-pop, with the handclaps and dance beats. The vocals balancing between soft vocals in the verses, deep rap tones, and powerful vocals in the chorus.

### 7. LAST WALTZ

LAST WALTZ takes inspiration from the famous Tchaikovsky's "Waltz of the Flowers" and blends it with the genres of latin pop, trap, and hip-hop. The track takes advantage of the emotional aspect of anger and breaking free, giving the sense of a relationship ending, and the singer being done with the other person. It provides some dynamics, using soft vocals and raps, to break up the powerful vocals, though this breaks up the flow and sometimes the changes feel abrupt, it really brings in a nice storytelling and emphasizes the anger and emotions.

### 8. ESPRESSO

ESPRESSO is a very cool and sleek song that blends R&B and hip-hop with disco-pop. The variety of the low whisper vocals and building funky beats, really makes the high and powerful vocals shine. It’s a song that excludes confidence, while being classy and mature.

### 9. REWIND (알고 싶지 않아)

REWIND is a R&B ballad with lo-fi that provides an emotional performance about moving on from a breakup. The calm vocals, paired with the swing rhythm really sells the feeling of regret, but not being able to do anything about it. The song rarely deviates, except for the key change in the final chorus, which does wonders in showing frustration, then moving back to the original key to show acceptance as the singer is calming down.

### 10. CACTUS (선인장)

CACTUS is written and composed by TWICE member Jihyo, a ballad with pop-rock elements, thus the vocals being the focus of this song. The calmer and softer vocals of the verses do well in building up to the stronger vocals of the chorus, emphasized by the soft-rock instrumental. The theme of the song asking for help (“save me”), and companionship is nicely paired with the vocal melodies of the members, which elevate the meaning conveyed.

### 11. PUSH & PULL (Jihyo, Sana, Dahyun)

Returning to the funk and groove of the album, PUSH & PULL is a unit song featuring 3 of the members that blends city pop, dance-pop, and disco-pop. The song encapsulates the playfulness of the lyrics, with trumpets and vocals sung in a teasing tone. Although the song does well in highlighting each of the 3 members, it might also translate to being a bit disconnected from each parts, especially in the raps. However, it also adds more dynamic to the song, and doesn’t interrupt the party-ready vibe of the song.

### 12. HELLO (Nayeon, Momo, Chaeyoung)

HELLO is the second 3 member unit track in the album, blending dance pop and hip-pop. It’s rap heavy and relies heavily on the delivery of the vocals to hit, which the members did do well in, but it’s lacking in variety in the rap parts, and the key stays relatively the same. However, the use of vocals in the pre-chorus as a build-up does nicely as a break.

### 13. 1, 3, 2 (Jeongyeon, Mina, Tzuyu)

1, 3, 2 is the last unit track in the album that leans towards reggae-pop, with some funk undertones. The track comes off as mature, with strong and catchy vocals and harmonies that brings out emotions of regret. Out of all the songs in the album, this track has the most uniqueness, while still staying true to the funk-grove theme of the album.

### 14. CANDY

CANDY is a pop, and disco-pop blend that uses an upbeat tempo with a catchy hook. The background provides an acoustic, raw feel, yet blends well with the funky base, that supports the dreamy vocals that emphasize the romance aspect of the lyrics.

### 15. The Feels

The Feels is an all-english, disco-pop and dance-pop that feels vibrant and colourful, using bubbly, high energy instrumentals that pull you in with catchy lyrics. The song uses strong vocals, using harmonies and adlibs for build-ups towards the chorus, which encapsulating the excitement of a teenage crush.

### 16. SCIENTIST (R3HAB Remix) (TWICE, R3HAB)

The final track in the album is a remix of the title track, SCIENTIST, that brings a stronger house-pop genre to the song. Unfortunately, the fast beats of the remix with the slow vocals sometimes seem like it’s clashing with each other, however, in the parts where there are no vocals, the instrumental does well in encapsulating the funk and groove of the track with the trumpets, and the final chorus had a very nice build-up where the vocals and the instrumentals worked well together.`
  },
  {
    type: "album",
    writer: "Miguel Yu",
    artist: "Taylor Swift",
    title: "folklore",
    genre: "Indie folk",
    date: "2026-12-04",
    spotify: "https://open.spotify.com/album/2fenSS68JI1h4Fo296JfGr",
    youtube: "https://www.youtube.com/playlist?list=OLAK5uy_nWgO-2lNMsx90439Yx0xTWCGIktUc74e8",
    image: "images/folklore-cover.jpg",
    credit: "Taylor Swift – folklore Album Cover",
    sources: [
      "Mapes, J. (2020, July 27). Taylor Swift: Folklore album review. Pitchfork. https://pitchfork.com/reviews/albums/taylor-swift-folklore/",
      "Strauss, M., & Minsker, E. (2020, July 24). Taylor Swift releases new album folklore: Listen and read the full credits. Pitchfork. https://pitchfork.com/news/taylor-swift-releases-new-album-folklore-listen-and-read-the-full-credits/"
    ],
    summary: "Why folklore's quiet sound and made-up characters still feel personal, from the cardigan, august and betty love triangle to the songs that start to blur together.",
    review: `Taylor Swift's folklore, released in July 2020, takes a much quieter direction compared to her earlier pop albums. The album uses soft piano, acoustic guitar, gentle percussion, and layered vocals to create a relaxed and melancholic sound. What I particularly enjoy about folklore is its storytelling. Even though some songs follow fictional characters, the emotions behind them feel familiar and relatable. It feels like listening to different people's memories, with some stories bringing back feelings that listeners may have experienced themselves.

One of the most interesting parts of the album is the connection between "cardigan," "august," and "betty." Together, the three songs tell the story of a teenage love triangle from three different perspectives. I like how listeners have to piece together what happened through each character's version of events. Among the three, "august" is my favourite. Its dreamy instrumentals and steady rhythm capture the feeling of looking back on a summer romance that was never meant to last. The song has a nostalgic quality that makes it feel like remembering something you wish could have lasted longer.

[image: images/folklore-era.jpg | Taylor Swift in the folklore era, representing the stories of cardigan, august, and betty.]

The album's production also deserves attention. Most of its songs use relatively simple arrangements, allowing Taylor's vocals and lyrics to stand out. In "cardigan," the repeating piano and gentle percussion create a melancholic atmosphere that fits the song's theme of remembering a past relationship. "exile," featuring Justin Vernon of Bon Iver, takes a different approach by using two contrasting voices. Taylor's softer vocals blend with Vernon's deeper voice, making the song sound like two people trying to understand a relationship that has already fallen apart. Their overlapping vocals add to the feeling that neither person is really listening to the other.

Another track worth mentioning is "mirrorball." Its shimmering instrumentals give it a dreamy sound, while the lyrics explore insecurity and the pressure to meet other people's expectations. I find the contrast interesting because the song sounds light and delicate despite its more vulnerable message. It also feels especially fitting for Taylor, whose public image and personal life have always been under attention.

Released during the COVID-19 pandemic, folklore was created remotely with collaborators Aaron Dessner and Jack Antonoff (Strauss & Minsker, 2020). Its reflective sound and themes of loneliness, relationships, and memories suited a time when many people were spending more time alone.

[image: images/folklore-long-pond.jpg | Taylor Swift recording and performing songs from folklore during The Long Pond Studio Sessions.]

The album can also be understood through Hans-Georg Gadamer's concept of the Fusion of Horizons. This idea explains how people interpret art through their own experiences and perspectives. For example, even if Taylor wrote "august" from a fictional character's point of view, listeners can connect the song to their own relationships or memories. Its meaning can therefore be different for every person who listens to it.

While I enjoy the album, some of its tracks can sound quite similar because of the consistent use of soft instrumentals and melancholic melodies. This can make certain songs blend together, especially when listening to the entire album in one sitting. Still, I think this consistency helps create the atmosphere that makes folklore recognizable. Overall, it is an album I keep coming back to because of its storytelling and emotional songwriting. I like how Taylor can make fictional situations feel personal, even when they have nothing to do with my own experiences. For me, folklore feels like remembering something that may never have happened to me, yet somehow still feels familiar.`
  },
  {
    type: "album",
    writer: "Kacey Dela Rosa",
    artist: "Olivia Rodrigo",
    title: "you seem pretty sad for a girl so in love",
    headline: "Cupid Must Have Terrible Aim: The Bittersweet Romance of Olivia Rodrigo",
    genre: "Pop",
    date: "2026-12-04",
    spotify: "https://open.spotify.com/album/3WZZF72ihlKPZBS4zSsNHl",
    youtube: "https://www.youtube.com/playlist?list=OLAK5uy_n-ILXqnNS71YHbWdlXOaQ_jx9d1l_8C2I",
    image: "https://i.scdn.co/image/ab67616d0000b2735cf234eeb7a2edf44bf64a46",
    credit: "you seem pretty sad for a girl so in love album cover. Image via Spotify.",
    sources: [],
    summary: "How Olivia Rodrigo's third album splits into a giddy half and a sad half, and why its messier take on love makes it more interesting than a typical love album.",
    review: `Love has a rather impressive public relations team. It is sold to us in grand gestures, rose-colored afternoons, and the promise that finding the right person will somehow make everything else fall into place. But what happens when the person you love becomes both your favorite part of the day and the reason you cannot sleep at night? In you seem pretty sad for a girl so in love, Olivia Rodrigo seems determined to investigate this inconvenient little contradiction. Her third studio album is not quite a celebration of romance, nor is it another straightforward collection of heartbreak anthems. Instead, it explores the strange territory between loving someone and slowly losing yourself in the process. Cupid, apparently, has terrible aim.

An intriguing element of this record is the way in which it reflects this contradiction. Continuing to collaborate with producer Dan Nigro, Rodrigo expands on her previous predominantly pop punk sound, and incorporates a variety of genres including new wave, synth-pop, alternative and acoustic music. The record has a dreamlike quality to it, as if it were from a ‘coming of age’ movie; however, unlike many films of this genre, it does not appear that the protagonist is yet aware that there is no definite happy ending. Throughout the record, Rodrigo skillfully contrasts light, upbeat music with a more anxious mood. Various instruments, including guitar, synths, piano and strings are used to convey different emotions. Despite the often love-themed, beautifully melodic music, there appears to be an underlying implication that although love can be wonderful, it is not always as straightforward as it may seem.

This duality is emphasised by the record’s two sectioned halves. The initial seven tracks, labelled as Girl So in Love, explore the exhilaration which accompanies new love. Rodrigo effectively elevates everyday experiences into a movie-like narrative, and imbues even the most minute elements of attraction with a sense of magic. Much like new lovers often do, the lively music and heavenly vocals reflect an illogical positive attitude, despite an individual’s complete lack of outstanding achievements and yet somehow still managing to feel like the most fascinating person in the world. In contrast, “honeybee” is a more subdued track, and is centred around feelings of tenderness and caring. Nevertheless, even these apparently simple songs about love still hint at a level of reliance. Rodrigo’s joy appears so inextricably bound up with another person that it can at times be challenging to ascertain where true loyalty ends and a lack of self-identity begins.

As the album progresses, however, the positive tint on the album soon begins to wane. The track ‘purple’ effectively reflects the combination of two people’s identities in a relationship. Complicated vocal harmonies are accompanied by driving and incessant instrumentation to form a seductive yet uneasy atmosphere. Similarly, one can become so caught up in someone that their personal wants and needs can start to become less distinct. Although at first this can feel close and affectionate, it can later become stifling. Musically, this is a highly effective way to convey the paradox of a relationship which may appear lovely on the surface, but is in fact far more intricate in reality.

Rodrigo’s lyrical content is especially moving throughout the second section of the album, You Seem Pretty Sad. Unlike previously, the album moves away from its typically upbeat and love orientated theme to adopt a mood of greater melancholy. Accompanied by an acoustic guitar melody, this track then intensifies as stronger drum beats and growing string lines are incorporated. In a similar fashion, Rodrigo’s voice transitions from a subdued tone to almost a pitifully expressive style. Importantly, it is understood that although someone may have genuine feelings for another, their love is not always sufficient to mend all of that person’s issues. Significantly, although love is often likened to medicine, this track is aware of its inadequacies. Occasionally, those in possession of the ‘medicine’ simply do not have the ability to heal.

Furthermore, the track "what's wrong with me," includes Robert Smith from The Cure. Alongside being a compelling addition to the track, his inclusion enhances the overall mood of sadness. The ethereal synth background combined with Rodrigo and Smith’s differing vocal styles effectively convey the confusion which can occur within a problematic relationship. Rodrigo’s vocals appear progressively more unsure, and Smith’s voice successfully accentuates the track’s subdued sense of despondency. Interestingly, these two very different musicians have successfully merged their styles and created a blend of both delicacy and subdued desolation in relation to themes of love.

Perhaps the most affecting piece of music is the final track titled ‘cigarette smoke.’. Starting acoustically, it then progresses into an increasingly elaborate soundscape and resembles the fading away of a previously comforting environment. Rodrigo analyses her experience in a relationship post-breakdown. As well as mourning for someone else, she also recognises the unpleasant reality that relationships can sometimes conclude for insufficiently bad reasons. Unlike many other love stories, there is neither an epic act of infidelity which facilitates hatred of past experiences, nor an easy scapegoat to direct one’s fondness towards with ill will. Rather, there exists only the regret at having cared for somebody who no longer wanted to. As the music becomes more elaborate, so too does Rodrigo’s voice, and thus the track exerts a cathartic quality. However, in contrast to a traditional ending, Rodrigo’s strong vocal delivery suggests that the conclusion is more of an unresolved query.

Despite a few areas where the album reiterates themes and where progression between sections might have been further considered, overall it remains largely successful. Occasionally, the production does not quite match the strength of the lyrical content. Nonetheless, these issues do not detract greatly from the album’s highlights. Indeed, by analysing and discussing the more unsavoury aspects of love, it can be argued that the record possesses an element of maturity which sets it apart from a typical love themed album.

Although she is so in love, it appears that our protagonist does recognise a common theme that is often absent from love songs– that although people can show you affection, they may not always understand you. Likewise, even if someone is in love with you, this does not always result in happiness for you. Rather than illustrating love as an idyllic place, Rodrigo shows how it can simultaneously invigorate and confuse someone. Perhaps Cupid should take some tuition in archery! Nonetheless, Rodrigo has provided us with much more captivating material than an ideal love narrative. She has shown that frequently the most enchanting songs are inspired by relationships which have not functioned as well as hoped`
  },
  {
    type: "album",
    writer: "Mateo Severino",
    artist: "Maroon 5",
    title: "Songs About Jane",
    genre: "Pop rock",
    date: "2026-12-04",
    spotify: "https://open.spotify.com/album/7gGcnUEEQgIMV2JRwVQbrF",
    youtube: "https://www.youtube.com/playlist?list=OLAK5uy_miihNoza4ukqBJAhVKTs5i7mX8cRtjoZo",
    image: "https://i.scdn.co/image/ab67616d0000b273fb869ab46e93e7069c67134f",
    credit: "Songs About Jane album cover. Image via Spotify.",
    sources: [],
    summary: "A walk through Maroon 5's debut and how it mixes funk grooves and pop rock with songs about messy relationships, from “Harder to Breathe” to “Sweetest Goodbye.”",
    review: `Artists focus on making their albums memorable through catchy songs or emotional hooks; Maroon 5’s debut album, Songs About Jane, manages to do both. Released in 2002, this twelve-track album combines pop rock, funk, and R&B influences to create a sound that is upbeat, energetic, yet smooth, emotional, and sometimes melancholic. The album explores an emotionally expressive side beyond the catchy popular singles; it delves into the nuances of romantic relationships, talking about attraction, frustration, regret, and the difficulty of letting someone go. What makes Songs About Jane so effective is how Maroon 5 balances these emotions and musical styles to create a relatable and enjoyable listening experience about realistic, complicated relationships without losing its emotional depth.

The album starts off strong with sharp, heavy-sounding guitar riffs and a catchy drumbeat. “Harder to Breathe” steps away from the soft and sentimental vibes of what is expected in a complicated relationship and instead focuses on the frustration and impatience of the couple, putting us straight into the climax before reaching the falling action of the breakup. Adam Levine’s aggressive vocal delivery and tone really help define the energetic rhythm of the song and express the emotional exhaustion and turmoil being faced. This brings up the idea of a song being able to sound upbeat and high-energy while the emotions behind it are uncomfortable.

This brings the album to its second track, “This Love.” One of the bigger hits of this album, it continues to balance between the emotional conflict and the groovy, funky musical aspect. The song contains an interesting funky guitar rhythm with a more prominent bassline. The repetitive, catchy groove was so recognizable that it turned into the pop-rock hit it was. Levine’s vocals, again, were the highlight of this track, moving smoothly between the more melodic phrases and the forceful expressions, giving the song a feeling of confidence yet vulnerability. Rather than making a slow, gloomy, melancholic heartbreak anthem, Maroon 5 returns to catchier, upbeat yet emotional, edgy lyrics.

The album then follows through with the funky guitar work and the restless rhythm in “Shiver”, which is complemented by the quick and sharp groove of Levine’s singing. Skipping ahead to track 5, “Tangled” feels like a more subdued and melodic version of “Shiver.” Both songs have really funky guitar riffs that are catchy and different from the normal straightforward beat that is expected in pop songs. The songs sound like they convey emotional uncertainty while still experimenting with different musical moods.

This then brings us back to track 4, “She Will Be Loved.” Probably the most notable of the songs on this album, it completely shifts gears from the funky and experimental restless rhythms of the other songs on this album and focuses on a more emotional track. The guitar is arranged in a more gentle, consistent manner, and Levine’s vocals take center stage, creating a feeling of longing. The atmosphere in this song completely shifts the mood of the album, from the rough, edgy heartbreak to a more emotionally invested yearning mood.

This atmosphere is carried into “Must Get Out” and “Sunday Morning,” the 2nd most listened-to song on the album. This shows how Maroon 5 can masterfully create contrasting moods, from the escapism of “Must Get Out” to the relaxed, warm yearning of “Sunday Morning.” This also shows the crazy range they have as a band to jump from those upbeat tracks earlier on to the more sentimental pieces. Everything about “Sunday Morning” feels relaxing and warm, keeping audiences listening to it constantly as they relate to the idea of falling in love this type of way.

As the album progresses, “Secret,” “Through with You,” and “Not Coming Home” return to the tension and uncertainty that characterize its earlier songs. “Secret” feels restrained and intimate, while “Through with You” carries a sharper sense of frustration. “Not Coming Home” brings the album’s relationship-centered themes back into focus. Together, these songs reinforce the impression that Songs About Jane is less concerned with presenting romance as an ideal experience and more interested in exploring its contradictions. Love can be exciting, comforting, exhausting, and disappointing, sometimes within the same relationship.

The album closes with “Sweetest Goodbye,” which combines the album's softer melodic qualities with the funky grooves to show that separation from relationships is not black and white and is more of a spectrum. Its slower pace yet rockier sound gives listeners the vibe of all the previous songs as a whole, sharing its emotional uncertainty overall. Maroon 5 chooses to close the album in a different atmosphere from the rest of the songs, giving that sense of closure yet leaving it open to interpretation.

All in all, Songs About Jane and Maroon 5’s debut album succeeded in establishing their musical identity. It feels both accessible to listen to and so relatable, expressive, and unique. Its pop-rock aspects mixed with funk, and especially Adam Levine’s vocals, give Songs About Jane a distinct charm. Maroon 5 excels in creating atmospheres that emotionally attach to the listeners, be it the more perplexing and uncomfortable emotions or the melancholic yearning for exciting love. Through its musical versatility and recognizable sound, Maroon 5 creates a debut album that will remain iconic as one of the most well-known debut albums of all time.`
  },
  {
    type: "album",
    writer: "Keziah Marie Circulado",
    artist: "The Beatles",
    title: "Abbey Road",
    headline: "Something Whole at the End: The Beatles' Abbey Road",
    genre: "Rock",
    date: "2026-12-04",
    spotify: "https://open.spotify.com/album/0ETFjACtuP2ADo6LFhL6HN",
    youtube: "https://www.youtube.com/playlist?list=OLAK5uy_m2pWyg-txDMGdNNiHtjorZVRbrVg_Ihxo",
    image: "images/abbey-road-cover.jpg",
    credit: "Abbey Road album cover (Apple Records, 1969).",
    sources: [],
    summary: "How a band close to breaking up made one of its most complete-sounding albums, from “Come Together” to the long medley on side two.",
    review: `There is something almost ironic about Abbey Road: an album made by a band nearing its end that sounds, at its best, remarkably whole. Released in September 1969, it was the last album The Beatles recorded together. By this point, their personal and creative differences had become increasingly difficult to ignore. Yet the album does not sound like a group simply going through the motions. Its greatest achievement is how it brings together contrasting musical styles, individual songwriting voices, and unfinished ideas into a listening experience that feels deliberate and complete. Rather than hiding the tensions surrounding the band, Abbey Road makes them part of what gives the music its meaning.

The opening track, “Come Together,” immediately establishes this distinctive character. John Lennon’s vocal is relaxed, almost conversational, while Paul McCartney’s bass line and Ringo Starr’s drums create a groove that feels both steady and slightly unpredictable. The syncopated rhythm gives the song its forward movement without making it sound hurried. Even the unusual lyrics seem to follow the music’s logic more than a conventional narrative. The effect is intriguing: the listener is drawn into the song through its sound before being asked to make sense of its words. The bass and drums are not simply providing accompaniment; their interaction establishes the character of the entire performance. It is a confident opening, but not an overwhelming one. The Beatles establish their musical identity through restraint.

“Something” offers a different kind of confidence. George Harrison’s melody is immediately memorable, but its emotional effect comes from the way the arrangement allows the melody to breathe. His vocal delivery is restrained and vulnerable, while the guitar solo extends the melody rather than interrupting it. The guitar almost becomes another voice, expressing what the lyrics leave unsaid. Meanwhile, the strings provide a warm, sustained background without overpowering the vocal. The arrangement creates a balance between intimacy and grandeur, allowing the song to become emotionally expansive without losing its personal quality.

Harrison’s contribution also makes the album’s creative dynamics worth considering. The Beatles are often remembered through the Lennon-McCartney songwriting partnership, but “Something” demonstrates how Harrison’s writing had developed into an equally compelling artistic voice. Its presence on the album is not merely a welcome change in songwriter; it expands the emotional and musical range of the record. The song’s success comes partly from the fact that Harrison does not have to imitate the styles of his bandmates to belong within the album.

The contrast between “Something” and “Maxwell’s Silver Hammer” is particularly revealing. Where Harrison’s song is intimate, McCartney’s is theatrical and unsettling. Its jaunty, music-hall arrangement and cheerful melody accompany lyrics about a murderer, creating a disturbing contrast between musical mood and subject matter. McCartney’s almost innocent vocal delivery makes the violence sound strangely ordinary. The piano, bright percussion, and anvil-like strikes reinforce the song’s playful character, while the lyrics continually undermine it. The song can feel excessive in its repetition and theatricality, but that excess is also what makes it memorable. Its cheerful sound does not soften the disturbing subject; it makes the contrast harder to ignore.

This movement between musical identities continues throughout the album. “Oh! Darling” draws on the expressive traditions of rock and roll and blues, with McCartney delivering a raw, strained vocal that contrasts with the more controlled performances elsewhere. His vocal dynamics are especially prominent: the gradual increase in intensity gives the impression of someone reaching the limits of their emotional composure. The piano accompaniment and backing harmonies reinforce its nostalgic sound, but the vocal keeps the song from becoming a simple imitation of an earlier musical era. Meanwhile, “Here Comes the Sun” offers a brighter, more delicate sound through Harrison’s acoustic guitar and gently shifting rhythmic patterns. Its alternating time signatures give the song a subtle sense of movement, reflecting the feeling of emerging from a difficult period into something more hopeful. The contrast between the two songs shows how the album can move between different musical traditions without losing its identity.

The second side is where this variety becomes something more ambitious. Its long medley is often discussed as the album’s defining achievement, and for good reason. The individual songs do not necessarily share a single subject or narrative. Lennon himself described them as unfinished songs that had been put together without a connecting thread. Yet the medley makes their differences feel purposeful. Its coherence comes not from every song saying the same thing, but from how the arrangement guides the listener from one musical idea to the next.

“You Never Give Me Your Money” establishes this principle through its changing musical sections. It begins with a melancholic piano passage before moving into a brighter, more rhythmically energetic section. The shift in mood is not simply a change of tempo or instrumentation; it changes how the listener experiences the song. The opening feels reflective and uncertain, while the later section suggests a temporary escape from that uncertainty. The transition between these sections demonstrates how musical form can communicate an emotional progression even when the lyrics do not explicitly explain it. This movement also prepares the listener for the medley’s larger pattern of contrasts, where one musical idea gives way to another without losing the sense of a continuous work.

The transition from “Sun King” to “Mean Mr. Mustard” is a particularly effective example. “Sun King” creates a dreamy atmosphere through reverberant guitar, layered vocal harmonies, and a relaxed rhythm. The overlapping vocal lines create a rich, almost choral texture, while the spacious production gives the music a floating quality. “Mean Mr. Mustard” abruptly introduces a more playful and character-driven musical style. The transition works because the medley does not force the songs to become identical; it allows their differences to create movement. The listener is carried from one atmosphere to another, and the experience of each song is shaped by what came before it.

The medley’s emotional climax arrives with “Golden Slumbers,” “Carry That Weight,” and “The End.” “Golden Slumbers” begins with a restrained piano accompaniment before expanding into a fuller orchestral arrangement. McCartney’s increasingly powerful vocal delivery transforms the song from a quiet lullaby into something closer to a declaration. Its emotional intensity carries into “Carry That Weight,” where the collective vocals of the Beatles give the song a communal quality. The repeated refrain becomes almost physical through the weight of the instrumentation.

Then, in “The End,” the Beatles return to a more direct rock-and-roll sound. The sequence of guitar solos allows each member to contribute to the climax, while the ensemble performance recalls the energy of their earlier work. The final lyric, “And in the end, the love you take is equal to the love you make,” provides a fitting conclusion because it expresses a sentiment the album has developed musically: individual contributions become meaningful through their relationship with others.

Hans-Georg Gadamer’s concept of the Fusion of Horizons offers a useful way to understand why Abbey Road continues to resonate. For Gadamer, interpretation is not simply the recovery of what an artist originally intended. Meaning emerges through a dialogue between the work and the listener, whose own historical and personal perspective shapes how the work is understood. In Abbey Road, the listener encounters music created in a particular moment of The Beatles’ history, but also brings their own experiences of endings, change, and collaboration to the album. This does not mean that every song must be interpreted as a statement about the band’s breakup. Rather, the historical context deepens the musical experience without replacing it. The medley can be heard as an artistic response to the Beatles’ circumstances, but it can also speak to the broader experience of trying to make something meaningful out of uncertainty. The music allows these interpretations to coexist.

Ultimately, Abbey Road is compelling because it does not resolve its contradictions by eliminating them. Its different musical styles, individual performances, and changing moods remain distinct, but they are brought into a larger artistic whole. The album’s achievement is not that The Beatles were perfectly united, but that they could still create something remarkable through their differences. It is a fitting final recorded statement from a band whose greatest strength was never simply being four musicians playing together, but what happened when their individual voices became part of something larger.`
  },
  {
    type: "live",
    writer: "Yana Duterte",
    artist: "Olivia Rodrigo",
    title: "Olivia Rodrigo: GUTS World Tour",
    headline: "Spilling Her GUTS Live On Tour: Olivia Rodrigo’s Artistry Beyond Teenage Angst",
    genre: "Pop",
    date: "2026-12-04",
    spotify: "https://open.spotify.com/playlist/7FQnF0H6oanI9MgXKg07nO",
    youtube: "https://www.youtube.com/watch?v=FuRVynENwhk&t=415s",
    image: "https://i.scdn.co/image/ab67616d0000b273e85259a1cae29a8d91f2093d",
    credit: "GUTS album cover (2023). Image via Spotify.",
    sources: [
      "Petrusich, A. (2024, April 15). Olivia Rodrigo’s relatable superstardom on the guts tour. The New Yorker. https://www.newyorker.com/magazine/2024/04/22/guts-tour-olivia-rodrigo-music-review",
      "Wood, M. (2024, February 24). Olivia Rodrigo “guts” world tour: 21 Is a thrill to believe in. Los Angeles Times. https://www.latimes.com/entertainment-arts/music/story/2024-02-24/olivia-rodrigo-guts-world-tour-opener-review"
    ],
    summary: "How Olivia Rodrigo’s GUTS World Tour moved between pop-punk and slow ballads, and how a crowd singing every word turned her personal songs into something shared.",
    review: `With sold out shows spanning from more than 20 countries across America, Europe, Asia, Australia, and South America, Olivia Rodrigo brought her GUTS World Tour that lasted from February 2024 to July 2025, delivering a cathartic performance that went beyond the usual expectations of a pop concert. Known for her authentic songwriting and distinct blend of pop, alternative rock, and pop-punk influences, Rodrigo has established an artistic identity inspired by the intricacies of growing up. Through her emotionally charged vocals, dynamic instrumentation, and theatrical stage production and presence, The GUTS World Tour translated the versatile themes explored in her albums SOUR (2021) and GUTS (2023) into a shared experience, both universally and musically. The performance demonstrated how music can transform personal experiences into a collective cathartic expression of emotion.

Rodrigo’s ability to move between contrasting musical styles without losing the integrity of her performance was one of the concert’s greatest strengths. Songs such as “bad idea right?” and “ballad of a homeschooled girl” showcased her energetic approach to pop-rock through electric guitars, lively percussion, and upbeat rhythms. On the other hand, ballads such as “drivers license,” “traitor,” and “making the bed” highlighted her ability to communicate melancholically through a slower pacing and more restrained vocal delivery. These shifts in dynamics made the concert less repetitive in style and more versatile. This was similarly recognized by Mikael Wood of the Los Angeles Times, who praised Rodrigo’s ability to explore both guitar-driven pop-punk and piano balladry while maintaining strong live vocals (Wood, 2024). Even so, the contrast between the dynamics of these musical styles occasionally made the transitions between upbeat and slow performances feel abrupt. However, the difference between the dynamics ultimately strengthened the concert by reflecting the emotions that are central to Rodrigo’s songwriting, the shift between insecurity and confidence, rage and sadness, and humor and heartbreak.

Her live vocals were specifically effective in communicating these contrasting emotions. Rodrigo allowed the lyrics and natural qualities of her voice to convey the emotional weight of each song rather than just simply relying on elaborate vocal runs or curated production. This was particularly evident in her more intimate performances of “drivers license” and “teenage dream,” the slow music build-up intensified the song’s underlying message on the anxiety of growing older, expectations, and the fear of the uncertainties life has to offer. However, this intimacy was challenged by the liveliness of the audience. Amanda Petrusich of The New Yorker observed that the audience sometimes sang too loudly that it overpowered Rodrigo’s vocals (Petrusich, 2024). While this collective participation showed the audience’s connection to her music, it also raised questions about the balance between audience engagement and the artist’s live performance. Nevertheless, this interaction was part of what made the concert cathartic, wherein the audience was not merely listening to the music but actively engaging with the emotions expressed.

In a particular way, there is a Fusion of Horizons that takes place between Rodrigo and her audience, as her personal experiences and emotions become universal with those of the listeners. One of the most meaningful aspects of the live concert was how it unravels the relationship between the artist’s personal experiences and the audience’s interpretation of the music. Rodrigo’s songs originate from her personal experiences of heartbreak, insecurity, frustration, and self-discovery, but their meanings are not confined to her own circumstances. When performed live, these songs encounter the experiences of thousands of listeners, allowing each person to see a fraction of themselves in the music. The audience’s collective singing of “drivers license” and “good 4 u,” for instance, showed how deeply personal narratives could be something that is shared universally. While this level of participation competed with the performer’s vocals, it also illustrated the connection her songwriting had established with its listeners.

This connection further explains why Rodrigo’s music resonates beyond its category as teenage pop or heartbreak anthems. Although her lyrics frequently explore youthful relationships and the ups and downs that go with it, she addresses experiences that are not only exclusive to teenage experiences alone. Songs like “pretty isn’t pretty” confront the pressures of beauty standards and self-comparison, while “making the bed” explores the uncomfortable realization of one’s responsibility for placing oneself in overwhelming situations. Musically, Rodrigo’s combination of accessible pop melodies and rock influences reinforces this emotional honesty. The contrast between catchy, energetic arrangements and vulnerable lyrics create an interesting atmosphere in which listeners are able to sing along with enthusiasm while still being emotionally vulnerable.

Finally, since it balanced musical performance, theatrical presentation, and emotional connection efficiently, Olivia Rodrigo's GUTS World Tour succeeded in delivering an experience that exceeded expectations. While certain moments could have benefited from greater vocal prominence, this limitation did little to lessen the overall effectiveness of the concert. Rodrigo was able to show that her appeal extends beyond catchy melodies and relatable lyrics, as it lies in her ability to make personal emotions feel seen without simplifying their complexities. By bringing together the varying sounds of SOUR and GUTS, she presented an evolving painting of growing up, one that embraces uncertainty, imperfection, and emotional contradiction. The concert's greatest achievement was not simply allowing audiences to hear songs they already loved sonically, but giving those songs new meaning through the experience of hearing and singing them together.`
  },
  {
    type: "album",
    writer: "Sophia King",
    artist: "Ethel Cain",
    title: "Preacher’s Daughter",
    genre: "Americana",
    date: "2026-12-05",
    spotify: "https://open.spotify.com/album/3WmujGwOS0ANHkJRnMH6n8",
    youtube: "https://www.youtube.com/playlist?list=OLAK5uy_mMfMT6VbKezAsB0ZOMJKO4XAlkbC5B2fE",
    image: "https://i.scdn.co/image/ab67616d0000b273ccd1887cc78b0bd55f54bbe1",
    credit: "Preacher’s Daughter album cover (2022). Image via Spotify.",
    sources: [],
    summary: "How Ethel Cain’s Preacher’s Daughter tells one dark Southern Gothic story from the first track to the last, and why it pays off if you listen patiently.",
    review: `Ethel Cain’s unique style of Americana and indie is a quite rare sound in today’s world where pop takes over. All of Ethel Cain’s albums revolve around a cinematic narrative exploring themes of religious trauma, abuse, and life in rural America. The story peaks specifically in the album Preacher’s Daughter, which is precisely why I chose this album as my main focus. The album makes use of piano, electric and acoustic guitar, drums, together with harmonicas, tambourines, and several voice layers. This combination of sounds greatly contributes to the storyline and creates a folk-like disposition while still subtly maintaining the characteristics of modern music.

Each song is a combination of brilliant lyricism perfectly expressing emotions and narratives. One thing that's unique about Preacher's Daughter is that each of its tracks is like a chapter in a larger narrative. The album is based on the fictional character, Ethel Cain, a young woman who grew up in a very religious southern family before leaving home to pursue a new life. In the course of the album, she chronicles her trials of love, despair, violence and finally tragedy. The literature is clearly Southern Gothic, reflecting the themes of religion, poverty, isolation and generational trauma. Without full knowledge of the story, the songs seem to convey a feeling of uneasiness and emotional weight, giving the impression of watching a film.

The album begins with “Family Tree (Intro)” and sets the tone with its dark and religious tone. With the acoustic guitar and Ethel Cain's layered vocals, it has an almost church-like feel to it. The sound of her voice is far away and almost ghostly, like it’s been recorded from a distance, from memory. The album also contains one of the more positive songs, “American Teenager,” one of my favorites. In a way, it's a typical coming-of-age pop song with bright synths, energetic drums and catchy chorus. Yet, it's the lyrics which offer a more sinister take on the American experience, including violence, religion, and the alienation of the youth. The good-natured production is a great contrast for me as the emotion of the song is so hard to hear with such a happy production. It shows the skill that Ethel Cain has in arranging music to produce irony and provide an additional layer of meaning to her story.

The sound of the album is gradually more atmospheric and emotional as it goes on. One of the best examples of this is “A House in Nebraska.” This song is seven minutes long and starts with a simple piano arrangement with Ethel Cain's soft and intimate voice. The song builds and builds in instrumentation, until the electric guitars and drums come in for a bigger sound. The progression is subtle, and the emotions in the lyrics are quite similar to the desire to have a past reality, or to go to a place that is no longer there. For me personally, this is one of the most moving songs on the album due to the music building up in such a natural way without sacrificing intimacy.

One of the tracks to note is “Gibson Girl”, which provides a more dissonant, and in a way more ambient sound. The overall mood is dark, with the bass lines being prominent and the electronic sounds and repetitive beats adding to the sense of unease. There's also a change in the sound of Ethel Cain's vocals throughout the song, with some moments being more restrained and other moments being more dramatic. This change in tone is indicative of the album's themes of vulnerability, exploitation, and seeking affection in toxic relationships. Ethel Cain makes the production feel uncomfortable, and allows the listener to feel some of the tension that exists in the story.

It is in the emotional climaxes found in “Sun Bleached Flies,” one of the most beautiful compositions on the album, that the album comes to its most emotional moments. The arrangement is focused on the piano, with layers of harmony and a progressive instrumental build, it evokes a sense of reflection and acceptance. The song is somewhat hopeful, while still being quite sad at the same time, as opposed to the darker atmosphere of the earlier songs. Ethel Cain is dealing with issues of faith, forgiveness and the hope for peace in spite of suffering. One of her most appealing aspects is her voice, singing these lyrics with sincerity and exhaustion. The song has a religious flavor to it, which brings together the imagery introduced at the start of the album, and it's almost as if it's a prayer.

Lastly, there's one of the most haunting moments on “Strangers”. The slow progression and instrumentation of its atmosphere let the listener sit with the weight of the story. In this song, the delivery from the vocals, especially Ethel Cain's, suggests resignation and sadness. There are also references to other moments in the lyrics that link back to earlier moments in the album, which will reward the listeners that followed closely. The closing tracks are good, and leave a lasting impression, which is why the whole album seems like one single tragedy, rather than just a series of songs.

In conclusion, Preacher's Daughter is a remarkable piece of music as a vehicle of story. Ethel Cain's music is a blend of Americana, folk, indie rock and ambient, and has a retro mood to it that's more than a little disturbing. The aesthetics of her songwriting, vocal delivery and production choices create a unique vibe that is always present throughout the album. I don't think every listener will be into this but I feel these are the parameters which should give the desired effect that Ethel Cain wants to achieve. It's an album that needs patience, for the more you listen, the more you can appreciate the emotion. I feel it is especially incredible that it brings me so many pictures and feelings to mind which I can feel, just by listening to the song. Preacher's Daughter will stick with you after you've finished the record and is a film-like music experience in style.`
  },
];
