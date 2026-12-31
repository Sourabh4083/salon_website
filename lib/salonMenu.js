// The salon price list, copied from the shop's printed menu card
// ("Blue heaven wighub menu.pdf"). Prices are in rupees. Spelling is
// corrected; prices are exactly as printed. The wig services are not on the
// card: the shop confirmed them separately.
//
// A null price shows "On request".
// `note` is optional small text beside the name.

const SHOULDER = "Shoulder length";

export const salonMenu = [
  {
    id: "wigs",
    title: "Wig services",
    groups: [
      {
        group: "Wigs and hair patches",
        items: [
          { name: "Wig servicing", price: 500 },
          { name: "Wig consultation and fitting", price: null },
          { name: "Hair patch fixing", price: null },
          { name: "Wig cut and styling", price: null },
        ],
      },
    ],
  },
  {
    id: "hair",
    title: "Hair",
    groups: [
      {
        group: "Haircut",
        items: [
          { name: "Basic haircut", price: 400 },
          { name: "Advance haircut", price: 700 },
        ],
      },
      {
        group: "Hair wash and styling",
        items: [
          { name: "Basic hair wash", price: 200 },
          { name: "Deep conditioning hair wash", price: 300 },
          { name: "Straight blow dry", price: 500 },
          { name: "Style blow dry", price: 800 },
          { name: "Straight ironing", price: 700 },
          { name: "Loose hair curls", price: 1000 },
        ],
      },
      {
        group: "Hair spa",
        items: [
          { name: "Normal hair spa", price: 1000 },
          { name: "Dandruff hair spa treatment", price: 1500 },
          { name: "Advance and relaxing hair spa", price: 1500 },
          { name: "Keratin hair spa", price: 1500 },
          { name: "Botox hair spa", price: 1500 },
          { name: "Argan oil hair spa", price: 2000 },
          { name: "Ayurvedic hair spa", price: 3000 },
          { name: "Moroccan oil hair spa", price: 3000 },
        ],
      },
      {
        group: "Head massage",
        items: [
          { name: "Almond oil", price: 400 },
          { name: "Olive oil", price: 400 },
          { name: "Aroma oil", price: 500 },
          { name: "Relaxing and Ayurvedic oil", price: 800 },
        ],
      },
    ],
  },
  {
    id: "colour",
    title: "Hair colour and chemical",
    groups: [
      {
        group: "Root touch-up",
        items: [
          { name: "Ammonia free", price: 1200 },
          { name: "Normal, with ammonia", price: 1000 },
          { name: "Ammonia free, boys", price: 700 },
          { name: "Normal, with ammonia, boys", price: 500 },
        ],
      },
      {
        group: "Hair colour",
        items: [
          { name: "Global hair colour", price: 3500 },
          { name: "Highlights", price: 4000 },
          { name: "Balayage", price: 4000 },
          { name: "Falayage", price: 4000 },
        ],
      },
      {
        group: "Hair chemical",
        items: [
          { name: "Hair smoothing", note: SHOULDER, price: 4000 },
          { name: "Hair straightening", note: SHOULDER, price: 4000 },
          { name: "Hair rebonding", note: SHOULDER, price: 4000 },
          { name: "Keratin protein treatment", note: SHOULDER, price: 4000 },
          { name: "Botox treatment", note: SHOULDER, price: 5000 },
          { name: "Nanoplastia treatment", note: SHOULDER, price: 8000 },
          { name: "Kera Smooth treatment", note: SHOULDER, price: 8000 },
        ],
      },
      {
        group: "Plex treatment",
        items: [
          { name: "Backajing Plex treatment", note: SHOULDER, price: 4000 },
          { name: "Chemical damage repair treatment", price: 4000 },
        ],
      },
    ],
  },
  {
    id: "men",
    title: "Men's",
    groups: [
      {
        group: "Men's haircut and beard",
        items: [
          { name: "Haircut", price: 200 },
          { name: "Beard trimming", price: 150 },
          { name: "Clean shave", price: 100 },
        ],
      },
      {
        group: "Men's hair colour",
        items: [
          { name: "Normal", price: 600 },
          { name: "Ammonia free", price: 800 },
        ],
      },
      {
        // Headed only "Hair" on the card; the shop confirmed it is premium.
        group: "Men's premium hair colour",
        items: [
          { name: "Normal", price: 600 },
          { name: "Ammonia free", price: 1000 },
        ],
      },
      {
        group: "Men's hair chemical",
        items: [
          { name: "Hair smoothing", price: 1500 },
          { name: "Hair straightening", price: 1500 },
          { name: "Keratin protein treatment", price: 1500 },
          { name: "Botox treatment", price: 1500 },
        ],
      },
    ],
  },
  {
    id: "skin",
    title: "Skin",
    groups: [
      {
        group: "Facial",
        items: [
          { name: "Mix fruit facial", price: 900 },
          { name: "Anti-tan facial", price: 2000 },
          { name: "Glovite facial", note: "All skin types", price: 1500 },
          { name: "Clari Glow facial", note: "Oily skin", price: 2000 },
          { name: "Lotus facial", price: 2000 },
          { name: "Lotus luxury facial", price: 3500 },
          { name: "O3+ facial", price: 2500 },
          { name: "O3+ luxury facial", price: 4000 },
          { name: "Kanpeki luxury facial", price: 4000 },
          { name: "Anti-ageing facial", price: 3000 },
          { name: "Casmara facial", price: 4000 },
          { name: "Hydra facial", price: 4000 },
        ],
      },
      {
        group: "Clean-up",
        items: [
          { name: "Fruit clean-up", price: 800 },
          { name: "Express clean-up, oily skin", price: 1200 },
          { name: "Express clean-up, dry skin", price: 1200 },
          { name: "Lotus clean-up", price: 1300 },
          { name: "O3+ clean-up", price: 1500 },
          { name: "Organic clean-up", price: 1000 },
        ],
      },
      {
        group: "D-Tan, Raga",
        items: [
          { name: "Face and neck", price: 599 },
          { name: "Back and neck", price: 799 },
          { name: "Full hand", price: 599 },
          { name: "Full body", price: 1999 },
        ],
      },
      {
        group: "D-Tan, O3+",
        items: [
          { name: "Face and neck", price: 799 },
          { name: "Back and neck", price: 999 },
          { name: "Full hand", price: 899 },
          { name: "Full body", price: 2999 },
        ],
      },
    ],
  },
  {
    id: "waxing",
    title: "Threading and waxing",
    groups: [
      {
        group: "Threading",
        items: [
          { name: "Upper lips", price: 20 },
          { name: "Chin", price: 20 },
          { name: "Eyebrows", price: 50 },
          { name: "Full face", price: 100 },
          { name: "Forehead", price: 20 },
        ],
      },
      {
        group: "Brazilian wax",
        items: [
          { name: "Forehead", price: 70 },
          { name: "Upper lips", price: 50 },
          { name: "Side look", price: 100 },
          { name: "Full face", price: 350 },
        ],
      },
      {
        group: "Normal waxing",
        items: [
          { name: "Hand", price: 150 },
          { name: "Full leg", price: 250 },
          { name: "Half leg", price: 150 },
          { name: "Underarms", price: 50 },
          { name: "Full back", price: 250 },
          { name: "Tummy", price: 250 },
          { name: "Full body", price: 999 },
        ],
      },
      {
        group: "Rica waxing",
        items: [
          { name: "Hand", price: 400 },
          { name: "Full leg", price: 800 },
          { name: "Half leg", price: 400 },
          { name: "Underarms", price: 100 },
          { name: "Full back", price: 800 },
          { name: "Tummy", price: 800 },
          { name: "Full body", price: 3000 },
        ],
      },
    ],
  },
  {
    id: "nails",
    title: "Nails, manicure and pedicure",
    groups: [
      {
        group: "Nail art and gel polish",
        items: [
          { name: "Nail art", note: "Per finger", price: 100 },
          { name: "Advance nail art", note: "Per finger", price: 200 },
          { name: "Gel polish, single hand", price: 300 },
          { name: "Gel polish, both hands", price: 500 },
        ],
      },
      {
        group: "Nail extensions",
        items: [
          { name: "Overlay nails", price: 1000 },
          { name: "Hard gel extension", price: 1800 },
          { name: "Soft gel extension", price: 1200 },
          { name: "Advance nail extension", price: 2500 },
          { name: "Acrylic nail extension", price: 2500 },
          { name: "Bridal nail extension", price: 5000 },
        ],
      },
      {
        group: "Manicure",
        items: [
          { name: "Normal manicure", price: 500 },
          { name: "Advance manicure", price: 800 },
          { name: "Deluxe manicure", price: 1200 },
          { name: "Luxury manicure", price: 1500 },
        ],
      },
      {
        group: "Pedicure",
        items: [
          { name: "Normal pedicure", price: 800 },
          { name: "Advance pedicure", price: 1800 },
          { name: "Relaxing pedicure", price: 2000 },
          { name: "Luxury pedicure", price: 2500 },
        ],
      },
    ],
  },
];
