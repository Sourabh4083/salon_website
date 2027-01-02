import { site } from "@/lib/site";

const absolute = (path) => new URL(path, site.url).href;

const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/** The shop itself: address, hours and phone, as shown on the site. */
export function businessData() {
  const { street, city, region, postalCode, country } = site.postalAddress;
  return {
    "@context": "https://schema.org",
    "@type": ["HairSalon", "Store"],
    "@id": `${site.url}/#business`,
    name: site.name,
    alternateName: "Blue Heaven Wig Hub & Unisex Salon",
    description: site.description,
    url: site.url,
    logo: absolute("/images/logo.png"),
    image: [absolute("/images/salon-hero.jpg"), absolute("/images/brand-wall.jpg")],
    telephone: site.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      addressLocality: city,
      addressRegion: region,
      postalCode,
      addressCountry: country,
    },
    hasMap: site.mapUrl,
    openingHoursSpecification: site.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.dayOfWeek || WEEK,
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: site.instagram.map((name) => `https://www.instagram.com/${name}/`),
  };
}

/** The site's name, which Google shows above the link in search results. Home page only. */
export function websiteData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    alternateName: [site.shortName, site.wordmark],
    url: absolute("/"),
    publisher: { "@id": `${site.url}/#business` },
  };
}

/** One product with its current price and stock. */
export function productData(product) {
  const url = absolute(`/product/${product._id}`);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    url,
    sku: product._id,
    ...(product.description && { description: product.description }),
    ...(product.images.length > 0 && { image: product.images.map(absolute) }),
    ...(product.brand && { brand: { "@type": "Brand", name: product.brand } }),
    ...(product.color && { color: product.color }),
    ...(product.category && { category: product.category }),
    offers: {
      "@type": "Offer",
      url,
      price: product.price,
      priceCurrency: "INR",
      availability: `https://schema.org/${product.stock > 0 ? "InStock" : "OutOfStock"}`,
      seller: { "@id": `${site.url}/#business` },
      // Matches site.returnsText and the refund policy page.
      hasMerchantReturnPolicy: {
        "@type": "MerchantReturnPolicy",
        applicableCountry: "IN",
        returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
      },
    },
  };
}

/** The Home > Category > Product trail shown at the top of a product page. */
export function breadcrumbData(product) {
  return trailData([
    ["Home", "/"],
    ...(product.category ? [[product.category, `/?category=${encodeURIComponent(product.category)}`]] : []),
    [product.title, `/product/${product._id}`],
  ]);
}

/** A breadcrumb trail from [name, path] pairs. */
export function trailData(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: absolute(path),
    })),
  };
}
