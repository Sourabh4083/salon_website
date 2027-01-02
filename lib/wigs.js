// Wigs and hair pieces, sold at the shop and online. They are not in the product
// catalog, so online orders are taken on WhatsApp. Prices are in rupees, as given by the shop on
// 2 January 2027, and are starting prices. Photos are of the
// shop's own pieces, except mens-hair-finish.jpg, a free stock photo from
// Shopify Burst (burst.shopify.com, free for commercial use, no credit needed).
// `sheet` is the labelled picture of every type in the range, shown whole on
// the home page and /wigs. `sheetCrop` is its first panel, cut out for the tall
// hero arches on /wigs.

export const wigRanges = [
  {
    id: "women",
    href: "/wigs/women",
    name: "Women's wigs",
    priceHeading: "Women's wig prices",
    // Full wigs first: the lowest price is for bangs, not a wig.
    priceSummary: "Full wigs from ₹15,000, hair pieces from ₹3,500",
    heading: "Women's wigs in Raipur.",
    title: "Women's wigs, toppers and extensions in Raipur",
    intro: "Full wigs, hair patches, toppers, bangs and extensions. Order online on WhatsApp, or try them at our shop near Fafadih Chowk.",
    items: [
      { name: "Full wig", price: 15000, text: "Covers the whole head." },
      { name: "Hair patch", price: 8000, text: "Covers one area and blends with your own hair." },
      { name: "Hair topper", price: 8000, text: "Adds cover and volume on the top of the head." },
      { name: "Bangs", price: 3500, text: "A fringe without cutting your own hair." },
      { name: "Hair extensions", price: 9000, text: "Add length and fullness to your own hair." },
    ],
    priceNote: "These are starting prices. The final price depends on the length of the hair.",
    photos: [
      { src: "/images/wig-layered-brown.jpg", alt: "Layered brown women's wig with a fringe on a display head" },
      { src: "/images/wig-human-hair.jpg", alt: "Long dark brown women's wig with a fringe at Blue Heaven, Raipur" },
      { src: "/images/wig-ombre-blonde.jpg", alt: "Long ombré blonde women's wig on a display head" },
      { src: "/images/wig-emerald.jpg", alt: "Long wavy women's wig in dark emerald green" },
    ],
    sheet: { src: "/images/woman_hairs.png", alt: "Women's range on display stands: full wig, hair patch, hair topper, bangs and hair extensions" },
    sheetCrop: { src: "/images/woman_hairs_full_wig.jpg", alt: "Long wavy dark brown women's full wig on a display head" },
    ask: "I would like to ask about women's wigs.",
  },
  {
    id: "men",
    href: "/wigs/men",
    name: "Men's wigs and hair patches",
    priceHeading: "Men's wig and hair patch prices",
    priceSummary: "From ₹4,000",
    heading: "Men's wigs and patches in Raipur.",
    title: "Men's wigs and hair patches in Raipur from ₹4,000",
    intro: "Men's wigs and hair patches at a range of prices. Order online on WhatsApp, or try them at our shop near Fafadih Chowk.",
    // The price points, lowest first, then the top of the range.
    steps: [4000, 6000, 8000, 10000, 12000, 15000, 18000],
    top: [20000, 40000],
    priceNote: "Tell us your budget and we will show you what is available at that price.",
    photos: [
      { src: "/images/wigs-men.jpg", alt: "Four men's wigs in different short styles on display heads", position: "12% 50%" },
      { src: "/images/mens-hair-finish.jpg", alt: "Barber finishing the back of a man's short dark hair", position: "55% 50%" },
    ],
    sheet: { src: "/images/male_hairs.png", alt: "Men's range on display stands: hair wig, hair patch, front lace hair patch, full cap wig, beard and mustache" },
    sheetCrop: { src: "/images/male_hairs_wig.jpg", alt: "Short black men's hair wig on a display head" },
    ask: "I would like to ask about men's wigs and hair patches.",
  },
];

export const wigRange = (id) => wigRanges.find((r) => r.id === id);
