// Sample posts. Replace the text with your own stories.
// Body blocks: ["p", text] paragraph, ["h", text] heading, ["q", text] quote.

// Set to true when the first real post is ready.
export const BLOG_ENABLED = false;

export const posts = [
  {
    slug: "first-time-browns-peak",
    title: "First time on Brown's Peak",
    date: "2026-11-29",
    minutes: 7,
    cover: "/covers/browns-peak.svg",
    body: [
      ["p", "Sample text to show the layout. Brown's Peak is the tallest of the Four Peaks you can see from almost anywhere in Phoenix, which is a fun hook for the story."],
      ["h", "Why this one"],
      ["p", "Explain how you picked it: seeing it from campus every day, a friend's suggestion, or wanting a real challenge close to Tempe."],
      ["h", "The scramble"],
      ["p", "The last stretch is a steep rock chute. Describe what it felt like, who you went with, and the moment you reached the summit."],
      ["q", "From the top, Phoenix looks small for once."],
      ["h", "Tips if you go"],
      ["p", "Add your own advice here: when to start, how much water to bring, and what you wish you'd known."],
    ],
  },
  {
    slug: "colorado-road-trip",
    title: "Thin air and blue lakes: Colorado road trip",
    date: "2026-10-12",
    minutes: 11,
    cover: "/covers/colorado.jpg",
    body: [
      ["p", "Sample text to show the layout. Replace it with your own words."],
      ["h", "Getting there"],
      ["p", "Write about the drive up from Arizona: the long empty stretches, the first time the mountains show up on the horizon, and where you stopped for the night."],
      ["h", "The hike"],
      ["p", "Fresh snow on the peaks, trees turning gold, and a lake so blue it looked edited. Talk about how the altitude felt and how long the climb took."],
      ["q", "Every switchback felt like the last one. It never was."],
      ["h", "Worth it?"],
      ["p", "Close with what the view was like from the top and whether you'd go back."],
    ],
  },
  {
    slug: "california-road-trip",
    title: "Chasing the coast: my California road trip",
    date: "2026-08-22",
    minutes: 9,
    cover: "/covers/california.svg",
    body: [
      ["p", "Some sample text to show the layout: a week, a borrowed car, and a playlist that ran out by day two. This is a placeholder until you write the real story."],
      ["h", "The plan (that we didn't follow)"],
      ["p", "We had a list of every stop: San Diego, LA, Big Sur, San Francisco. By the second morning we'd already traded half of it for wherever the next good view was."],
      ["h", "Highway 1"],
      ["p", "Cliffs on one side, ocean on the other, and fog that came and went every few miles. Describe the stretch that stuck with you most here."],
      ["q", "Some roads are worth driving slowly."],
      ["h", "What I'd do differently"],
      ["p", "Fewer hours in the car each day, more time at each stop. Add your own lessons and a few photos from the trip."],
    ],
  },
];

export const formatDate = (iso) =>
  new Date(iso + "T12:00:00").toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

export const getPost = (slug) => posts.find((p) => p.slug === slug);
