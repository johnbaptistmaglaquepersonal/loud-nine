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

const SAMPLE = true;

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
    "For our final project, each of us picked one of three options to review: an album, two tracks from two different albums, or a live performance. We put all of them together here, so expect a bit of everything. Click a name below to read that person's review.",
    "About the design: we wanted the site to feel like the year-end music recaps everyone posts, so we went with a dark page and bright colors. Each color stands for one kind of review (blue for albums, pink for tracks, green for live performances), so you can tell them apart at a glance. The whole group had a say in how it looks, from the colors down to the words on this page."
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
    { title: "Scroll down for the reviews", text: "The reviews are at the bottom of the page. You can filter them by album, track or live performance, or click a writer's name to see only their reviews." },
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
    sample: true,
    type: "album",
    writer: "Miguel Yu",
    artist: "Glass Harbor",
    title: "Low Tide Radio",
    genre: "Dream pop",
    date: "2026-12-05",
    sources: [
      "Sample source: Glass Harbor. (2026). Low Tide Radio [Album]. Example Records.",
      "Sample source: Doe, A. (2026, March 3). Glass Harbor talk about Low Tide Radio. Example Music Magazine. https://example.com/glass-harbor"
    ],
    summary: "A foggy, patient record that is best heard on a late bus ride home.",
    review: `The synths sit far back in the mix, so every song sounds like it is coming from a radio in the next room.

The middle stretch drags a little, but the closing track is the best thing the band has made.`
  },
  {
    sample: true,
    type: "live",
    writer: "Sophia King",
    artist: "The Lindens",
    title: "The Lindens at the Roxy",
    genre: "Folk",
    date: "2026-12-04",
    focus: ["Vocals", "Harmonies", "Sound mix"],
    sources: ["Sample source: replace with the real reference, e.g. Artist. (Year). Title [Album/Track]. Label. URL"],
    summary: "Three voices, one microphone, and harmonies tighter than on the record.",
    review: `The vocal blend was the star: they gathered around a single mic and still kept every part clear.

The guitar was slightly buried in the first few songs until the mix was fixed, and the slowed-down encore showed how well they listen to each other.`
  },
  {
    sample: true,
    type: "track",
    writer: "Kacey Dela Rosa",
    artist: "KORA KORA",
    title: "Night Market",
    album: "Soft Machines",
    genre: "Electronic",
    date: "2026-12-03",
    sources: ["Sample source: replace with the real reference, e.g. Artist. (Year). Title [Album/Track]. Label. URL"],
    summary: "A soft, looping track that works in the background and still rewards close listening.",
    review: `The beat barely changes, but small details keep arriving: a vocal chop here, a new synth layer there. It is the clearest highlight of Soft Machines.`
  },
  {
    sample: true,
    type: "album",
    writer: "Keziah Marie Circulado",
    artist: "June Avenue",
    title: "Rust & Honey",
    genre: "Soul",
    date: "2026-12-03",
    sources: ["Sample source: replace with the real reference, e.g. Artist. (Year). Title [Album/Track]. Label. URL"],
    summary: "Warm horns and slow grooves. A Sunday-morning record with a few real surprises.",
    review: `June Avenue keep things simple and let the band breathe. The surprise is the string arrangement on the last two songs, which turns a nice record into a memorable one.`
  },
];
