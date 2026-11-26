// Fictional product details for the Mewsentry student prototype.
const STARTUP = {
  name: "Mewsentry",
  tagline: ["Let your cat in.", "Keep the catch out."],
  pitch: "The smart cat flap that knows your cat by face and checks for a hunting souvenir before it opens.",
  hardwarePrice: "$179",
  subscriptionPrice: "$4.99",
  subscriptionCadence: "/ month"
};

// Fictional sample activity; these values are only used by the report demo.
const ACTIVITY_REPORTS = {
  today: {
    date: "Today so far · sample report",
    visits: 5,
    pauses: 1,
    busiest: "6 PM",
    chartTitle: "Today’s visits",
    chartCaption: "A few moments from Miso’s day",
    chartLabel: "Miso's door visits by time today",
    insight: "Miso made most of today’s trips around 6 PM.",
    bars: [
      { label: "6 AM", value: 0 },
      { label: "9 AM", value: 1 },
      { label: "12 PM", value: 1 },
      { label: "3 PM", value: 0 },
      { label: "6 PM", value: 2 },
      { label: "9 PM", value: 1 }
    ]
  },
  week: {
    date: "This week · sample report",
    visits: 32,
    pauses: 4,
    busiest: "Saturday",
    chartTitle: "Miso’s visits",
    chartCaption: "A little comings-and-goings chart",
    chartLabel: "Miso's door visits by day",
    insight: "Saturday was Miso’s biggest day with 7 visits.",
    bars: [
      { label: "Mon", value: 4 },
      { label: "Tue", value: 6 },
      { label: "Wed", value: 3 },
      { label: "Thu", value: 5 },
      { label: "Fri", value: 3 },
      { label: "Sat", value: 7 },
      { label: "Sun", value: 4 }
    ]
  }
};
