import Link from "next/link";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import CategoryTiles from "@/components/CategoryTiles";
import CatalogToolbar from "@/components/CatalogToolbar";
import Pagination from "@/components/Pagination";
import HeroBand from "@/components/HeroBand";
import FactStrip from "@/components/FactStrip";
import Reveal from "@/components/Reveal";
import { getCategories, getFacets, getProducts, searchProducts } from "@/lib/products";
import WigRanges from "@/components/WigRanges";
import { site, gstPercent, whatsappLink } from "@/lib/site";
import { formateCurrency } from "@/utils/formatCurrency";
import { SUITABLE_FOR } from "@/lib/catalog";
import JsonLd from "@/components/JsonLd";
import { websiteData } from "@/lib/structuredData";

// The home page and each category are pages worth finding in Google. Searches,
// filters and sorting only rearrange the same products, so they point back to
// the plain page.
function canonicalUrl(category, page) {
  const query = new URLSearchParams();
  if (category) query.set("category", category);
  if (page > 1) query.set("page", String(page));
  // %20 rather than +, to match the links on the site and the sitemap.
  const qs = query.toString().replace(/\+/g, "%20");
  return qs ? `${site.url}/?${qs}` : site.url;
}

export async function generateMetadata({ searchParams }) {
  const sp = await searchParams;
  const category = known(await getCategories(), sp?.category);
  const page = Math.max(1, Math.floor(Number(sp?.page)) || 1);

  return {
    // With a metadataBase, Next drops the query string from a canonical on
    // "/". The canonical below is already a full address, so none is needed.
    metadataBase: null,
    alternates: { canonical: canonicalUrl(category, page) },
    // The layout's title template does not apply to the page beside it.
    title: { absolute: category ? `${category} | ${site.shortName}` : `${site.name} | ${site.tagline}` },
    ...(category && { description: `${category} from ${site.name}, Raipur. Order online or visit the salon.` }),
    ...(sp?.q && { robots: { index: false, follow: true } }),
  };
}

function SalonBand() {
  const wa = whatsappLink(`Hello ${site.wordmark}, I would like to book a salon appointment.`);
  return (
    <section className="bg-tint">
      <div className="container-x grid items-end gap-x-16 md:grid-cols-[420px_1fr]">
        <div className="arch relative mt-14 aspect-[1/1.2] w-full max-w-[420px]">
          <Image
            src="/images/haircut.jpg"
            alt="Stylist cutting a client's hair with scissors and a comb"
            fill
            sizes="(max-width: 768px) 100vw, 420px"
            className="object-cover"
            style={{ objectPosition: "60% 40%" }}
          />
        </div>
        <div className="self-center py-14">
          <h2 className="h-section text-brand">The salon is upstairs</h2>
          <p className="mt-4 max-w-[500px] text-lg">
            Haircuts, colour, facials, waxing, nails and wig services for men and women. Every price on our
            menu card is on the salon page.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/salon" className="btn-primary">See services and prices</Link>
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-outline border-brand text-brand hover:bg-brand">
                Book on WhatsApp
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Accept only values the catalog actually knows, so a hand-typed URL
// cannot put arbitrary text into the heading.
const known = (list, value) =>
  list.find((item) => item.toLowerCase() === String(value || "").toLowerCase()) || "";

export default async function Home({ searchParams }) {
  const sp = await searchParams;
  const q = typeof sp?.q === "string" ? sp.q : "";
  const category = typeof sp?.category === "string" ? sp.category : "";
  const suitableFor = known(SUITABLE_FOR, sp?.suitableFor);
  const sort = typeof sp?.sort === "string" ? sp.sort : "newest";
  const page = Number(sp?.page) || 1;

  const { colors, brands } = await getFacets();
  const color = known(colors, sp?.color);
  const brand = known(brands, sp?.brand);

  const [result, categories, all] = await Promise.all([
    searchProducts({ q, category, brand, suitableFor, color, sort, page }),
    getCategories(),
    getProducts(),
  ]);
  const isFiltering = Boolean(q || category || brand || suitableFor || color);

  const facts = [
    { title: "Free delivery", text: `On orders over ${formateCurrency(site.shipping.freeAt)}` },
    { title: "GST included", text: `${gstPercent}% is in every price` },
    { title: "Secure payment", text: "UPI, card or netbanking" },
    ...site.hours.slice(0, 1).map((h) => ({ title: `Open ${h.days.toLowerCase()}`, text: h.time })),
  ];

  const heading = q ? `Results for “${q}”` : category || brand || "All products";

  return (
    <main>
      <JsonLd data={websiteData()} />
      <HeroBand
        title="Everything your wig needs."
        text="Shampoo, adhesives, caps and tools to keep your wig or hair patch looking natural. Order online, or visit the salon for advice and fitting."
        photos={site.heroPhotos.home}
      >
        <Link href="/#products" className="btn-light">Shop all products</Link>
        <Link href="/salon" className="btn-light-outline">See salon prices</Link>
      </HeroBand>
      <FactStrip items={facts} label="Good to know" />

      {categories.length > 0 && (
        <Reveal as="section" className="container-x pt-16 sm:pt-[72px]">
          <h2 className="h-section">Shop by category</h2>
          <CategoryTiles categories={categories} products={all} active={category} />
        </Reveal>
      )}

      {/* Catalog */}
      <section id="products" className="container-x scroll-mt-20 py-20">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <h2 className="h-section first-letter:uppercase">{heading}</h2>
          <p className="text-slate-700">
            {result.total} {result.total === 1 ? "product" : "products"}
            {isFiltering && (
              <>
                {" · "}
                <Link href="/#products" className="link">
                  Clear filters
                </Link>
              </>
            )}
          </p>
        </div>

        <div className="mt-6">
          <CatalogToolbar categories={categories} colors={colors} brands={brands} />
        </div>

        {result.items.length === 0 ? (
          <div className="panel mt-10 px-6 py-16 text-center">
            <h3 className="text-2xl font-medium">
              {all.length === 0 ? "The collection is being prepared" : "Nothing matched that"}
            </h3>
            <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
              {all.length === 0
                ? "Our wig care products and accessories will appear here soon. Meanwhile, the salon is open."
                : "Try a different word, or clear the filters to see everything."}
            </p>
            <Link href={all.length === 0 ? "/salon" : "/#products"} className="btn-primary mt-6">
              {all.length === 0 ? "Visit the salon" : "See all products"}
            </Link>
          </div>
        ) : (
          <div className="mt-9 grid grid-cols-2 gap-x-5 gap-y-9 md:grid-cols-3 lg:grid-cols-4">
            {result.items.map((product, index) => (
              <Reveal key={product._id} delay={(index % 4) * 70} className="h-full">
                <ProductCard product={product} priority={index < 4} />
              </Reveal>
            ))}
          </div>
        )}

        <Pagination page={result.page} totalPages={result.totalPages} />
      </section>

      <section className="container-x pb-20">
        <h2 className="h-section">Wigs and hair patches</h2>
        <p className="mt-3 max-w-[560px] text-lg text-slate-700">
          Order online on WhatsApp, or visit our Raipur shop to see and try them first.
        </p>
        <WigRanges />
      </section>

      <SalonBand />
    </main>
  );
}
