/*
  TAKE TEN: ALL THE CONTENT LIVES IN THIS FILE
  =============================================
  To add a review, copy one of the { ... } blocks below, paste it into the list,
  and change the text. Keep the quotes "like this" and the comma after each block.

  Fields:
    type      "album", "track" or "live"
    writer    the writer's name, spelled exactly as in WRITERS below
    artist    the artist or band
    title     album title, track title, or the name of the show/event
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

  When the real reviews are in, change SAMPLE to false to remove the "sample" banner.
*/

const SAMPLE = true;

// Shows the "Edit design" button so visitors can try their own colors, fonts and layout.
// Their changes only affect their own browser. Set to false to hide the button.
const DESIGN_EDITOR = true;

const WRITERS = [
  "Miguel Yu",
  "Althea Yap",
  "Jillian Lee",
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
    "Take Ten is where the ten of us put the music reviews we wrote for class. Each of us reviewed one album, one live performance, and two songs from two different albums. We all listen to pretty different stuff, so expect a bit of everything.",
    "We didn't give ratings. We just wrote about what we heard and what we thought of it. The color tells you what kind of review it is, and you can tap a name to see just that person's reviews."
  ],
  writersTitle: "The writers",
  bios: {
    "Miguel Yu": "",
    "Althea Yap": "",
    "Jillian Lee": "",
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
    type: "live",
    writer: "Jillian Lee",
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
  {
    type: "live",
    writer: "John Baptist Maglaque",
    artist: "Various",
    title: "Campus Battle of the Bands",
    genre: "Rock / pop",
    date: "2026-12-01",
    focus: ["Tightness", "Stage presence", "Dynamics"],
    sources: ["Sample source: replace with the real reference, e.g. Artist. (Year). Title [Album/Track]. Label. URL"],
    summary: "Five student bands in one gym, and a closing act that played like a real unit.",
    review: `The first two bands rushed their tempos from nerves. Window Seat closed the night locked in with the drummer, used real quiet-loud dynamics, and made the long wait worth it.`
  }
];
