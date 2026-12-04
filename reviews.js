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
    "Loud Nine is where the nine of us put the music reviews we wrote for class. Each of us reviewed one album, one live performance, and two songs from two different albums. We all listen to pretty different stuff, so expect a bit of everything.",
    "We didn't give ratings. We just wrote about what we heard and what we thought of it. The color tells you what kind of review it is, and you can tap a name to see just that person's reviews."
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
    type: "track",
    writer: "Althea Yap",
    artist: "Ves Ortiz",
    title: "Concrete Garden",
    album: "Brick by Brick",
    genre: "Hip-hop",
    date: "2026-12-04",
    sources: ["Sample source: replace with the real reference, e.g. Artist. (Year). Title [Album/Track]. Label. URL"],
    summary: "A hook you will hum all week, held back by a beat that plays it safe.",
    review: `Ortiz raps like he has something to prove, and the second verse is one of the best of the month. The production never takes a risk, though, so the track feels shorter than it is.`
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
  {
    sample: true,
    type: "track",
    writer: "Nikki Angchua",
    artist: "Pale Arcade",
    title: "Static Bloom",
    album: "Pale Arcade II",
    genre: "Shoegaze",
    date: "2026-12-02",
    sources: ["Sample source: replace with the real reference, e.g. Artist. (Year). Title [Album/Track]. Label. URL"],
    summary: "Six minutes of noise that slowly turn into the prettiest melody of the year.",
    review: `It starts as a wall of fuzz and slowly reveals a melody buried underneath. Play it loud, on headphones, start to finish.`
  },
];
