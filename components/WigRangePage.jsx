import Image from "next/image";
import Link from "next/link";
import HeroBand from "@/components/HeroBand";
import JsonLd from "@/components/JsonLd";
import WigVisit from "@/components/WigVisit";
import { site, whatsappLink, phoneLink } from "@/lib/site";
import { trailData } from "@/lib/structuredData";
import { wigRanges } from "@/lib/wigs";
import { formateCurrency } from "@/utils/formatCurrency";

export function wigMetadata(range) {
  return {
    title: range.title,
    description: `${range.intro} ${range.priceSummary}.`,
    alternates: { canonical: range.href },
    openGraph: { siteName: site.name, type: "website", images: [{ url: range.photos[0].src, alt: range.photos[0].alt }] },
  };
}

/** The women's or men's wig page. All words and prices come from lib/wigs.js. */
export default function WigRangePage({ range }) {
  const wa = whatsappLink(`Hello ${site.wordmark}, ${range.ask}`);
  const tel = phoneLink();
  const other = wigRanges.find((r) => r.id !== range.id);
  const more = range.photos.slice(2);

  return (
    <main>
      <JsonLd data={trailData([["Home", "/"], ["Wigs", "/wigs"], [range.name, range.href]])} />
      <HeroBand title={range.heading} text={range.intro} photos={range.photos}>
        {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-light">Order on WhatsApp</a>}
        {tel && <a href={tel} className="btn-light-outline">Call {site.phone}</a>}
      </HeroBand>

      <section className="container-x py-16 sm:py-[72px]">
        <h2 className="h-section">{range.priceHeading}</h2>
        {range.steps ? (
          <>
            <p className="mt-4 text-lg">Our men&apos;s wigs and hair patches both start from {formateCurrency(range.steps[0])}. You can choose from these prices:</p>
            <ul className="mt-6 flex flex-wrap gap-3">
              {[...range.steps.map((n) => formateCurrency(n)), range.top.map((n) => formateCurrency(n)).join(" to ")].map((p) => (
                <li key={p} className="display rounded-full bg-tint px-5 py-2.5 text-xl text-brand">{p}</li>
              ))}
            </ul>
          </>
        ) : (
          <ul className="mt-6 max-w-[820px]">
            {range.items.map((item) => (
              <li key={item.name} className="flex items-center justify-between gap-6 border-b border-line py-4">
                <div>
                  <h3 className="text-xl">{item.name}</h3>
                  <p className="text-muted">{item.text}</p>
                </div>
                <p className="whitespace-nowrap text-right">
                  <span className="text-muted">From </span>
                  <span className="display text-[22px]">{formateCurrency(item.price)}</span>
                </p>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-6 max-w-[620px] text-slate-700">{range.priceNote}</p>

        {more.length > 0 && (
          <div className="mt-12 grid grid-cols-2 gap-5 md:max-w-[820px]">
            {more.map((photo) => (
              <div key={photo.src} className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-tint">
                <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 768px) 50vw, 400px" className="object-cover" />
              </div>
            ))}
          </div>
        )}
        <Link href={other.href} className="link mt-10 inline-block py-2">See {other.name.toLowerCase()}</Link>
      </section>

      <WigVisit />
    </main>
  );
}
