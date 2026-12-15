export const shop = {
  name: "Brimday",
  tagline:
    "Small-batch specialty coffee, roasted fresh in Portland and delivered to your door.",
  shippingThreshold: 45,
  shipping: 5,
  story:
    "Brimday started in 2018 with a borrowed drum roaster and a Saturday stall in North Portland. We wanted the coffee at our kitchen table to taste as good as the first cup at the market.",
  roasting:
    "Today we roast in 12-kilo batches on Mondays and Thursdays and ship the next morning. Each bag carries the date we roasted it.",
};
export const guides = [
  [
    "Pour-over",
    "20 g · 3 min",
    1,
    "Rinse the paper filter. Add 20 g of medium-fine coffee and wet with 60 g of water just off the boil. Wait 40 seconds. Pour in small circles until you reach 320 g. Aim for a total time of 3 minutes.",
  ],
  [
    "French press",
    "30 g · 4 min",
    2,
    "Combine 30 g of coarse grounds with 500 g of hot water. Stir once. After 4 minutes, skim the foam, push the plunger down slowly and pour out the entire batch.",
  ],
  [
    "Espresso",
    "18 g · 25–30 sec",
    0,
    "Start with 18 g of finely ground coffee. Distribute evenly, tamp level and stop at 36 g of espresso. Aim for 25–30 seconds. If it runs too fast, grind finer.",
  ],
] as const;
export const coffees = [
  {
    id: 0,
    name: "Morning Club",
    roast: "Medium",
    origin: "Brazil + Colombia",
    notes: "Milk chocolate, hazelnut, mandarin",
    price: 18,
    color: "#fff6b9",
    badge: "Best seller",
    description:
      "Our house blend pairs a nutty natural from Minas Gerais with a bright washed lot from Huila. A round, sweet cup that holds up to oat milk.",
  },
  {
    id: 1,
    name: "Golden Hour",
    roast: "Light",
    origin: "Ethiopia",
    notes: "Peach, honey, jasmine",
    price: 22,
    color: "#d2edff",
    badge: "Single origin",
    description:
      "A washed coffee from Yirgacheffe with a soft floral aroma. Let your cup cool a little to bring out the ripe stone fruit.",
  },
  {
    id: 2,
    name: "Cloud Nine",
    roast: "Medium",
    origin: "Guatemala + Peru",
    notes: "Red apple, caramel, almond",
    price: 19,
    color: "#d2edff",
    badge: "New",
    description:
      "A silky blend of high-grown washed lots. Gentle apple acidity gives way to a sweet caramel finish, especially in a press.",
  },
  {
    id: 3,
    name: "Night Shift",
    roast: "Dark",
    origin: "Sumatra",
    notes: "Dark cocoa, molasses, cedar",
    price: 20,
    color: "#fff6b9",
    badge: "Single origin",
    description:
      "Wet-hulled coffee from the Gayo highlands. A longer roast builds a dense chocolate body and a hint of smoke.",
  },
  {
    id: 4,
    name: "Wild Bloom",
    roast: "Light",
    origin: "Kenya + Ethiopia",
    notes: "Blackcurrant, raspberry, rose",
    price: 23,
    color: "#fff6b9",
    badge: "Seasonal",
    description:
      "Bright berry notes from Nyeri meet the floral sweetness of a natural from Guji. Try it flash brewed over ice.",
  },
  {
    id: 5,
    name: "Slow Motion",
    roast: "Decaf",
    origin: "Colombia",
    notes: "Cocoa, pear, brown sugar",
    price: 19,
    color: "#d2edff",
    badge: "Decaf",
    description:
      "A sugarcane process removes the caffeine while keeping the honeyed sweetness of this lot from Huila. Our choice after dinner.",
  },
  {
    id: 6,
    name: "After Hours",
    roast: "Dark",
    origin: "Brazil + Peru",
    price: 18,
    notes: "Fudge, walnut, black cherry",
    color: "#d2edff",
    badge: "New blend",
    description:
      "A slow roast brings out the sweetness of natural Brazilian beans. A washed Peruvian lot adds a dry walnut finish. Try it as a short double shot.",
  },
  {
    id: 7,
    name: "Still Water",
    roast: "Decaf",
    origin: "Mexico",
    price: 21,
    notes: "Vanilla, plum, cacao",
    color: "#fff6b9",
    badge: "Decaf",
    description:
      "This water-processed lot from Chiapas opens with plum and finishes with soft vanilla. A good match for a paper filter and a late breakfast.",
  },
];
export const grinds = [
  "Whole bean",
  "Pour-over",
  "Drip",
  "Espresso",
  "French press",
];
export const reviews = [
  [
    "Mira K.",
    "The hazelnut really comes through in a flat white. I used to add syrup, but this one is sweet enough on its own.",
  ],
  [
    "Jules P.",
    "We split a pot over breakfast. By the second cup it tasted like peach tea with honey.",
  ],
  [
    "Nico R.",
    "My first French press without a bitter finish. That apple note surprised me.",
  ],
  [
    "Edie B.",
    "Big cocoa flavor even with a generous splash of milk. I grind this one a little coarser.",
  ],
  [
    "Fern T.",
    "I brewed it straight over ice. The berry notes got even brighter.",
  ],
  [
    "Kai S.",
    "I switched to decaf for my afternoon pour-over. This tastes like a chocolate pear tart.",
  ],
  [
    "Leon A.",
    "A double shot tastes like dark chocolate with a cherry finish. It cuts through milk nicely.",
  ],
  [
    "Sam W.",
    "The vanilla comes through as it cools. My favorite after dinner.",
  ],
];
export type Coffee = (typeof coffees)[number];
