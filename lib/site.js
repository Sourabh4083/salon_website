// Everything specific to this business lives here. To reuse the project for
// another store, this file and lib/catalog.js are the two to edit.
//
// Fields marked TODO are empty until the real details are supplied. The UI
// hides anything that is empty (no phone button without a phone number), so
// nothing made-up is ever shown to customers.

export const site = {
  name: "Blue Heaven Wighub & Unisex Salon",
  shortName: "Blue Heaven Wighub",
  wordmark: "Blue Heaven",
  strapline: "Wighub & Unisex Salon",
  tagline: "Wigs, wig care and salon in Raipur",
  description:
    "Wigs for women and men, hair patches, toppers and extensions at our shop in Raipur, plus wig shampoo, adhesives, tapes, caps and tools to order online.",

  // The one public address. Canonical tags, the sitemap and share links use it.
  url: "https://www.blueheavenwighub.in",

  // `whatsapp` is digits only with country code; `phone` is how it is displayed.
  phone: "+91 89623 79721",
  whatsapp: "918962379721",
  // Second number on the menu card, for calls.
  altPhone: "+91 97557 37321",
  address: "1st Floor, Above Mahaveer Thali\nNew Timber Market Road, Jail Road\nNear Fafadih Chowk, Raipur\nChhattisgarh 492001",
  landmark: "1 km from Raipur railway station",
  // The same address split up for search engines. Keep the two in step.
  postalAddress: {
    street: "1st Floor, Above Mahaveer Thali, New Timber Market Road, Jail Road, Near Fafadih Chowk",
    city: "Raipur",
    region: "Chhattisgarh",
    postalCode: "492001",
    country: "IN",
  },
  // The shop's own Google Maps listing: `mapUrl` opens it, `mapEmbed` is the
  // src of the iframe from Maps > Share > Embed a map.
  mapUrl: "https://www.google.com/maps?cid=5435197922534450881",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.2274244926316!2d81.63532296737043!3d21.255521077878615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a28ddff9c087913%3A0x4b6db3b6b09b66c1!2sBLUE%20HEAVEN%20-%20Wig%20hub%20%26%20Unisex%20Salon!5e1!3m2!1sen!2sin!4v1791118521594!5m2!1sen!2sin",
  // `opens` and `closes` are the same times in 24-hour form, for search engines.
  hours: [{ days: "Every day", time: "10:30 am to 8:00 pm", opens: "10:30", closes: "20:00" }],
  // Instagram usernames, without the @.
  instagram: ["blueheavenwighub_salon", "blueheaven_unisex_salon"],

  gstin: "22HKQPK6687C1ZQ",
  // Prices entered in admin already include GST at this rate.
  gstRate: 0.18,

  shipping: { freeAt: 999, fee: 49 },

  // One sentence each, shown on product pages when filled in. The full
  // wording is on the policy pages (app/refund-policy, app/shipping-policy).
  returnsText: "All sales are final. We do not accept returns or exchanges.",
  // TODO: add the usual delivery time once it is known.
  deliveryText: "",

  // Photos at the top of the home and salon pages, two each. Shop photos only,
  // under /public/images. `position` picks the part that stays in view.
  heroPhotos: {
    home: [
      { src: "/images/wig-ombre-blonde.jpg", alt: "Long ombré blonde wig on a display head" },
      { src: "/images/products.jpg", alt: "Hair and skin care products on the shop shelves" },
    ],
    salon: [
      { src: "/images/haircut.jpg", alt: "Stylist cutting a client's hair", position: "60% 40%" },
      { src: "/images/salon-hero.jpg", alt: "Stylist with a client on the Blue Heaven salon floor", position: "66% 50%" },
    ],
  },

  // Shown in the photo gallery on the salon page, never in the product catalog.
  gallery: [
    { src: "/images/wig-ombre-blonde.jpg", alt: "Ombré blonde wig on display", width: 960, height: 1280 },
    { src: "/images/salon-floor-1.jpg", alt: "Stylists working with clients on the salon floor", width: 1280, height: 960 },
    { src: "/images/haircut.jpg", alt: "Stylist cutting a client's hair", width: 960, height: 1280 },
    { src: "/images/wig-emerald.jpg", alt: "Emerald ombré wig", width: 960, height: 1280 },
    { src: "/images/brand-wall.jpg", alt: "Blue Heaven branded wall inside the salon", width: 1599, height: 899 },
    { src: "/images/salon-floor-2.jpg", alt: "Styling stations inside the salon", width: 1280, height: 960 },
    { src: "/images/products.jpg", alt: "Professional hair and skin products on the shelves", width: 960, height: 1280 },
    { src: "/images/pedicure-corner.jpg", alt: "Pedicure and manicure corner", width: 1280, height: 960 },
  ],
};

// Linked from the footer and from the side of every policy page.
export const policies = [
  { label: "Terms and conditions", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
  { label: "Refund and cancellation", href: "/refund-policy" },
  { label: "Shipping policy", href: "/shipping-policy" },
  { label: "Contact us", href: "/contact" },
];

export const gstPercent = Math.round(site.gstRate * 100);

/** wa.me link with a prefilled message, or null when no number is set. */
export function whatsappLink(message = "") {
  if (!site.whatsapp) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}

/** tel: link for a number (the main one by default), or null when it is empty. */
export function phoneLink(number = site.phone) {
  if (!number) return null;
  return `tel:${number.replace(/[^\d+]/g, "")}`;
}
